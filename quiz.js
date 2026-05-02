
const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None of the above"],
    answer: "1995"
  }
];

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");
const scoreSection = document.getElementById("score-section");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  optionButtons.forEach((btn, index) => {
    btn.textContent = currentQuestion.options[index];
    btn.onclick = () => selectAnswer(btn, currentQuestion.answer);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  optionButtons.forEach(btn => {
    btn.disabled = false;
    btn.style.backgroundColor = "";
    btn.style.color = "";
  });
}

function selectAnswer(selectedBtn, correctAnswer) {
  const isCorrect = selectedBtn.textContent === correctAnswer;
  if (isCorrect) {
    selectedBtn.style.backgroundColor = "green";
    selectedBtn.style.color = "white";
    score++;
  } else {
    selectedBtn.style.backgroundColor = "red";
    selectedBtn.style.color = "white";
  }

  optionButtons.forEach(btn => (btn.disabled = true));
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  questionElement.textContent = "";
  document.querySelector(".options").style.display = "none";
  nextBtn.style.display = "none";
  scoreSection.classList.remove("hide");
  scoreDisplay.textContent = `${score} / ${questions.length}`;
}



restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreSection.classList.add("hide");
  document.querySelector(".options").style.display = "flex";
  showQuestion();
});

showQuestion();