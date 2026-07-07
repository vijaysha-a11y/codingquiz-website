import { useState, useEffect } from "react";
import axios from "axios";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("average");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/leaderboard?sortBy=${sortBy}`);
        setLeaderboard(res.data || []);
      } catch (err) {
        console.error("Error fetching leaderboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [sortBy]);

  const getMedalEmoji = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return "📍";
  };

  return (
    <div className="container wide-container">
      <h1 className="text-center">🏆 Leaderboard</h1>

      <div className="form-group">
        <label htmlFor="sortBy">Sort By:</label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="average">Average Score</option>
          <option value="recent">Recent Score</option>
          <option value="best">Best Score</option>
          <option value="attempts">Quiz Attempts</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center">Loading leaderboard...</p>
      ) : leaderboard.length === 0 ? (
        <p className="text-center warning">No users found</p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th style={{ width: "60px" }}>Rank</th>
              <th>Username</th>
              <th>Average Score</th>
              <th>Best Score</th>
              <th>Attempts</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user, index) => (
              <tr key={user.id || index}>
                <td>
                  <span className={`rank ${index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""}`}>
                    {getMedalEmoji(index + 1)} #{index + 1}
                  </span>
                </td>
                <td>
                  <strong>{user.username}</strong>
                </td>
                <td>{user.averageScore?.toFixed(1)}%</td>
                <td>{user.bestScore}</td>
                <td>{user.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
