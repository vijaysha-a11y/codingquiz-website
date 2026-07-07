import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditQuiz() {
  const { id } = useParams();   // quizId from route
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    duration: 0,
  });
  const [loading, setLoading] = useState(true);

  // ✅ Load quiz details from backend
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/quiz/${id}`);
        setQuiz(res.data);
      } catch (err) {
        console.error("Error loading quiz:", err);
        alert("Failed to load quiz");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  // ✅ Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuiz((prev) => ({
      ...prev,
      [name]: name === "duration" ? parseInt(value, 10) || 0 : value,
    }));
  };

  // ✅ Save updates to backend
  const handleSave = async () => {
    try {
      const res = await axios.put(`http://localhost:8080/api/quiz/${id}`, quiz);
      alert(res.data.status || "Quiz updated successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error updating quiz:", err);
      alert("Failed to update quiz");
    }
  };

  if (loading) return <p>Loading quiz...</p>;

  return (
    <div className="container">
      <h2>Edit Quiz</h2>

      <div className="form-group">
        <label>Title</label>
        <input
          name="title"
          value={quiz.title}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={quiz.description}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="form-group">
        <label>Category</label>
        <input
          name="category"
          value={quiz.category}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="form-group">
        <label>Difficulty</label>
        <input
          name="difficulty"
          value={quiz.difficulty}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="form-group">
        <label>Duration (minutes)</label>
        <input
          type="number"
          name="duration"
          value={quiz.duration || 0}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="button-group" style={{ marginTop: "20px" }}>
        <button className="btn btn-success" onClick={handleSave}>
          💾 Save Changes
        </button>
        <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>
          Cancel
        </button>
      </div>
    </div>
  );
}
