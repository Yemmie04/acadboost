import { useState } from "react";
import { QUIZZES, QUIZ_SUBJECTS } from "../data/quizzes";
import { subjectColor, subjectBg } from "../utils/colors";

export default function Quizzes({ dark }) {
  const [stage, setStage] = useState("pick");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);

  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const text = dark ? "#F4F4F5" : "#18181B";
  const textMuted = dark ? "#A1A1AA" : "#6B7280";
  const border = dark ? "#3F3F46" : "#E5E7EB";

  const card = {
    background: surface,
    borderRadius: 16,
    border: "1px solid " + border,
    padding: "16px 18px",
    marginBottom: 14,
  };

  function startQuiz(subject) {
    setSelectedSubject(subject);
    setCurrentQ(0);
    setSelected(null);
    setAnswers([]);
    setStage("quiz");
  }

  function handleSelect(idx) {
    if (selected !== null) return;
    setSelected(idx);
  }

  function handleNext() {
    const questions = QUIZZES[selectedSubject];
    const isCorrect = selected === questions[currentQ].answer;
    const newAnswers = [
      ...answers,
      {
        question: questions[currentQ].question,
        selected,
        correct: questions[currentQ].answer,
        isCorrect,
      },
    ];
    setAnswers(newAnswers);
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setStage("result");
    }
  }

  function resetQuiz() {
    setStage("pick");
    setSelectedSubject(null);
    setCurrentQ(0);
    setSelected(null);
    setAnswers([]);
  }

  if (stage === "pick") {
    return (
      <div style={{ padding: "16px 16px 80px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: text, marginBottom: 6 }}>
          Practice Quizzes
        </div>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 20 }}>
          Pick a subject and test yourself
        </div>
        {QUIZ_SUBJECTS.map((subject) => (
          <div
            key={subject}
            onClick={() => startQuiz(subject)}
            style={{ ...card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 14, flexShrink: 0,
              background: subjectBg(subject),
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22,
            }}>
              📖
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: text }}>{subject}</div>
              <div style={{ fontSize: 12, color: textMuted }}>
                {QUIZZES[subject].length} questions
              </div>
            </div>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: subjectBg(subject),
              display: "flex", alignItems: "center", justifyContent: "center",
              color: subjectColor(subject), fontSize: 18, fontWeight: 700,
            }}>
              →
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (stage === "quiz") {
    const questions = QUIZZES[selectedSubject];
    const question = questions[currentQ];
    const progress = (currentQ / questions.length) * 100;

    return (
      <div style={{ padding: "16px 16px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <button
            onClick={resetQuiz}
            style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 20, color: textMuted }}
          >
            ←
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: text }}>{selectedSubject}</div>
            <div style={{ fontSize: 12, color: textMuted }}>
              Question {currentQ + 1} of {questions.length}
            </div>
          </div>
          <div style={{
            background: subjectBg(selectedSubject),
            color: subjectColor(selectedSubject),
            fontSize: 12, fontWeight: 700,
            padding: "4px 12px", borderRadius: 20,
          }}>
            {currentQ + 1}/{questions.length}
          </div>
        </div>

        <div style={{ width: "100%", height: 6, background: border, borderRadius: 4, marginBottom: 24 }}>
          <div style={{
            width: progress + "%", height: 6,
            background: subjectColor(selectedSubject),
            borderRadius: 4, transition: "width 0.4s ease",
          }} />
        </div>

        <div style={{ ...card, marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: text, lineHeight: 1.5 }}>
            {question.question}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          {question.options.map((option, idx) => {
            let optionBg = surface;
            let optionBorder = border;
            let optionColor = text;
            if (selected !== null) {
              if (idx === question.answer) {
                optionBg = "#E1F5EE";
                optionBorder = "#1D9E75";
                optionColor = "#0F6E56";
              } else if (idx === selected && selected !== question.answer) {
                optionBg = "#FCEBEB";
                optionBorder = "#E24B4A";
                optionColor = "#A32D2D";
              }
            }
            return (
              <div
                key={idx}
                onClick={() => handleSelect(idx)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "14px 16px", borderRadius: 12, marginBottom: 10,
                  border: "1.5px solid " + optionBorder,
                  background: optionBg, cursor: selected !== null ? "default" : "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                  background: selected !== null && idx === question.answer
                    ? "#1D9E75"
                    : selected !== null && idx === selected && selected !== question.answer
                    ? "#E24B4A"
                    : border,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700,
                  color: selected !== null && (idx === question.answer || idx === selected) ? "#fff" : textMuted,
                }}>
                  {selected !== null && idx === question.answer
                    ? "✓"
                    : selected !== null && idx === selected && selected !== question.answer
                    ? "✕"
                    : String.fromCharCode(65 + idx)}
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, color: optionColor, flex: 1 }}>
                  {option}
                </div>
              </div>
            );
          })}
        </div>

        {selected !== null && (
          <button
            onClick={handleNext}
            style={{
              width: "100%", padding: "14px", borderRadius: 12,
              background: "#1D9E75", color: "#fff", border: "none",
              fontSize: 15, fontWeight: 700, cursor: "pointer",
            }}
          >
            {currentQ + 1 < questions.length ? "Next question →" : "See results →"}
          </button>
        )}
      </div>
    );
  }

  if (stage === "result") {
    const score = answers.filter((a) => a.isCorrect).length;
    const pct = Math.round((score / answers.length) * 100);
    const emoji = pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "💪";
    const message = pct >= 80 ? "Excellent work!" : pct >= 60 ? "Good effort!" : "Keep practising!";
    const resultColor = pct >= 70 ? "#1D9E75" : pct >= 50 ? "#BA7517" : "#A32D2D";

    return (
      <div style={{ padding: "16px 16px 80px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: text, marginBottom: 20 }}>
          Quiz Results
        </div>

        <div style={{ ...card, textAlign: "center", background: resultColor, border: "none", padding: "28px 20px" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>{emoji}</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
            {score}/{answers.length}
          </div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 4 }}>
            {pct}% correct
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.75)" }}>
            {message}
          </div>
        </div>

        <div style={card}>
          <div style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 14 }}>
            Review answers
          </div>
          {answers.map((a, idx) => (
            <div key={idx} style={{ padding: "12px 0", borderBottom: "1px solid " + border }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                <span style={{
                  fontSize: 12, fontWeight: 700, padding: "2px 8px",
                  borderRadius: 20, flexShrink: 0,
                  background: a.isCorrect ? "#E1F5EE" : "#FCEBEB",
                  color: a.isCorrect ? "#0F6E56" : "#A32D2D",
                }}>
                  {a.isCorrect ? "Correct" : "Wrong"}
                </span>
                <div style={{ fontSize: 13, fontWeight: 600, color: text, lineHeight: 1.4 }}>
                  {a.question}
                </div>
              </div>
              {!a.isCorrect && (
                <div style={{ fontSize: 12, color: "#0F6E56", marginLeft: 60 }}>
                  Correct answer: {QUIZZES[selectedSubject][idx].options[a.correct]}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => startQuiz(selectedSubject)}
            style={{
              flex: 1, padding: "14px", borderRadius: 12,
              background: "transparent", color: "#1D9E75",
              border: "1.5px solid #1D9E75",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
            }}
          >
            Try again
          </button>
          <button
            onClick={resetQuiz}
            style={{
              flex: 1, padding: "14px", borderRadius: 12,
              background: "#1D9E75", color: "#fff", border: "none",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
            }}
          >
            Pick subject
          </button>
        </div>
      </div>
    );
  }
}