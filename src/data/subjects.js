export const SUBJECTS = [
    "Mathematics",
    "Computer Science",
    "Biology",
    "English",
    "Physics",
    "Chemistry",
    "Economics",
    "Accounting",
  ];
  
  export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  export const SAMPLE_SESSIONS = [
    { id: 1, subject: "Computer Science", day: "Mon", time: "07:00", duration: 60, done: true },
    { id: 2, subject: "Mathematics", day: "Mon", time: "09:00", duration: 90, done: false },
    { id: 3, subject: "Biology", day: "Tue", time: "08:00", duration: 60, done: false },
    { id: 4, subject: "English", day: "Wed", time: "07:30", duration: 45, done: false },
    { id: 5, subject: "Computer Science", day: "Thu", time: "10:00", duration: 120, done: false },
    { id: 6, subject: "Mathematics", day: "Fri", time: "08:00", duration: 60, done: false },
  ];
  
  export const SAMPLE_EXAMS = [
    { id: 1, subject: "Computer Science", date: "2026-06-10", type: "Final Exam" },
    { id: 2, subject: "Mathematics", date: "2026-06-14", type: "Test" },
    { id: 3, subject: "Biology", date: "2026-06-20", type: "Final Exam" },
  ];
  
  export const GRADES = [
    { subject: "Computer Science", score: 78, total: 100 },
    { subject: "Mathematics", score: 65, total: 100 },
    { subject: "Biology", score: 82, total: 100 },
    { subject: "English", score: 74, total: 100 },
  ];