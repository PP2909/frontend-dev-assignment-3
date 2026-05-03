import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";

const initialStudents = [
  { id: 1, name: "Harsh Patel",  score: 91 },
  { id: 2, name: "Vihaan Malhotra", score: 27 },
  { id: 3, name: "Hamza Ali Mazari",  score: 81 },
  { id: 4, name: "Trisha Grover",  score: 36 },
  { id: 5, name: "Kabir Singh",    score: 55 },
];

let nextId = initialStudents.length + 1;

const LEAF_EMOJIS = ['🍂', '🍁', '🍃'];

const AUTUMN_LEAVES = [
  { left: '3%',  delay: '0s',    dur: '9s',   size: 18 },
  { left: '10%', delay: '1.5s',  dur: '7s',   size: 14 },
  { left: '18%', delay: '0.5s',  dur: '11s',  size: 20 },
  { left: '25%', delay: '2.2s',  dur: '8s',   size: 13 },
  { left: '33%', delay: '0.9s',  dur: '10s',  size: 22 },
  { left: '40%', delay: '1.8s',  dur: '7.5s', size: 16 },
  { left: '48%', delay: '3.0s',  dur: '9.5s', size: 19 },
  { left: '55%', delay: '0.3s',  dur: '8.5s', size: 15 },
  { left: '62%', delay: '2.6s',  dur: '10s',  size: 21 },
  { left: '70%', delay: '1.1s',  dur: '7s',   size: 17 },
  { left: '77%', delay: '0.7s',  dur: '9s',   size: 24 },
  { left: '84%', delay: '2.0s',  dur: '11s',  size: 14 },
  { left: '91%', delay: '1.4s',  dur: '8s',   size: 18 },
  { left: '97%', delay: '3.3s',  dur: '7.5s', size: 12 },
];

function AutumnLeaves() {
  return (
    <div className="blossom-container">
      {AUTUMN_LEAVES.map((l, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: l.left,
            top: '-30px',
            fontSize: l.size,
            animation: `fall ${l.dur} ${l.delay} infinite linear`,
            '--sway': '70px',
            pointerEvents: 'none',
          }}
        >
          {LEAF_EMOJIS[i % 3]}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState(initialStudents);

  const handleAdd = ({ name, score }) => {
    setStudents((prev) => [...prev, { id: nextId++, name, score }]);
  };

  const handleUpdateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  const handleRemove = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const total    = students.length;
  const passing  = students.filter((s) => s.score >= 40).length;
  const avgScore = total
    ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / total)
    : 0;

  return (
    <>
      <AutumnLeaves />
      <div className="bg-glow" />

      <div className="app-wrapper">
        <Header />

        <div className="stats-bar">
          <div className="stat-cell">
            <div className="stat-label">Total Students</div>
            <div className="stat-value">{total}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-label">Passing</div>
            <div className="stat-value">{passing}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-label">Average Score</div>
            <div className="stat-value">{total ? avgScore : "—"}</div>
          </div>
        </div>

        <StudentTable
          students={students}
          onUpdateScore={handleUpdateScore}
          onRemove={handleRemove}
        />

        <AddStudentForm onAdd={handleAdd} />

        <div className="footer-ornament">
          Academic Year 2025–26 · Web Dev II ~By Pragya Sinha
        </div>
      </div>
    </>
  );
}