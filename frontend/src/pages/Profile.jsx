import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function Profile() {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get(`/users/${userId}/posts`),
      api.get(`/users/${userId}/followers`),
      api.get(`/users/${userId}/followed`),
    ])
      .then(([postsRes, followersRes, followingRes]) => {
        setPosts(postsRes.data);
        setFollowers(followersRes.data["Number of Followers"]);
        setFollowing(followingRes.data["Number of Users Followed"]);
      })
      .catch((err) =>
        setError(err.response?.data?.detail || "Failed to load profile")
      );
  }, [userId]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            ← Back to feed
          </Link>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {posts[0]?.posted_by || `User ${userId}`}
          </h2>
          <p className="text-gray-600 mt-1">
            <span className="font-semibold">{followers}</span> followers ·{" "}
            <span className="font-semibold">{following}</span> following
          </p>
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {posts.map((p) => (
          <div key={p.post_id} className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
            <p className="text-gray-700 mt-1">{p.description}</p>
          </div>
        ))}
      </main>
    </div>
  );
}