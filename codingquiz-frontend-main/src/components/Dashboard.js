import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUserStats, getRecentQuizzes } from "../api";

export default function Dashboard({ user }) {
  const [stats, setStats] = useState({
    totalQuizzesTaken: 0,
    averageScore: 0,
    bestScore: 0,
    rank: 0,
  });

  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user?.username) return;
    fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, location.state]);

  const fetchDashboardData = async () => {
    try {
      const username = user.username;
      // ✅ Fetch stats and quizzes in parallel
      const [statsRes, quizzesRes] = await Promise.all([
        getUserStats(username),
        getRecentQuizzes(username),
      ]);

      setStats(
        statsRes || {
          totalQuizzesTaken: 0,
          averageScore: 0,
          bestScore: 0,
          rank: 0,
        }
      );

      setRecentQuizzes(quizzesRes || []);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quizId) => {
    try {
      // TODO: call backend deleteQuiz API
      alert("Quiz deleted successfully");
      setRecentQuizzes((prev) => prev.filter((quiz) => quiz.id !== quizId));
    } catch (error) {
      console.error("Error deleting quiz:", error);
      alert("Failed to delete quiz");
    }
  };

  const handleEdit = (quizId) => {
    navigate(`/edit-quiz/${quizId}`, { state: { quizId } });
  };

  return (
    <div className="container wide-container">
      <h1>Welcome back, {user?.username}! 👋</h1>

      {loading ? (
        <p className="text-center">Loading your dashboard...</p>
      ) : (
        <>
          {/* Dashboard Statistics */}
          <div className="dashboard-grid">
            <div className="stat-card">
              <h3>{stats.totalQuizzesTaken}</h3>
              <p>Quizzes Taken</p>
            </div>
            <div className="stat-card">
              <h3>{stats.averageScore?.toFixed(1)}%</h3>
              <p>Average Score</p>
            </div>
            <div className="stat-card">
              <h3>{stats.bestScore}</h3>
              <p>Best Score</p>
            </div>
            <div className="stat-card">
              <h3>#{stats.rank}</h3>
              <p>Global Rank</p>
            </div>
          </div>

          {/* Quick Actions */}
          <h2 style={{ marginTop: "2rem" }}>Quick Actions</h2>
          <div className="button-group">
            <Link to="/quizzes">
              <button className="btn btn-primary">📝 Take a Quiz</button>
            </Link>
            <Link to="/leaderboard">
              <button className="btn btn-primary">🏆 View Leaderboard</button>
            </Link>
            <Link to="/profile">
              <button className="btn btn-primary">👤 View Profile</button>
            </Link>
          </div>

          {/* Recent Activity */}
          {recentQuizzes.length > 0 && (
            <>
              <h2 style={{ marginTop: "2rem" }}>Recent Activity</h2>
              {recentQuizzes.map((quiz) => (
                <div key={quiz.id} className="quiz-card">
                  <h3>{quiz.title}</h3>
                  <p>
                    Score: {quiz.score}/{quiz.totalQuestions}
                  </p>
                  <p className="text-muted">
                    {quiz.date
                      ? new Date(quiz.date).toLocaleDateString()
                      : "No date"}
                  </p>

                  {user?.role === "ADMIN" && (
                    <div className="button-group">
                      <button
                        className="btn btn-warning"
                        onClick={() => handleEdit(quiz.id)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(quiz.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}
