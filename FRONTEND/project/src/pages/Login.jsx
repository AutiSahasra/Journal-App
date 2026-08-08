import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

// Login page.
function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(name, password);
      // Store JWT and username in localStorage.
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Could not login. Please try again ♡");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Login ♡</h1>
        <p className="auth-subtitle">Welcome back to your little corner ✦</p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login ♡"}
          </button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/register">Start Writing ♡</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
