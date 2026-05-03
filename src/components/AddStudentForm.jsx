import { useState } from "react";

export default function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const parsedScore = parseInt(score, 10);

    if (!trimmedName) {
      setError("Please enter a student name.");
      return;
    }
    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      setError("Score must be a number between 0 and 100.");
      return;
    }

    onAdd({ name: trimmedName, score: parsedScore });
    setName("");
    setScore("");
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <section className="form-section" aria-label="Add new student">
      <div className="form-header">
        <div className="form-header-icon">+</div>
        <h2>Enrol New Student</h2>
      </div>
      <div className="form-body">
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              placeholder="e.g. Natasha Singh"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="form-field">
            <label htmlFor="student-score">Score (0–100)</label>
            <input
              id="student-score"
              type="number"
              placeholder="e.g. 78"
              min="0"
              max="100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="form-field">
            <label style={{ visibility: "hidden" }}>Action</label>
            <button className="btn btn-submit" onClick={handleSubmit}>
              Add Student
            </button>
          </div>
        </div>
        {error && <p className="form-error">{error}</p>}
      </div>
    </section>
  );
}