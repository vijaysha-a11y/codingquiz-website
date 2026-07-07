import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function Quiz({ user }) {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quizData, setQuizData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/quiz/${quizId}`);
        setQuizData(res.data);
      } catch (err) {
        alert("Error fetching quiz");
        navigate("/quizzes");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId, navigate]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [String(questionId)]: answer,
    }));
  };

  const handleSubmit = async () => {
    const confirmSubmit = window.confirm("Are you sure you want to submit this quiz?");
    if (!confirmSubmit) return;

    try {
      const res = await axios.post("http://localhost:8080/api/submit-quiz", {
        username: user.username,
        quizId,
        answers,
      });

      setScore(res.data.score);
      setShowResults(true);
    } catch (err) {
      alert("Error submitting quiz");
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (loading) return <p>Loading quiz...</p>;
  if (!quizData || !quizData.questions || quizData.questions.length === 0) {
    return <p className="error">Quiz not found</p>;
  }

  if (showResults) {
    const percentage = ((score / quizData.questions.length) * 100).toFixed(1);
    return (
      <div className="container">
        <h1>🎉 Quiz Completed!</h1>
        <h3>{score}/{quizData.questions.length}</h3>
        <p>Your Score: {percentage}%</p>
        <button className="btn btn-secondary btn-lg" onClick={() => navigate("/quizzes")}>
          Back to Quizzes
        </button>
      </div>
    );
  }

  const question = quizData.questions[currentQuestion];
  if (!question) return <p>No question available</p>;

  return (
    <div className="container wide-container">
      <h1>{quizData.title}</h1>
      <div className="info">
        Question {currentQuestion + 1} of {quizData.questions.length}
      </div>

      <div className="question-card">
        <div className="question-number">Question {currentQuestion + 1}</div>

        {/* ✅ Paragraph - agar DB mein data ho tabhi show hoga */}
        {question.paragraph && (
          <div className="paragraph-text" style={{
            background: "#f0f4ff",
            border: "1px solid #c0d0ff",
            borderRadius: "8px",
            padding: "12px 16px",
            marginBottom: "14px",
            fontSize: "0.95rem",
            color: "#333",
            lineHeight: "1.6"
          }}>
            {question.paragraph}
          </div>
        )}

        {/* ✅ Question Text - fix: questionText use karo */}
        <div className="question-text">{question.questionText}</div>

        <div>
          {["A", "B", "C", "D"].map((opt) => {
            const optionKey = `option${opt}`;
            return (
              <div key={`${question.id}-${opt}`} className="option-group">
                <input
                  type="radio"
                  id={`option-${question.id}-${opt}`}
                  name={`question-${question.id}`}
                  value={opt}
                  checked={answers[String(question.id)] === opt}
                  onChange={() => handleAnswerChange(question.id, opt)}
                />
                <label htmlFor={`option-${question.id}-${opt}`}>
                  {question[optionKey]}
                </label>
              </div>
            );
          })}
        </div>
      </div>

      <div className="button-group" style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "20px" }}>
        <button
          className="btn btn-secondary btn-lg"
          onClick={handlePrev}
          disabled={currentQuestion === 0}
        >
          ← Previous
        </button>
        <button
          className="btn btn-secondary btn-lg"
          onClick={handleNext}
          disabled={currentQuestion === quizData.questions.length - 1}
        >
          Next →
        </button>
        {user.role !== "ADMIN" && (
          <button
            className="btn btn-success btn-lg"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== quizData.questions.length}
          >
            Submit Quiz
          </button>
        )}
      </div>

      {user.role === "ADMIN" && (
        <div className="admin-controls" style={{ marginTop: "20px" }}>
          <button className="btn btn-warning btn-lg" onClick={() => navigate(`/admin/edit/${quizId}`)}>
            Edit Quiz
          </button>
          <button className="btn btn-danger btn-lg" onClick={() => navigate(`/admin/delete/${quizId}`)}>
            Delete Quiz
          </button>
        </div>
      )}
    </div>
  );
}