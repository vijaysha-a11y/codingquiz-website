import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import QuizList from "./components/QuizList";
import Quiz from "./components/Quiz";
import Leaderboard from "./components/Leaderboard";
import Profile from "./components/Profile";
import AdminPanel from "./components/AdminPanel";
import EditQuiz from "./components/EditQuiz";
import CreateQuiz from "./components/CreateQuiz";
import "./App.css";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); // ✅ hamburger state

  const handleLogout = () => {
    setMenuOpen(false); // close menu on logout
    onLogout();
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false); // ✅ close on link click

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-brand">📚 Quiz Master</div>

      {/* ✅ Hamburger button - only visible on mobile via CSS */}
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* ✅ "open" class added when menuOpen is true */}
      <ul className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <li><Link to="/dashboard"   onClick={closeMenu}>Dashboard</Link></li>
        <li><Link to="/quizzes"     onClick={closeMenu}>Quizzes</Link></li>
        <li><Link to="/leaderboard" onClick={closeMenu}>Leaderboard</Link></li>
        <li><Link to="/profile"     onClick={closeMenu}>Profile</Link></li>
        {user?.role === "ADMIN" && (
          <li><Link to="/admin" onClick={closeMenu}>Admin</Link></li>
        )}
        <li><span className="link" onClick={handleLogout}>Logout</span></li>
      </ul>
    </nav>
  );
}

function AppContent({ user, setUser, handleLogout }) {
  return (
    <div className="app-container">
      {user && <Navbar user={user} onLogout={handleLogout} />}
      <div className="main-content">
        <Routes>
          <Route path="/"            element={user ? <Dashboard user={user} /> : <Register setUser={setUser} />} />
          <Route path="/register"    element={<Register setUser={setUser} />} />
          <Route path="/login"       element={<Login setUser={setUser} />} />
          <Route path="/dashboard"   element={user ? <Dashboard user={user} /> : <Login setUser={setUser} />} />
          <Route path="/quizzes"     element={user ? <QuizList user={user} /> : <Login setUser={setUser} />} />
          <Route path="/quiz/:quizId" element={user ? <Quiz user={user} /> : <Login setUser={setUser} />} />
          <Route path="/leaderboard" element={user ? <Leaderboard /> : <Login setUser={setUser} />} />
          <Route path="/profile"     element={user ? <Profile user={user} /> : <Login setUser={setUser} />} />
          <Route path="/admin"       element={user?.role === "ADMIN" ? <AdminPanel user={user} /> : <Login setUser={setUser} />} />
          {/* <Route path="/edit-quiz/:id" element={user?.role === "ADMIN" ? <EditQuiz /> : <Login setUser={setUser} />} /> */}
          <Route path="/admin/edit/:id" element={user?.role === "ADMIN" ? <EditQuiz /> : <Login setUser={setUser} />} />

          <Route path="/create-quiz" element={user?.role === "ADMIN" ? <CreateQuiz /> : <Login setUser={setUser} />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <AppContent user={user} setUser={setUser} handleLogout={handleLogout} />
    </Router>
  );
}

export default App;