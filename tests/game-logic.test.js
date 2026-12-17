const assert = require('node:assert/strict');
const test = require('node:test');
const game = require('../game-logic.js');

test('resolves wins, losses, and ties', () => {
  assert.equal(game.getOutcome('rock', 'scissors'), 'wins');
  assert.equal(game.getOutcome('paper', 'scissors'), 'losses');
  assert.equal(game.getOutcome('paper', 'paper'), 'ties');
});

test('maps random values to each legal move', () => {
  assert.equal(game.randomMove(() => 0), 'rock');
  assert.equal(game.randomMove(() => 0.5), 'paper');
  assert.equal(game.randomMove(() => 0.999), 'scissors');
});

test('rejects invalid moves', () => {
  assert.throws(() => game.getOutcome('lizard', 'rock'), RangeError);
});
