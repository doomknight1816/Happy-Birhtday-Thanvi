// Game state
let completedGames = 0;
let correctNumber = Math.floor(Math.random() * 11); // 0-10
let memoryGame = [];
let memoryFlipped = [];
let memoryMatched = 0;
let memoryMoves = 0;

// Classical images for memory game
const classicalImages = ['🙏', '🕉️', '🪔', '🥁', '🎵', '🌺', '🪷', '🐦', '👑', '🔔', '💃', '🔥', '🌙', '⭐', '💎'];
const memoryCards = [...classicalImages, ...classicalImages];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupNumberGame();
    setupMemoryGame();
    nextScreen('screen1');
    
    document.getElementById('next1').onclick = () => nextScreen('screen2');
});

// Screen navigation
function nextScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Game 1: Number Guess
function setupNumberGame() {
    const grid = document.getElementById('number-buttons');
    grid.innerHTML = '';
    for(let i = 0; i <= 10; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.onclick = () => checkNumber(i);
        grid.appendChild(btn);
    }
}

function checkNumber(guess) {
    const hint = document.getElementById('number-hint');
    if(guess === correctNumber) {
        hint.innerHTML = '🎉 Perfect! Sacred number guessed correctly!<br>Challenge 1 Complete! 🙌';
        setTimeout(() => completeGame(1), 2000);
    } else {
        hint.innerHTML = `❌ Wrong! Try again. Hint: ${guess < correctNumber ? 'Higher' : 'Lower'} 🙏`;
    }
}

// Game 2: Memory
function setupMemoryGame() {
    memoryGame = memoryCards.sort(() => Math.random() - 0.5);
    const board = document.getElementById('memory-board');
    board.innerHTML = '';
    
    memoryGame.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'memory-card';
        cardEl.dataset.index = index;
        cardEl.dataset.value = card;
        cardEl.textContent = '🙂';
        cardEl.onclick = () => flipCard(cardEl);
        board.appendChild(cardEl);
    });
    
    memoryMoves = 0;
    memoryFlipped = [];
    memoryMatched = 0;
    updateMoves();
}

function flipCard(card) {
    if(memoryFlipped.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
        card.classList.add('flipped');
        card.textContent = card.dataset.value;
        memoryFlipped.push(card);
        
        if(memoryFlipped.length === 2) {
            setTimeout(checkMatch, 1000);
        }
    }
}

function checkMatch() {
    if(memoryFlipped[0].dataset.value === memoryFlipped[1].dataset.value) {
        memoryFlipped.forEach(card => {
            card.classList.add('matched');
        });
        memoryMatched++;
        if(memoryMatched === 15) {
            setTimeout(() => completeGame(2), 1000);
        }
    } else {
        memoryFlipped.forEach(card => {
            card.classList.remove('flipped');
            card.textContent = '🙂';
        });
    }
    memoryFlipped = [];
    memoryMoves++;
    updateMoves();
}

function updateMoves() {
    document.getElementById('memory-moves').textContent = `Moves: ${memoryMoves}`;
}

// Game 3: Quiz
document.querySelectorAll('.quiz-btn').forEach(btn => {
    btn.onclick = function() {
        // All answers are correct in their own way! :)
        document.getElementById('game3-screen').innerHTML = `
            <h2>🎉 Excellent Choice! 😎</h2>
            <p>Challenge 3 Complete! All are handsome in their own divine way! ✨</p>
            <button onclick="completeGame(3)" class="next-btn">Continue →</button>
        `;
        setTimeout(() => completeGame(4), 3000); // Auto complete
    };
});

// Complete game logic
function completeGame(gameNum) {
    completedGames++;
    updateProgress();
    
    if(completedGames === 3) {
        nextScreen('victory-screen');
    } else {
        nextScreen('screen2');
    }
}

function updateProgress() {
    document.getElementById('progress').textContent = `Progress: ${completedGames}/3`;
}

// Back buttons
document.getElementById('back1').onclick = () => nextScreen('screen2');
document.getElementById('back2').onclick = () => nextScreen('screen2');
document.getElementById('back3').onclick = () => nextScreen('screen2');

// Victory to Gift
document.getElementById('claim-gift').onclick = () => nextScreen('gift-screen');

// Gift opening
document.getElementById('gift-box').onclick = function() {
    this.classList.add('open');
    document.getElementById('gift-note').classList.remove('hidden');
    this.textContent = '✨';
};