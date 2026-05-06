import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSignup() {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="form-container">
      <h2>Create an account</h2>
      {error && <p style={{ color: "red", marginBottom: "12px" }}>{error}</p>}
      <div className="form-group">
        <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      </div>
      <div className="form-group">
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      </div>
      <button onClick={handleSignup} style={{ width: "100%" }}>Sign Up</button>
      <p className="form-footer">Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}