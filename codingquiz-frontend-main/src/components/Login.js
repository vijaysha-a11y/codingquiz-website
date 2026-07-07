import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/api/login", {
        username: username.trim(),
        password,
      });

      if (res.status === 200) {
        const userObj = {
          username,
          role: res.data.role, // ✅ backend se jo role aaya use karo
        };
        localStorage.setItem("user", JSON.stringify(userObj));
        setUser(userObj);
        navigate("/dashboard");
      } else {
        setError(res.data.message || "Invalid credentials!");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error logging in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2 className="text-center">🔐 Login</h2>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="text-center mt-2">
        Don’t have an account?{" "}
        <Link to="/register" className="link">Register here</Link>
      </p>
    </div>
  );
}
