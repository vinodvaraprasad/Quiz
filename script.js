const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const scoreText = document.getElementById('score-text');
const progressElement = document.getElementById('progress');
const scoreDisplay = document.getElementById('score-display');

let currentQuestionIndex = 0;
let score = 0;
let answeredCount = 0;            // number of questions answered so far
let answeredThisQuestion = false; // guard to prevent double-counting

const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false },
            { text: "Paris", correct: true },
            { text: "Rome", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "HTML", correct: true },
            { text: "C++", correct: false }
        ]
    }
];

startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartButton.addEventListener('click', restartQuiz);

function startQuiz() {
    startScreen.classList.add('hide');
    quizScreen.classList.remove('hide');

    // reset counters
    score = 0;
    currentQuestionIndex = 0;
    answeredCount = 0;
    answeredThisQuestion = false;

    updateScoreDisplay();
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    // show how many questions have been answered so far (start shows 0 of N)
    progressElement.textContent = `${answeredCount} of ${questions.length}`;
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.textContent = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    // allow answering again for new question
    answeredThisQuestion = false;
    // enable buttons cleanup
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    // Prevent double-processing for same question
    if (answeredThisQuestion) return;
    answeredThisQuestion = true;

    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === 'true';

    if (correct) {
        score++;
        updateScoreDisplay();
    }

    // disable all buttons to avoid repeated clicks and apply statuses
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        setStatusClass(button, button.dataset.correct === 'true');
    });

    // increment answered count and update progress (shows 1 of N after first answer, etc.)
    answeredCount++;
    progressElement.textContent = `${answeredCount} of ${questions.length}`;

    if (currentQuestionIndex < questions.length - 1) {
        nextButton.classList.remove('hide');
    } else {
        // all questions answered -> show results after brief pause
        setTimeout(showResults, 500);
    }
}

function updateScoreDisplay() {
    scoreDisplay.textContent = `Score: ${score}`;
}

function setStatusClass(element, correct) {
    element.classList.remove('correct', 'wrong');
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function showResults() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');

    // clear previous color classes
    scoreText.classList.remove('low-score', 'medium-score', 'high-score');

    if (score < 1) {
        scoreText.textContent = `You scored ${score} out of ${questions.length}. Restart the quiz to improve your score.`;
        scoreText.classList.add('low-score');
    } else if (score >= 1 && score <= 2) {
        scoreText.textContent = `You scored ${score} out of ${questions.length}. Good effort! You're on the right track—keep practicing and you'll do even better.`;
        scoreText.classList.add('medium-score');
    } else { // score > 2
        scoreText.textContent = `You scored ${score} out of ${questions.length}. Excellent work! Your knowledge is impressive—keep it up and you'll be a quiz master in no time!`;
        scoreText.classList.add('high-score');
    }
}

function restartQuiz() {
    // reset everything and go back to start
    score = 0;
    currentQuestionIndex = 0;
    answeredCount = 0;
    answeredThisQuestion = false;

    updateScoreDisplay();
    resultScreen.classList.add('hide');
    startScreen.classList.remove('hide');
}
