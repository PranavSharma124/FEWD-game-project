const moles = document.querySelectorAll('.mole');
const scoreDisplay = document.getElementById('score');
const winMessage = document.getElementById('win-message');
const restartBtn = document.getElementById('restart-btn');

let score = 0;
let gameInterval;

function startGame() {
  score = 0;
  scoreDisplay.textContent = score;
  winMessage.classList.add('hidden');
  restartBtn.classList.add('hidden');

  gameInterval = setInterval(randomMole, 1000);
}

function randomMole() {
  moles.forEach(mole => mole.classList.remove('active'));
  const index = Math.floor(Math.random() * moles.length);
  moles[index].classList.add('active');
}

moles.forEach(mole => {
  mole.addEventListener('click', () => {
    if (mole.classList.contains('active')) {
      score++;
      scoreDisplay.textContent = score;
      if (score >= 5) stopGame();
    }
  });
});

function stopGame() {
  clearInterval(gameInterval);
  moles.forEach(mole => mole.classList.remove('active'));
  winMessage.classList.remove('hidden');
  restartBtn.classList.remove('hidden');
}

restartBtn.addEventListener('click', () => {
  startGame();
});

// Start game automatically
startGame();
