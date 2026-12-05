from fastapi import APIRouter, HTTPException, Depends, Query
from typing import Annotated
from sqlmodel import Session, select
from models.like import *
from models.user import *
from models.post import *
from models.follow import *
from database import get_session
from security import *
from sqlalchemy import func


router = APIRouter(tags=["feed"])
SessionDep = Annotated[Session, Depends(get_session)]

@router.get("/feed", response_model=list[PostCard])
def feed(
    session: SessionDep,
    offset: int = 0,
    limit: Annotated[int, Query(le=10)] = 10,
    current_user: User = Depends(get_current_user)
):
    user_id = current_user.user_id
    people_followed = session.exec(select(Follow.followed).where(Follow.follower == user_id)).all()

    if not people_followed:
        posts = session.exec(
            select(Post).order_by(Post.created_at.desc()).limit(limit).offset(offset)
        ).all()
    else:
        posts = session.exec(
            select(Post).where(Post.user_id.in_(people_followed))
            .order_by(Post.created_at.desc()).limit(limit).offset(offset)
        ).all()

    user_ids = [post.user_id for post in posts]
    users = session.exec(select(User).where(User.user_id.in_(user_ids))).all()
    users_map = {user.user_id: user.user_name for user in users}

    post_ids = [post.post_id for post in posts]
    like_counts = session.exec(
        select(Like.post_id, func.count().label("count"))
        .where(Like.post_id.in_(post_ids))
        .group_by(Like.post_id)
    ).all()
    likes_map = {post_id: count for post_id, count in like_counts}

    liked_ids = set(session.exec(
        select(Like.post_id).where(Like.user_id == user_id, Like.post_id.in_(post_ids))
    ).all())

    followed_set = set(people_followed)

    feed = []
    for post in posts:
        feed.append(PostCard(
            **post.model_dump(),
            posted_by=users_map.get(post.user_id),
            num_likes=likes_map.get(post.post_id, 0),
            liked_by_me=post.post_id in liked_ids,
            followed_by_me=post.user_id in followed_set
        ))
    return feed