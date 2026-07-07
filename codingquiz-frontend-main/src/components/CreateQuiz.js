import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateQuiz() {
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    duration: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuiz((prev) => ({
      ...prev,
      [name]: name === "duration" ? parseInt(value, 10) || 0 : value,
    }));
  };

  const handleCreate = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/quiz", quiz);
      alert(res.data.status || "Quiz created successfully");
      navigate("/dashboard"); // ✅ go back after creating
    } catch (err) {
      console.error("Error creating quiz:", err);
      alert("Failed to create quiz");
    }
  };

  return (
    <div className="container">
      <h2>Create New Quiz</h2>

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
        <button className="btn btn-success" onClick={handleCreate}>
          ➕ Create Quiz
        </button>
        <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>
          Cancel
        </button>
      </div>
    </div>
  );
}
