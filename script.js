// --- GAME STATE ---
let userScore = 0;
let compScore = 0;
const choices = ['rock', 'paper', 'scissors'];
const emojiMap = {
    'rock': '✊',
    'paper': '✋',
    'scissors': '✌️'
};

// --- DOM ELEMENTS ---
const userScoreSpan = document.getElementById('user-score');
const compScoreSpan = document.getElementById('comp-score');
const userHandDiv = document.getElementById('user-hand');
const compHandDiv = document.getElementById('comp-hand');
const resultMsg = document.getElementById('result-msg');
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const resetBtn = document.getElementById('reset');

// --- EVENT LISTENERS ---
rockBtn.addEventListener('click', () => playGame('rock'));
paperBtn.addEventListener('click', () => playGame('paper'));
scissorsBtn.addEventListener('click', () => playGame('scissors'));
resetBtn.addEventListener('click', resetGame);

// --- MAIN LOGIC ---
function playGame(userChoice) {
    // 1. Reset UI for animation
    resultMsg.textContent = "Battling...";
    resultMsg.style.color = "#fff";
    
    // Add shake animation class
    userHandDiv.classList.add('shake');
    compHandDiv.classList.add('shake');
    
    // Reset icons to rock for the shake effect (classic RPS style)
    userHandDiv.textContent = emojiMap['rock'];
    compHandDiv.textContent = emojiMap['rock'];

    // 2. Wait for animation to finish (500ms) then reveal result
    setTimeout(() => {
        // Remove shake class
        userHandDiv.classList.remove('shake');
        compHandDiv.classList.remove('shake');

        // Generate computer choice
        const compChoice = choices[Math.floor(Math.random() * choices.length)];

        // Update Icons
        userHandDiv.textContent = emojiMap[userChoice];
        compHandDiv.textContent = emojiMap[compChoice];

        // Determine Winner
        const result = getWinner(userChoice, compChoice);
        updateScore(result);
        displayResult(result, userChoice, compChoice);

    }, 500); // Match this time with CSS animation duration
}

function getWinner(p, c) {
    if (p === c) return 'draw';
    if (
        (p === 'rock' && c === 'scissors') ||
        (p === 'paper' && c === 'rock') ||
        (p === 'scissors' && c === 'paper')
    ) {
        return 'win';
    }
    return 'lose';
}

function updateScore(result) {
    if (result === 'win') {
        userScore++;
        userScoreSpan.textContent = userScore;
    } else if (result === 'lose') {
        compScore++;
        compScoreSpan.textContent = compScore;
    }
}

function displayResult(result, userChoice, compChoice) {
    if (result === 'win') {
        resultMsg.textContent = `You Win! ${capitalize(userChoice)} beats ${capitalize(compChoice)}.`;
        resultMsg.style.color = "var(--win-color)";
        // Optional: Add glow effect to winner
        userHandDiv.style.filter = "drop-shadow(0 0 15px var(--win-color))";
        compHandDiv.style.filter = "none";
    } else if (result === 'lose') {
        resultMsg.textContent = `You Lose! ${capitalize(compChoice)} beats ${capitalize(userChoice)}.`;
        resultMsg.style.color = "var(--lose-color)";
        compHandDiv.style.filter = "drop-shadow(0 0 15px var(--lose-color))";
        userHandDiv.style.filter = "none";
    } else {
        resultMsg.textContent = "It's a Draw!";
        resultMsg.style.color = "var(--draw-color)";
        userHandDiv.style.filter = "none";
        compHandDiv.style.filter = "none";
    }
}

// --- UTILITIES ---
function resetGame() {
    userScore = 0;
    compScore = 0;
    userScoreSpan.textContent = 0;
    compScoreSpan.textContent = 0;
    resultMsg.textContent = "Choose your weapon!";
    resultMsg.style.color = "#fff";
    userHandDiv.textContent = emojiMap['rock'];
    compHandDiv.textContent = emojiMap['rock'];
    userHandDiv.style.filter = "none";
    compHandDiv.style.filter = "none";
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
