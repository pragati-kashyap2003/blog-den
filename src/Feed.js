import { db, auth } from "./firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Comments from "./Comments";
import "./App.css";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPosts() {
      const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setPosts(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    loadPosts();
  }, []);

  async function handleLogout() {
    await signOut(auth);
    navigate("/");
  }

  return (
    <div>
      <div className="navbar">
        <h1>Blog Den</h1>
        <div className="navbar-links">
          {user ? (
            <>
              <span style={{ fontSize: "14px", color: "#666" }}>{user.email}</span>
              <a href="/create">Write a post</a>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <a href="/login">Login</a>
              <a href="/signup">Sign up</a>
            </>
          )}
        </div>
      </div>

      <div className="feed-container">
        {posts.length === 0 && (
          <p className="empty-state">No posts yet. Be the first to write one!</p>
        )}

        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h2>{post.title}</h2>
            <p className="post-meta">By {post.authorEmail}</p>
            <p className="post-content">{post.content}</p>
            {post.tags && (
              <div className="tags">
                {post.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            )}
            <Comments postId={post.id} />
          </div>
        ))}
      </div>
    </div>
  );
}