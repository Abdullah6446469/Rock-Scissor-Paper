const score = loadScore();
const resultLabel = document.querySelector('#result');
const roundLabel = document.querySelector('#round');
const scoreLabel = document.querySelector('#score');
const autoPlayButton = document.querySelector('#autoplay');
let autoPlayTimer = null;

function loadScore() {
  const emptyScore = { wins: 0, losses: 0, ties: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem('rps-score'));
    const validScore = ['wins', 'losses', 'ties'].every(
      (key) => Number.isSafeInteger(saved?.[key]) && saved[key] >= 0
    );
    if (!validScore) {
      return { ...emptyScore };
    }
    return { wins: saved.wins, losses: saved.losses, ties: saved.ties };
  } catch {
    return { ...emptyScore };
  }
}

function saveScore() {
  try {
    localStorage.setItem('rps-score', JSON.stringify(score));
  } catch {
    // The current round still works when browser storage is disabled.
  }
}

function renderScore() {
  scoreLabel.textContent = `Wins ${score.wins}  ·  Losses ${score.losses}  ·  Ties ${score.ties}`;
}

function playRound(playerMove) {
  const computerMove = RockPaperScissors.randomMove();
  const outcome = RockPaperScissors.getOutcome(playerMove, computerMove);
  score[outcome] += 1;
  const messages = { wins: 'You win.', losses: 'You lose.', ties: 'It is a tie.' };
  resultLabel.textContent = messages[outcome];
  roundLabel.textContent = `You chose ${playerMove}; the computer chose ${computerMove}.`;
  renderScore();
  saveScore();
}

function stopAutoPlay() {
  if (autoPlayTimer !== null) {
    window.clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
  autoPlayButton.textContent = 'Auto play';
  autoPlayButton.setAttribute('aria-pressed', 'false');
}

document.querySelector('.moves').addEventListener('click', (event) => {
  const button = event.target.closest('[data-move]');
  if (button) playRound(button.dataset.move);
});

document.querySelector('#reset').addEventListener('click', () => {
  stopAutoPlay();
  Object.assign(score, { wins: 0, losses: 0, ties: 0 });
  resultLabel.textContent = 'Score reset. Choose a move.';
  roundLabel.textContent = '';
  renderScore();
  saveScore();
});

autoPlayButton.addEventListener('click', () => {
  if (autoPlayTimer !== null) {
    stopAutoPlay();
    return;
  }
  autoPlayButton.textContent = 'Stop auto play';
  autoPlayButton.setAttribute('aria-pressed', 'true');
  autoPlayTimer = window.setInterval(() => {
    playRound(RockPaperScissors.randomMove());
  }, 1000);
});

document.addEventListener('keydown', (event) => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  const movesByKey = { r: 'rock', p: 'paper', s: 'scissors' };
  const move = movesByKey[event.key.toLowerCase()];
  if (move) playRound(move);
});

renderScore();
