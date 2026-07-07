import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [filteredQuizzes, setFilteredQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/quizzes");
        setQuizzes(res.data || []);
        setFilteredQuizzes(res.data || []);
      } catch (err) {
        alert("Failed to load quizzes");
        console.error("Error fetching quizzes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  useEffect(() => {
    let filtered = quizzes;

    if (searchTerm) {
      filtered = filtered.filter((q) =>
        q.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((q) => q.category === categoryFilter);
    }

    setFilteredQuizzes(filtered);
  }, [searchTerm, categoryFilter, quizzes]);

  const categories = ["all", ...new Set(quizzes.map((q) => q.category).filter(Boolean))];

  return (
    <div className="container wide-container">
      <h1>📚 Available Quizzes</h1>

      {/* Filters */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="search">Search Quizzes</label>
          <input
            id="search"
            type="text"
            placeholder="Search by quiz name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, " ")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quiz List */}
      {loading ? (
        <p className="text-center">Loading quizzes...</p>
      ) : filteredQuizzes.length === 0 ? (
        <p className="text-center warning">No quizzes found</p>
      ) : (
        <div className="quiz-grid">
          {filteredQuizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>📊 {quiz.totalQuestions || 0} Questions</p>
              <p>⏱️ {quiz.duration} minutes</p>
              {quiz.category && <p>🏷️ {quiz.category}</p>}
              <p className="text-muted">{quiz.description || "No description"}</p>
              <p><strong>Difficulty:</strong> {quiz.difficulty}</p>
              <Link to={`/quiz/${quiz.id}`}>
                <button className="btn btn-primary" style={{ width: "100%", margin: "1rem 0" }}>
                  Start Quiz →
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
