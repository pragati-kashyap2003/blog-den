import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";
import { useAuth } from "./AuthContext";
import { useState, useEffect } from "react";

export default function Comments({ postId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  async function loadComments() {
    const q = query(
      collection(db, "posts", postId, "comments"),
      orderBy("createdAt", "asc")
    );
    const snap = await getDocs(q);
    setComments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }

  useEffect(() => {
    loadComments();
  }, [postId]);

  async function handleAddComment() {
    if (!text.trim()) return;
    await addDoc(
      collection(db, "posts", postId, "comments"),
      {
        text: text,
        authorEmail: user.email,
        createdAt: serverTimestamp(),
      }
    );
    setText("");
    loadComments();
  }

  return (
    <div style={{ marginTop: "15px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
      <h4 style={{ marginBottom: "10px" }}>Comments</h4>

      {comments.length === 0 && (
        <p style={{ color: "#999", fontSize: "13px" }}>No comments yet.</p>
      )}

      {comments.map(c => (
        <div key={c.id} style={{
          background: "#f9f9f9",
          borderRadius: "6px",
          padding: "8px 12px",
          marginBottom: "8px",
          fontSize: "14px"
        }}>
          <strong>{c.authorEmail}</strong>: {c.text}
        </div>
      ))}

      {user ? (
        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Write a comment..."
            style={{ flex: 1, padding: "6px 10px", borderRadius: "4px", border: "1px solid #ddd" }}
          />
          <button onClick={handleAddComment} style={{ padding: "6px 14px" }}>
            Post
          </button>
        </div>
      ) : (
        <p style={{ fontSize: "13px", color: "#999" }}>
          <a href="/login">Login</a> to leave a comment.
        </p>
      )}
    </div>
  );
}