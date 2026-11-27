//Each document.getElementById(...) finds an element in index.html and stores it in a variable, so the code can change its text or show and hide it later. 

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Define quiz questions and answers
const quizQuestions = [
  {
    question: "What gas do plants absorb from the air for photosynthesis?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false },
    ],
  },
  {
    question: "What is the largest animal that has ever lived?",
    answers: [
      { text: "African elephant", correct: false },
      { text: "Megalodon", correct: false },
      { text: "Blue whale", correct: true },
      { text: "Brachiosaurus", correct: false },
    ],
  },
  {
    question: "Which part of a plant carries water up from the roots?",
    answers: [
      { text: "Xylem", correct: true },
      { text: "Phloem", correct: false },
      { text: "Stomata", correct: false },
      { text: "Petals", correct: false },
    ],
  },
  {
    question: "Which of these animals is a mammal?",
    answers: [
      { text: "Shark", correct: false },
      { text: "Penguin", correct: false },
      { text: "Crocodile", correct: false },
      { text: "Bat", correct: true },
    ],
  },
  {
    question: "Which is the largest rainforest in the world?",
    answers: [
      { text: "Congo Rainforest", correct: false },
      { text: "Daintree Rainforest", correct: false },
      { text: "Amazon Rainforest", correct: true },
      { text: "Borneo Rainforest", correct: false },
    ],
  },
];

//currentQuestionIndex: which question is showing (starts at 0).
//score: how many answers were right.
//answersDisabled: stops extra clicks after an answer is picked.

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

//this line fills in the total on the quiz screen: "Question 1 of 5".
totalQuestionsSpan.textContent = quizQuestions.length;
//this fills in the total on the result screen: "You scored 3 out of 5".
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);


//startQuiz() gets the quiz ready and shows the first question. It runs every time a quiz begins.

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

//It removes active from the start screen, which hides it, and adds active to the quiz screen, which shows it. This is the .screen.active CSS rule from earlier.
  startScreen.classList.remove("active");

//showQuestion() fills in the question text and answer buttons for quizQuestions[0].
  quizScreen.classList.add("active");
  showQuestion();
}

//showQuestion() puts the current question on screen: its number, the progress bar, the question text, and one button per answer. It runs once per question, first from startQuiz() and then from selectAnswer() after each answer.

function showQuestion() {
  // reset state
  answersDisabled = false;
  //This takes one question object from the array. 
  const currentQuestion = quizQuestions[currentQuestionIndex];
  //Show the question number 
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  //This works out how far through you are and sets the green bar's width to match: question 1 is 0%, question 2 is 20%, and so on. The + "%" is needed because CSS needs a unit, like "40%".
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
 // Show the question text
  questionText.textContent = currentQuestion.question;
  //Remove the old buttons
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    //Makes a new, empty <button>
    const button = document.createElement("button");
    //Puts the answer text on it, like "Blue whale"
    button.textContent = answer.text;
    //Gives it the .answer-btn style from the CSS
    button.classList.add("answer-btn");

    //Stores whether it's correct, as data-correct="true" or "false"
    button.dataset.correct = answer.correct;
    //Runs selectAnswer() when it's clicked
    button.addEventListener("click", selectAnswer);
    //Adds it to the page
    answersContainer.appendChild(button);
  });
}

// selectAnswer(event) runs when you click an answer button. It marks the answers right or wrong, updates the score, waits one second, then moves on.

//When a click happens, the browser automatically passes an event object to the function. It describes the click. The important part here is event.target, which is the button that was clicked. You never pass event yourself; the browser does it because of addEventListener("click", selectAnswer) in showQuestion().

function selectAnswer(event) {
  //If the answers are already locked, return stops the function straight away. Otherwise it locks them now. Without this, someone could click all four buttons during the one-second pause and score several points.

  if (answersDisabled) return;
  answersDisabled = true;

//This reads the data-correct note from line 127, so isCorrect becomes true or false.
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

//answersContainer.children is the list of buttons inside the box. Array.from() turns it into a normal array so forEach can be used. The comment on line 144 calls this list a "NodeList", but .children actually returns an HTMLCollection. The reason for Array.from() is the same either way: that kind of list has no forEach.

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}


//showResults() runs once, after the last question. It switches to the result screen, shows your final score, and picks a message based on how well you did. It's called from selectAnswer() when currentQuestionIndex reaches the number of questions.

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  //This puts your score into "You scored _ out of 5". The "out of 5" part was already filled in by line 78 when the page loaded.
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
