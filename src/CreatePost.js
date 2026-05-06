import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "./AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function CreatePost() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit() {
    if (!title || !content) {
      setError("Title and content are required.");
      return;
    }
    try {
      await addDoc(collection(db, "posts"), {
        title,
        content,
        tags: tags.split(",").map(t => t.trim()).filter(Boolean),
        authorId: user.uid,
        authorEmail: user.email,
        createdAt: serverTimestamp(),
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!user) {
    return (
      <div className="form-container">
        <p>You must be <a href="/login">logged in</a> to create a post.</p>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Write a new post</h2>
      {error && <p style={{ color: "red", marginBottom: "12px" }}>{error}</p>}
      <div className="form-group">
        <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="form-group">
        <textarea
          placeholder="Write your content here..."
          onChange={e => setContent(e.target.value)}
          rows={8}
        />
      </div>
      <div className="form-group">
        <input
          placeholder="Tags (comma separated, e.g. react, firebase)"
          onChange={e => setTags(e.target.value)}
        />
      </div>
      <button onClick={handleSubmit} style={{ width: "100%" }}>Publish</button>
      <p className="form-footer"><a href="/">Cancel</a></p>
    </div>
  );
}