import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminPanel({ user }) {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [showAddQuiz, setShowAddQuiz] = useState(false);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // ✅ Questions state
  const [questionsMap, setQuestionsMap] = useState({});
  const [expandedQuizId, setExpandedQuizId] = useState(null);

  const [editingQuestion, setEditingQuestion] = useState(null);

  const [editQuestion, setEditQuestion] = useState({
    id: "",
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "A",
  });

  const [newQuiz, setNewQuiz] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "Medium",
    duration: 30,
  });

  const [newQuestion, setNewQuestion] = useState({
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "A",
  });

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/quizzes");
      setQuizzes(res.data || []);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch questions for a specific quiz
  const fetchQuestions = async (quizId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/questions/${quizId}`);
      setQuestionsMap((prev) => ({ ...prev, [quizId]: res.data || [] }));
    } catch (err) {
      console.error("Error fetching questions:", err);
    }
  };

  // ✅ Toggle questions list
  const handleToggleQuestions = (quizId) => {
    if (expandedQuizId === quizId) {
      setExpandedQuizId(null);
    } else {
      setExpandedQuizId(quizId);
      fetchQuestions(quizId);
    }
  };

  const handleEdit = (quizId) => {
    navigate(`/edit-quiz/${quizId}`);
  };

  const handleAddQuiz = async () => {
    if (!newQuiz.title.trim()) {
      setMessage({ type: "error", text: "Quiz title is required" });
      return;
    }
    try {
      await axios.post("http://localhost:8080/api/quiz", newQuiz);
      setMessage({ type: "success", text: "Quiz created successfully!" });
      setNewQuiz({ title: "", description: "", category: "", difficulty: "Medium", duration: 30 });
      setShowAddQuiz(false);
      fetchQuizzes();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error creating quiz" });
    }
  };

  const handleAddQuestion = async () => {
    if (!newQuestion.questionText.trim()) {
      setMessage({ type: "error", text: "Question text is required" });
      return;
    }
    try {
      await axios.post("http://localhost:8080/api/question", {
        quizId: selectedQuizId,
        ...newQuestion,
      });
      setMessage({ type: "success", text: "Question added successfully!" });
      setNewQuestion({ questionText: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A" });
      setShowAddQuestion(false);
      fetchQuizzes();
      if (expandedQuizId === selectedQuizId) {
        fetchQuestions(selectedQuizId);
      }
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error adding question" });
    }
  };

  // ✅ Delete individual question
  const handleDeleteQuestion = async (questionId, quizId) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/question/${questionId}`);
      setMessage({ type: "success", text: "Question deleted successfully!" });
      fetchQuizzes();
      fetchQuestions(quizId);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error deleting question" });
    }
  };



  // newwww

  const handleEditQuestion = (question) => {
    setEditingQuestion(question.id);

    setEditQuestion({
      id: question.id,
      questionText: question.questionText,
      optionA: question.optionA,
      optionB: question.optionB,
      optionC: question.optionC,
      optionD: question.optionD,
      correctAnswer: question.correct,
    });
  };


  // new   

  const handleUpdateQuestion = async (quizId) => {
    try {

      await axios.put(
        `http://localhost:8080/api/question/${editQuestion.id}`,
        editQuestion
      );

      setEditingQuestion(null);

      fetchQuestions(quizId);

      fetchQuizzes();

      alert("Question Updated Successfully");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/quiz/${quizId}`);
      setMessage({ type: "success", text: "Quiz deleted successfully!" });
      fetchQuizzes();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error deleting quiz" });
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p className="text-center">Loading admin panel...</p>
      </div>
    );
  }

  return (
    <div className="container wide-container">
      <h1>⚙️ Admin Panel</h1>

      {message && (
        <div className={message.type === "success" ? "success" : "error"}>
          {message.text}
        </div>
      )}

      <div className="info">
        <strong>Total Quizzes:</strong> {quizzes.length}
      </div>

      <div className="button-group" style={{ marginBottom: "20px" }}>
        <button className="btn btn-success" onClick={() => setShowAddQuiz(!showAddQuiz)}>
          {showAddQuiz ? "Cancel" : "➕ Create New Quiz"}
        </button>
      </div>

      {showAddQuiz && (
        <div className="profile-section" style={{ marginTop: "20px" }}>
          <h2>Create New Quiz</h2>
          <div className="form-group">
            <label>Quiz Title</label>
            <input type="text" placeholder="Enter quiz title" value={newQuiz.title}
              onChange={(e) => setNewQuiz({ ...newQuiz, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea rows="3" placeholder="Enter description" value={newQuiz.description}
              onChange={(e) => setNewQuiz({ ...newQuiz, description: e.target.value })} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <input type="text" placeholder="Java, React, SQL..." value={newQuiz.category}
                onChange={(e) => setNewQuiz({ ...newQuiz, category: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select value={newQuiz.difficulty}
                onChange={(e) => setNewQuiz({ ...newQuiz, difficulty: e.target.value })}>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Duration (Minutes)</label>
            <input type="number" min="1" value={newQuiz.duration}
              onChange={(e) => setNewQuiz({ ...newQuiz, duration: parseInt(e.target.value) || 30 })} />
          </div>
          <button className="btn btn-success" onClick={handleAddQuiz}>Create Quiz</button>
        </div>
      )}

      <h2 style={{ marginTop: "30px" }}>📋 Available Quizzes</h2>

      {quizzes.length === 0 ? (
        <p className="info">No quizzes available.</p>
      ) : (
        <div className="quiz-grid">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>{quiz.description || "No description available"}</p>

              <div className="profile-section">
                <div className="profile-item">
                  <strong>Category:</strong><span>{quiz.category || "N/A"}</span>
                </div>
                <div className="profile-item">
                  <strong>Difficulty:</strong><span>{quiz.difficulty || "N/A"}</span>
                </div>
                <div className="profile-item">
                  <strong>Questions:</strong><span>{quiz.totalQuestions || 0}</span>
                </div>
                <div className="profile-item">
                  <strong>Duration:</strong><span>{quiz.duration || 30} Minutes</span>
                </div>
              </div>

              <div className="button-group">
                <button className="btn btn-warning" onClick={() => handleEdit(quiz.id)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-primary" onClick={() => {
                  setSelectedQuizId(quiz.id);
                  setShowAddQuestion(true);
                }}>
                  ➕ Add Question
                </button>
                {/* ✅ View/Hide Questions */}
                <button className="btn btn-secondary" onClick={() => handleToggleQuestions(quiz.id)}>
                  {expandedQuizId === quiz.id ? "🔼 Hide Questions" : "🔽 View Questions"}
                </button>
                <button className="btn btn-danger" onClick={() => handleDeleteQuiz(quiz.id)}>
                  🗑️ Delete Quiz
                </button>
              </div>

              {/* ✅ Questions List with Delete */}
              {expandedQuizId === quiz.id && (
                <div style={{ marginTop: "16px" }}>
                  <h4 style={{ marginBottom: "10px", color: "#333" }}>
                    📝 Questions ({questionsMap[quiz.id]?.length || 0})
                  </h4>

                  {!questionsMap[quiz.id] || questionsMap[quiz.id].length === 0 ? (
                    <p style={{ color: "#999", fontSize: "0.9rem" }}>No questions added yet.</p>
                  ) : (
                    questionsMap[quiz.id].map((q, index) => (
                      <div key={q.id} style={{
                        background: "#f9f9f9",
                        border: "1px solid #e0e0e0",
                        borderLeft: "4px solid #667eea",
                        borderRadius: "8px",
                        padding: "12px",
                        marginBottom: "10px",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <p style={{ fontWeight: "600", color: "#333", flex: 1 }}>
                            Q{index + 1}. {q.questionText}
                          </p>
                          {/* ✅ Delete Question button */}
                          {/* <button
                            onClick={() => handleDeleteQuestion(q.id, quiz.id)}
                            style={{
                              background: "#f44336", color: "white", border: "none",
                              borderRadius: "6px", padding: "4px 10px", cursor: "pointer",
                              fontSize: "0.78rem", marginLeft: "10px", flexShrink: 0
                            }}
                          >
                            🗑️ Delete
                          </button> */}


                          <div style={{ display: "flex", gap: "8px" }}>

                            <button
                              onClick={() => handleEditQuestion(q)}
                              style={{
                                background: "#ff9800",
                                color: "white",
                                border: "none",
                                padding: "5px 12px",
                                cursor: "pointer",
                                borderRadius: "5px"
                              }}
                            >
                              ✏️ Edit
                            </button>

                            <button
                              onClick={() => handleDeleteQuestion(q.id, quiz.id)}
                              style={{
                                background: "#f44336",
                                color: "white",
                                border: "none",
                                padding: "5px 12px",
                                cursor: "pointer",
                                borderRadius: "5px"
                              }}
                            >
                              🗑️ Delete
                            </button>

                          </div>


                        </div>
                        <div style={{ marginTop: "8px", fontSize: "0.85rem", color: "#555" }}>
                          <span style={{ marginRight: "12px" }}>A) {q.optionA}</span>
                          <span style={{ marginRight: "12px" }}>B) {q.optionB}</span>
                          <span style={{ marginRight: "12px" }}>C) {q.optionC}</span>
                          <span>D) {q.optionD}</span>
                        </div>
                        <div style={{ marginTop: "6px", fontSize: "0.85rem" }}>
                          {editingQuestion === q.id && (

                            <div
                              style={{
                                marginTop: "15px",
                                padding: "15px",
                                background: "#ffffff",
                                border: "1px solid #ddd"
                              }}
                            >

                              <input
                                type="text"
                                value={editQuestion.questionText}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    questionText: e.target.value
                                  })
                                }
                              />

                              <input
                                type="text"
                                placeholder="Option A"
                                value={editQuestion.optionA}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    optionA: e.target.value
                                  })
                                }
                              />

                              <input
                                type="text"
                                placeholder="Option B"
                                value={editQuestion.optionB}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    optionB: e.target.value
                                  })
                                }
                              />

                              <input
                                type="text"
                                placeholder="Option C"
                                value={editQuestion.optionC}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    optionC: e.target.value
                                  })
                                }
                              />

                              <input
                                type="text"
                                placeholder="Option D"
                                value={editQuestion.optionD}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    optionD: e.target.value
                                  })
                                }
                              />

                              <select
                                value={editQuestion.correctAnswer}
                                onChange={(e) =>
                                  setEditQuestion({
                                    ...editQuestion,
                                    correctAnswer: e.target.value
                                  })
                                }
                              >

                                <option>A</option>
                                <option>B</option>
                                <option>C</option>
                                <option>D</option>

                              </select>

                              <div style={{ marginTop: "10px" }}>

                                <button
                                  className="btn btn-success"
                                  onClick={() => handleUpdateQuestion(quiz.id)}
                                >
                                  💾 Save
                                </button>

                                <button
                                  className="btn btn-secondary"
                                  onClick={() => setEditingQuestion(null)}
                                >
                                  Cancel
                                </button>

                              </div>

                            </div>

                          )}
                          <span style={{ color: "#4caf50", fontWeight: "600" }}>
                            ✅ Correct Answer: {q.correct}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Add Question Form */}
              {selectedQuizId === quiz.id && showAddQuestion && (
                <div style={{ marginTop: "20px", padding: "20px", background: "#f5f5f5", borderRadius: "8px" }}>
                  <h3>Add Question to "{quiz.title}"</h3>
                  <div className="form-group">
                    <label>Question</label>
                    <textarea rows="2" placeholder="Enter question" value={newQuestion.questionText}
                      onChange={(e) => setNewQuestion({ ...newQuestion, questionText: e.target.value })} />
                  </div>
                  {["A", "B", "C", "D"].map((option) => (
                    <div className="form-group" key={option}>
                      <label>Option {option}</label>
                      <input type="text" placeholder={`Option ${option}`}
                        value={newQuestion[`option${option}`]}
                        onChange={(e) => setNewQuestion({ ...newQuestion, [`option${option}`]: e.target.value })} />
                    </div>
                  ))}
                  <div className="form-group">
                    <label>Correct Answer</label>
                    <select value={newQuestion.correctAnswer}
                      onChange={(e) => setNewQuestion({ ...newQuestion, correctAnswer: e.target.value })}>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>
                  <div className="button-group">
                    <button className="btn btn-success" onClick={handleAddQuestion}>💾 Save Question</button>
                    <button className="btn btn-secondary" onClick={() => {
                      setShowAddQuestion(false);
                      setNewQuestion({ questionText: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A" });
                    }}>Cancel</button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}