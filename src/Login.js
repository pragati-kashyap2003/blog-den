import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="form-container">
      <h2>Login</h2>
      {error && <p style={{ color: "red", marginBottom: "12px" }}>{error}</p>}
      <div className="form-group">
        <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      </div>
      <div className="form-group">
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      </div>
      <button onClick={handleLogin} style={{ width: "100%" }}>Login</button>
      <p className="form-footer">No account? <a href="/signup">Sign up</a></p>
    </div>
  );
}