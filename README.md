# Social Media Backend API

A backend REST API for a social media platform built with FastAPI. Supports user auth, posts, likes, follows, and a personalized feed.

**Live Demo:** [Click Here](https://social-media-app-gyfi.onrender.com/docs)

---

## Tech Stack

- **FastAPI** — web framework
- **SQLModel** — ORM (built on SQLAlchemy + Pydantic)
- **PostgreSQL** — database (hosted on Neon)
- **JWT** — authentication via `python-jose`
- **Bcrypt** — password hashing via `passlib`
- **Docker** — containerization
- **Render** — deployment

---

## Features

| Route | Method | Description |
|---|---|---|
| `/users/register` | POST | Register a new user |
| `/users/login` | POST | Login and receive a JWT token |
| `/users/{user_id}/followers` | GET | Get follower count for a user |
| `/users/{user_id}/followed` | GET | Get following count for a user |
| `/posts` | POST | Create a post |
| `/posts/{post_id}` | GET | Get a post by ID |
| `/posts/{post_id}` | PATCH | Update your post |
| `/posts/{post_id}` | DELETE | Delete your post |
| `/posts/{post_id}/like` | POST | Like a post |
| `/posts/{post_id}/unlike` | DELETE | Unlike a post |
| `/posts/{post_id}/likes` | GET | Get like count for a post |
| `/follows/{user_id}/follow` | POST | Follow a user |
| `/follows/{user_id}/unfollow` | DELETE | Unfollow a user |
| `/feed` | GET | Get a paginated feed of posts from followed users |

---

## Running Locally with Docker

### Prerequisites

- [Docker](https://www.docker.com/) installed and running
- A PostgreSQL database URL (e.g. from [Neon](https://neon.tech))

### Steps

1. **Clone the repo**

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

2. **Create a `.env` file** in the project root

```env
DATABASE_URL=postgresql://user:password@host/dbname
SECRET_KEY=your_secret_key
```

3. **Build the Docker image**

```bash
docker build -t social-media-api .
```

4. **Run the container**

```bash
docker run -p 8000:8000 --env-file .env social-media-api
```

5. **Open the API docs**

```
http://localhost:8000/docs
```

---

## Authentication


This API uses **OAuth2 with Bearer tokens**. Hit **Authorize** in the Swagger UI (`/docs`), enter your **email and password**, and all protected routes will be authenticated automatically.

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SECRET_KEY` | Secret used to sign JWT tokens |