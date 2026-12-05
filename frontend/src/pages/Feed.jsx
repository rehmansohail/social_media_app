import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";

function PostItem({ post }) {
  const [liked, setLiked] = useState(post.liked_by_me);
  const [likes, setLikes] = useState(post.num_likes);
  const [followed, setFollowed] = useState(post.followed_by_me);

  const toggleLike = async () => {
    try {
      if (liked) {
        await api.delete(`/posts/${post.post_id}/unlike`);
        setLikes((n) => n - 1);
        setLiked(false);
      } else {
        await api.post(`/posts/${post.post_id}/like`);
        setLikes((n) => n + 1);
        setLiked(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleFollow = async () => {
    try {
      if (followed) {
        await api.delete(`/follows/${post.user_id}/unfollow`);
        setFollowed(false);
      } else {
        await api.post(`/follows/${post.user_id}/follow`);
        setFollowed(true);
      }
    } catch (err) {
      alert(err.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <Link
          to={`/profile/${post.user_id}`}
          className="font-semibold text-gray-800 hover:underline"
        >
          {post.posted_by}
        </Link>
        <button
          onClick={toggleFollow}
          className={`text-sm px-3 py-1 rounded-full border transition ${
            followed
              ? "border-gray-300 text-gray-600 hover:bg-gray-100"
              : "border-blue-600 text-blue-600 hover:bg-blue-50"
          }`}
        >
          {followed ? "Unfollow" : "Follow"}
        </button>
      </div>
      <h3 className="text-lg font-bold text-gray-900">{post.title}</h3>
      <p className="text-gray-700 mt-1">{post.description}</p>
      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={toggleLike}
          className={`text-sm px-3 py-1 rounded-full transition ${
            liked
              ? "bg-red-100 text-red-600 hover:bg-red-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {liked ? "♥ Unlike" : "♡ Like"}
        </button>
        <span className="text-sm text-gray-500">{likes} likes</span>
      </div>
    </div>
  );
}

export default function Feed() {
  const { logout } = useAuth();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/feed", { params: { offset: 0, limit: 10 } })
      .then((res) => setPosts(res.data))
      .catch(() => setError("Failed to load feed"));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Feed</h1>
          <div className="flex items-center gap-3">
            <Link
              to="/create"
              className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Create Post
            </Link>
            <button
              onClick={logout}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {posts.map((p) => (
          <PostItem key={p.post_id} post={p} />
        ))}
      </main>
    </div>
  );
}