/**
 * Game state management and core logic for TicTacToe AI.
 */

import { getBestMove, checkWinner } from '../ai/minimax.js';
import * as storage from '../utils/storage.js';

const PLAYER = 'X';
const AI = 'O';
const EMPTY = null;

export class GameState {
  constructor() {
    this.boardSize = 3;
    this.difficulty = 'hard';
    this.mode = 'pvc';
    this.scores = storage.loadScores();
    this.gamesPlayed = storage.loadGames();
    this.reset();
  }

  reset() {
    this.board = Array(this.boardSize * this.boardSize).fill(EMPTY);
    this.current = PLAYER;
    this.gameOver = false;
    this.winner = null;
    this.winLine = [];
    this.history = [];
    this.totalMoves = 0;
    this.nodesEval = 0;
    this.aiThinkTime = 0;
  }

  setDifficulty(d) {
    this.difficulty = d;
    this.reset();
  }

  setMode(m) {
    this.mode = m;
    this.reset();
  }

  setBoardSize(s) {
    this.boardSize = s;
    this.reset();
  }

  applyMove(index) {
    if (this.gameOver || this.board[index] !== EMPTY) return false;

    this.board[index] = this.current;
    this.history.push(index);
    this.totalMoves++;

    const result = checkWinner(this.board, this.boardSize);
    if (result) {
      this.gameOver = true;
      this.winner = result.winner;
      this.winLine = result.line;
      this.updateScores(result.winner);
      this.gamesPlayed++;
      storage.saveScores(this.scores);
      storage.saveGames(this.gamesPlayed);
    } else {
      this.current = this.current === PLAYER ? AI : PLAYER;
    }
    return true;
  }

  updateScores(winner) {
    if (winner === PLAYER) this.scores.X++;
    else if (winner === AI) this.scores.O++;
    else if (winner === 'draw') this.scores.draws++;
  }

  undo() {
    if (this.history.length === 0 || this.gameOver) return false;
    // For PVC, undo both AI and player moves
    const steps = (this.mode === 'pvc' && this.history.length >= 2) ? 2 : 1;
    for (let i = 0; i < steps; i++) {
      const idx = this.history.pop();
      if (idx !== undefined) this.board[idx] = EMPTY;
    }
    this.current = PLAYER;
    this.totalMoves = Math.max(0, this.totalMoves - steps);
    this.gameOver = false;
    this.winner = null;
    this.winLine = [];
    return true;
  }

  getAIMove() {
    const t0 = performance.now();
    const { move, nodes } = getBestMove([...this.board], this.boardSize, this.difficulty);
    const dt = performance.now() - t0;
    this.nodesEval = nodes;
    this.aiThinkTime = dt;
    return move;
  }

  resetScores() {
    this.scores = { X: 0, O: 0, draws: 0 };
    this.gamesPlayed = 0;
    storage.saveScores(this.scores);
    storage.saveGames(this.gamesPlayed);
  }
}
