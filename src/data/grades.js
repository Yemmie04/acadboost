export const INITIAL_GRADES = [
    { id: 1, subject: "Computer Science", score: 78, total: 100, date: "2026-05-10", type: "Test" },
    { id: 2, subject: "Mathematics", score: 65, total: 100, date: "2026-05-08", type: "Assignment" },
    { id: 3, subject: "Biology", score: 82, total: 100, date: "2026-05-06", type: "Test" },
    { id: 4, subject: "English", score: 74, total: 100, date: "2026-05-04", type: "Assignment" },
    { id: 5, subject: "Physics", score: 55, total: 100, date: "2026-04-30", type: "Final Exam" },
  ];
  
  export const GRADE_TYPES = ["Test", "Assignment", "Final Exam", "Quiz", "Presentation"];
  
  export function getGradeLabel(pct) {
    if (pct >= 70) return { label: "Good", color: "#1D9E75", bg: "#E1F5EE" };
    if (pct >= 50) return { label: "Average", color: "#BA7517", bg: "#FAEEDA" };
    return { label: "Needs work", color: "#A32D2D", bg: "#FCEBEB" };
  }
  
  export function getAverage(grades) {
    if (grades.length === 0) return 0;
    const total = grades.reduce((a, g) => a + (g.score / g.total) * 100, 0);
    return Math.round(total / grades.length);
  }