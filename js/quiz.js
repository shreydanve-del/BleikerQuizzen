const questions = [
    {
        question: "Hva betyr HTML?",
        options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Media Link", "Home Tool Markup Language"],
        correct: "A"
    },
    {
        question: "Hva er en algoritme?",
        options: ["En type datamaskin", "En steg-for-steg løsning på et problem", "En nettside", "En database"],
        correct: "B"
    },
    {
        question: "Hva er en database?",
        options: ["Et program", "En strukturert samling av data", "En nettside", "En server"],
        correct: "B"
    },
    {
        question: "Hva betyr UX i design?",
        options: ["User Experience", "User Extension", "Universal Execution", "User Example"],
        correct: "A"
    },
    {
        question: "Hva gjør CSS i webdesign?",
        options: ["Lager databaser", "Bestemmer utseendet på nettsider", "Lagrer data", "Lager servere"],
        correct: "B"
    },
    {
        question: "Hva betyr API?",
        options: ["Application Programming Interface", "Advanced Program Internet", "Automatic Program Integration", "Applied Programming Input"],
        correct: "A"
    },
    {
        question: "Hva er versjonskontroll (Git)?",
        options: ["Backup av PC", "System for å spore endringer i kode", "Antivirus", "Database"],
        correct: "B"
    },
    {
        question: "Hva er cybersikkerhet?",
        options: ["Design av nettsider", "Beskyttelse av systemer og data mot digitale angrep", "Spillutvikling", "Datamaskinbygging"],
        correct: "B"
    },
    {
        question: "Hva er en frontend-utvikler?",
        options: ["Jobber med databaser", "Lager det brukeren ser i en nettside", "Jobber med servere", "Jobber med nettverk"],
        correct: "B"
    },
    {
        question: "Hva er kunstig intelligens?",
        options: ["Datamaskiner som kan lære og ta beslutninger", "En type maskinvare", "En nettside", "En database"],
        correct: "A"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let playerName = '';

const questionContainer = document.getElementById('question-container');
const feedbackDiv = document.getElementById('feedback');
const resultDiv = document.getElementById('result');
const nameInputDiv = document.getElementById('name-input');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');
const highscoreList = document.getElementById('highscore-list');
const restartBtn = document.getElementById('restart-btn');
const playerNameInput = document.getElementById('player-name');
const submitNameBtn = document.getElementById('submit-name');
const currentScoreEl = document.getElementById('current-score');

document.addEventListener('DOMContentLoaded', () => {
    nameInputDiv.style.display = 'block';
});

submitNameBtn.addEventListener('click', () => {
    playerName = playerNameInput.value.trim();
    if (playerName) {
        nameInputDiv.style.display = 'none';
        startQuiz();
    }
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    currentScoreEl.textContent = 'Poeng: 0';
    showQuestion();
}

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.classList.add('option-btn');
        btn.dataset.option = String.fromCharCode(65 + index);
        btn.addEventListener('click', selectAnswer);
        optionsEl.appendChild(btn);
    });
    questionContainer.style.display = 'block';
    feedbackDiv.style.display = 'none';
}

function selectAnswer(e) {
    const selected = e.target.dataset.option;
    const correct = questions[currentQuestionIndex].correct;
    if (selected === correct) {
        score++;
        feedbackText.textContent = 'Riktig!';
        feedbackText.style.color = 'green';
    } else {
        feedbackText.textContent = 'Feil. Riktig svar er ' + correct + '.';
        feedbackText.style.color = 'red';
    }
    currentScoreEl.textContent = 'Poeng: ' + score;
    questionContainer.style.display = 'none';
    feedbackDiv.style.display = 'block';
    // Deaktiver knapper
    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    scoreEl.textContent = score + '/' + questions.length;
    saveHighscore();
    loadHighscore();
    resultDiv.style.display = 'block';
    feedbackDiv.style.display = 'none';
}

function saveHighscore() {
    let highscores = JSON.parse(localStorage.getItem('highscores')) || [];
    highscores.push({ name: playerName, score: score });
    highscores.sort((a, b) => b.score - a.score);
    highscores = highscores.slice(0, 5);
    localStorage.setItem('highscores', JSON.stringify(highscores));
}

function loadHighscore() {
    const highscores = JSON.parse(localStorage.getItem('highscores')) || [];
    highscoreList.innerHTML = '';
    highscores.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = entry.name + ': ' + entry.score;
        highscoreList.appendChild(li);
    });
}

restartBtn.addEventListener('click', () => {
    resultDiv.style.display = 'none';
    nameInputDiv.style.display = 'block';
    playerNameInput.value = '';
});
