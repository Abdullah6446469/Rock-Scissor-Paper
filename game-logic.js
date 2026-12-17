(function exposeGameLogic(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.RockPaperScissors = api;
  }
})(globalThis, function createGameLogic() {
  const moves = ['rock', 'paper', 'scissors'];
  const beats = { rock: 'scissors', paper: 'rock', scissors: 'paper' };

  function randomMove(random = Math.random) {
    return moves[Math.floor(random() * moves.length)];
  }

  function getOutcome(playerMove, computerMove) {
    if (!moves.includes(playerMove) || !moves.includes(computerMove)) {
      throw new RangeError('Moves must be rock, paper, or scissors.');
    }
    if (playerMove === computerMove) return 'ties';
    return beats[playerMove] === computerMove ? 'wins' : 'losses';
  }

  return { moves, randomMove, getOutcome };
});
