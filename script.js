window.onload = function () {
  welcomeUser();
  loadQuestion();
};

const quiz = [
    // List of question for the quiz
  {
    question: "What is the capital of France?",
    options: ["A. Paris", "B. Rome", "C. Madrid"],
    correctAnswer: 0,
  },
  {
    question: 'Who wrote the book "1984"?',
    options: ["A. George Orwell", "B. Aldous Huxley", "C. Ernest Hemingway"],
    correctAnswer: 0,
  },
  {
    question: "Who is the founder of Microsoft?",
    options: ["A. Steve Jobs", "B. Bill Gates", "C. Jeff Bezos"],
    correctAnswer: 1,
  },
  {
    question: "What is the tallest mountain in the world?",
    options: ["A. Mount Everest", "B. K2", "C. Mount Kilimanjaro"],
    correctAnswer: 0,
  },
  {
    question: "What is the currency of Japan?",
    options: ["A. Yen", "B. Won", "C. Rupee"],
    correctAnswer: 0,
  },
];

// 1. Start by welcoming the user and explaining the rules of the quiz.
function welcomeUser() {
  alert(
    "Welcome to Trivia Night!\n\nHere are the rules:\n• You'll be asked 5 multiple-choice questions.\n• Select the correct answer by clicking A, B, or C.\n• Each correct answer earns you 1 point.\n• You'll get feedback after each question.\n• At the end, you'll see your final score and a message based on your performance.\n\nReady to test your knowledge?"
  );
}


// 2. Display a series of questions and ask the user to select an answer from a list of multiple choice options.
let currentQuestion = 0; //Question that the user is presently on
let score = 0; //to store user's score from each question

//load the present question and the options
function loadQuestion() {
  const container = document.getElementById("quiz-container");
  const feedback = document.getElementById("feedback");
  feedback.textContent = "";

  if (currentQuestion < quiz.length) {
    const q = quiz[currentQuestion];
    container.innerHTML = `
          <div class="question-box">
            <h2>Question ${currentQuestion + 1}</h2>
            <p>${q.question}</p>
            <div class="options">
              ${q.options
                .map(
                  (opt, i) =>
                    `<button onclick="checkAnswer(${i})">${opt}</button>`
                )
                .join("")}
            </div>
          </div>
        `;
  } else {
    container.innerHTML = "";
    document.getElementById("score-box").innerHTML = `
          You scored ${score} out of ${quiz.length}.<br>
          ${
            score === quiz.length
              ? "Perfect score! You're a trivia master!"
              : "Great effort! Thanks for playing!"
          }
        `;
         // Trigger confetti only for perfect score
    if (score === quiz.length && typeof confetti === "function") {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      });
    }
   // Show Play Again button
  document.getElementById("play-again-btn").style.display = "inline-block";
}
}

// 4. Display feedback to the user after each question, letting them know whether they answered correctly or incorrectly.
function checkAnswer(selected) {
  const correct = quiz[currentQuestion].correctAnswer;
  const feedback = document.getElementById("feedback");

  if (selected === correct) {
    score++;
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.textContent = `Incorrect. Correct answer: ${quiz[currentQuestion].options[correct]}`;
    feedback.style.color = "red";
  }

  currentQuestion++;
  setTimeout(loadQuestion, 1500);
}

// Play Again button logic
document.getElementById("play-again-btn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  document.getElementById("score-box").innerHTML = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("play-again-btn").style.display = "none";
  loadQuestion();
});


