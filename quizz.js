const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java", "Python"],
    correct: 1
  },
  {
    question: "Which is used for web interactivity?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

loadQuestion();

function loadQuestion() {
  selectedAnswer = null;
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;

  optionBtns.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.style.background = "#007bff";
  });
}

function selectAnswer(index) {
  selectedAnswer = index;

  optionBtns.forEach(btn => btn.style.background = "#007bff");
  optionBtns[index].style.background = "orange";
}

function nextQuestion() {
  if (selectedAnswer === null) return;

  if (selectedAnswer === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector(".options").classList.add("hidden");
  document.getElementById("nextBtn").classList.add("hidden");
  questionEl.classList.add("hidden");

  resultBox.classList.remove("hidden");
  scoreText.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  resultBox.classList.add("hidden");
  document.querySelector(".options").classList.remove("hidden");
  document.getElementById("nextBtn").classList.remove("hidden");
  questionEl.classList.remove("hidden");

  loadQuestion();
}
