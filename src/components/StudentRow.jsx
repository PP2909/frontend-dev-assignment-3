import { useState } from "react";

export default function StudentRow({ student, index, onUpdateScore, onRemove }) {
  const [editScore, setEditScore] = useState(student.score);
  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    const val = parseInt(editScore, 10);
    if (!isNaN(val) && val >= 0 && val <= 100) {
      onUpdateScore(student.id, val);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleUpdate();
  };

  return (
    <tr>
      <td className="col-no">{index + 1}.</td>
      <td className="col-name">{student.name}</td>
      <td className="col-score">{student.score}</td>
      <td className="col-status">
        <span className={isPassing ? "badge badge-pass" : "badge badge-fail"}>
          {isPassing ? "Pass" : "Fail"}
        </span>
      </td>
      <td className="col-action">
        <div className="score-edit">
          <input
            className="score-input"
            type="number"
            min="0"
            max="100"
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label={`Update score for ${student.name}`}
          />
          <button className="btn btn-update" onClick={handleUpdate}>
            Update
          </button>
          <button
            className="btn btn-remove"
            onClick={() => onRemove(student.id)}
            aria-label={`Remove ${student.name}`}
          >
            ✕
          </button>
        </div>
      </td>
    </tr>
  );
}