const questions = [
    { question: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: 0 },
    { question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
    { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
    { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
    { question: "What is the chemical symbol for water?", options: ["H2O", "CO2", "O2", "HO"], answer: 0 },
    { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], answer: 1 },
    { question: "What is the boiling point of water in Celsius?", options: ["50°C", "90°C", "100°C", "120°C"], answer: 2 },
    { question: "Which animal is known as the King of the Jungle?", options: ["Tiger", "Elephant", "Lion", "Bear"], answer: 2 },
    { question: "What is the largest mammal in the world?", options: ["Elephant", "Blue Whale", "Giraffe", "Shark"], answer: 1 },
    { question: "What is the fastest land animal?", options: ["Lion", "Horse", "Cheetah", "Leopard"], answer: 2 }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const feedbackEl = document.getElementById("feedback");
const feedbackText = document.getElementById("feedback-text");
const feedbackIcon = document.getElementById("feedback-icon");
const scoreEl = document.getElementById("score");
const currentNumEl = document.getElementById("current-question-num");
const progressBar = document.getElementById("progress-bar");
const quizMain = document.getElementById("quiz-main");
const resultSection = document.getElementById("result");
const finalScoreEl = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const quizMeta = document.querySelector(".quiz-meta");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreEl.innerText = score;
    quizMain.classList.remove("hidden");
    resultSection.classList.add("hidden");
    quizMeta.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const currentQ = questions[currentQuestionIndex];
    questionEl.innerText = currentQ.question;
    optionsEl.innerHTML = "";
    feedbackEl.className = "feedback hidden";
    nextBtn.classList.add("hidden");
    
    currentNumEl.innerText = currentQuestionIndex + 1;
    updateProgress();

    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.classList.add("option-btn");
        btn.addEventListener("click", () => selectOption(btn, index, currentQ.answer));
        optionsEl.appendChild(btn);
    });
}

function selectOption(selectedBtn, selectedIndex, correctIndex) {
    if (answered) return;
    answered = true;
    
    const allButtons = optionsEl.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add("correct");
        score++;
        scoreEl.innerText = score;
        showFeedback(true, "Correct!");
    } else {
        selectedBtn.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct");
        showFeedback(false, "Incorrect! The correct answer was: " + questions[currentQuestionIndex].options[correctIndex]);
    }
    
    nextBtn.classList.remove("hidden");
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerText = "Show Results";
    } else {
        nextBtn.innerText = "Next Question";
    }
}

function showFeedback(isCorrect, message) {
    feedbackEl.classList.remove("hidden", "correct", "wrong");
    if (isCorrect) {
        feedbackEl.classList.add("correct");
        feedbackIcon.innerText = "✓";
    } else {
        feedbackEl.classList.add("wrong");
        feedbackIcon.innerText = "✗";
    }
    feedbackText.innerText = message;
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showResults() {
    quizMain.classList.add("hidden");
    resultSection.classList.remove("hidden");
    quizMeta.classList.add("hidden");
    progressBar.style.width = "100%";
    
    finalScoreEl.innerText = score;
    
    let msg = "";
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) msg = "Outstanding amazing performance!";
    else if (percentage >= 70) msg = "Great job! You have good general knowledge.";
    else if (percentage >= 50) msg = "Not bad! But there's room for improvement.";
    else msg = "Keep practicing! You'll get better.";
    
    resultMessage.innerText = msg;
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener("click", initQuiz);

// Start the quiz on load
initQuiz();
