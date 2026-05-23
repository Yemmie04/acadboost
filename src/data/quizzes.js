export const QUIZZES = {
    "Computer Science": [
      {
        id: 1,
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"],
        answer: 0,
      },
      {
        id: 2,
        question: "Which data structure uses LIFO (Last In First Out)?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        answer: 1,
      },
      {
        id: 3,
        question: "What is the binary representation of the number 10?",
        options: ["1010", "1100", "1001", "0110"],
        answer: 0,
      },
      {
        id: 4,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Logic", "Home Tool Markup Language"],
        answer: 0,
      },
      {
        id: 5,
        question: "Which of these is NOT a programming language?",
        options: ["Python", "Java", "Photoshop", "JavaScript"],
        answer: 2,
      },
    ],
    "Mathematics": [
      {
        id: 1,
        question: "What is the value of π (pi) to 2 decimal places?",
        options: ["3.14", "3.16", "3.12", "3.18"],
        answer: 0,
      },
      {
        id: 2,
        question: "What is the square root of 144?",
        options: ["11", "12", "13", "14"],
        answer: 1,
      },
      {
        id: 3,
        question: "If x + 5 = 12, what is x?",
        options: ["5", "6", "7", "8"],
        answer: 2,
      },
      {
        id: 4,
        question: "What is 15% of 200?",
        options: ["25", "30", "35", "40"],
        answer: 1,
      },
      {
        id: 5,
        question: "What is the area of a circle with radius 7? (use π = 22/7)",
        options: ["144", "154", "164", "174"],
        answer: 1,
      },
    ],
    "Biology": [
      {
        id: 1,
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
        answer: 2,
      },
      {
        id: 2,
        question: "How many chromosomes does a normal human cell have?",
        options: ["23", "44", "46", "48"],
        answer: 2,
      },
      {
        id: 3,
        question: "What process do plants use to make food?",
        options: ["Respiration", "Photosynthesis", "Digestion", "Transpiration"],
        answer: 1,
      },
      {
        id: 4,
        question: "What is the basic unit of life?",
        options: ["Atom", "Molecule", "Cell", "Tissue"],
        answer: 2,
      },
      {
        id: 5,
        question: "Which blood type is known as the universal donor?",
        options: ["A", "B", "AB", "O"],
        answer: 3,
      },
    ],
    "English": [
      {
        id: 1,
        question: "What is a noun?",
        options: ["A word that describes an action", "A word that names a person, place or thing", "A word that describes a noun", "A connecting word"],
        answer: 1,
      },
      {
        id: 2,
        question: "Which of these is a synonym for 'happy'?",
        options: ["Sad", "Angry", "Joyful", "Tired"],
        answer: 2,
      },
      {
        id: 3,
        question: "What punctuation mark ends a question?",
        options: ["Full stop", "Exclamation mark", "Question mark", "Comma"],
        answer: 2,
      },
      {
        id: 4,
        question: "What is the plural of 'child'?",
        options: ["Childs", "Childes", "Children", "Childrens"],
        answer: 2,
      },
      {
        id: 5,
        question: "Which tense is this sentence: 'She was running'?",
        options: ["Present tense", "Past continuous", "Future tense", "Present perfect"],
        answer: 1,
      },
    ],
    "Physics": [
      {
        id: 1,
        question: "What is the unit of force?",
        options: ["Watt", "Joule", "Newton", "Pascal"],
        answer: 2,
      },
      {
        id: 2,
        question: "What is the speed of light in a vacuum?",
        options: ["3 x 10^6 m/s", "3 x 10^8 m/s", "3 x 10^10 m/s", "3 x 10^4 m/s"],
        answer: 1,
      },
      {
        id: 3,
        question: "Which law states that every action has an equal and opposite reaction?",
        options: ["Newton's 1st Law", "Newton's 2nd Law", "Newton's 3rd Law", "Law of Gravity"],
        answer: 2,
      },
      {
        id: 4,
        question: "What is the unit of electrical resistance?",
        options: ["Volt", "Ampere", "Ohm", "Watt"],
        answer: 2,
      },
      {
        id: 5,
        question: "What type of energy does a moving object have?",
        options: ["Potential energy", "Chemical energy", "Kinetic energy", "Thermal energy"],
        answer: 2,
      },
    ],
  };
  
  export const QUIZ_SUBJECTS = Object.keys(QUIZZES);