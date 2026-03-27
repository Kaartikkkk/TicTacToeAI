/**
 * Minimax algorithm with Alpha-Beta Pruning for TicTacToe.
 */

const WIN_LINES_3 = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const WIN_LINES_4 = [
  [0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15],
  [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15],
  [0, 5, 10, 15], [3, 6, 9, 12]
];

const EMPTY = null;
const PLAYER = 'X';
const AI = 'O';

function getWinLines(boardSize) {
  return boardSize === 3 ? WIN_LINES_3 : WIN_LINES_4;
}

export function checkWinner(board, boardSize) {
  for (const line of getWinLines(boardSize)) {
    const first = board[line[0]];
    if (first && line.every(i => board[i] === first)) {
      return { winner: first, line };
    }
  }
  if (board.every(c => c !== EMPTY)) return { winner: 'draw', line: [] };
  return null;
}

export function getEmptyPlaces(board) {
  return board.reduce((a, c, i) => c === EMPTY ? [...a, i] : a, []);
}

let nodesEvaluated = 0;

function minimax(board, boardSize, depth, isMax, alpha, beta) {
  nodesEvaluated++;
  const result = checkWinner(board, boardSize);
  if (result) {
    if (result.winner === AI)     return 10 - depth;
    if (result.winner === PLAYER) return depth - 10;
    return 0;
  }

  const empty = getEmptyPlaces(board);
  if (!empty.length) return 0;

  // Depth limit for 4x4 to keep it snappy
  if (boardSize === 4 && depth >= 4) return 0;

  if (isMax) {
    let best = -Infinity;
    for (const i of empty) {
      board[i] = AI;
      best = Math.max(best, minimax(board, boardSize, depth + 1, false, alpha, beta));
      board[i] = EMPTY;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const i of empty) {
      board[i] = PLAYER;
      best = Math.min(best, minimax(board, boardSize, depth + 1, true, alpha, beta));
      board[i] = EMPTY;
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function getBestMove(board, boardSize, difficulty) {
  nodesEvaluated = 0;
  const empty = getEmptyPlaces(board);

  if (difficulty === 'easy') {
    return { move: empty[Math.floor(Math.random() * empty.length)], nodes: 0 };
  }
  if (difficulty === 'medium' && Math.random() > 0.6) {
    return { move: empty[Math.floor(Math.random() * empty.length)], nodes: 0 };
  }

  // Take center if available on 3x3
  const center = boardSize === 3 ? 4 : 5;
  if (board[center] === EMPTY && empty.length === board.length) {
    return { move: center, nodes: 0 };
  }

  let best = -Infinity;
  let move = empty[0];

  for (const i of empty) {
    board[i] = AI;
    const score = minimax(board, boardSize, 0, false, -Infinity, Infinity);
    board[i] = EMPTY;
    if (score > best) {
      best = score;
      move = i;
    }
  }

  return { move, nodes: nodesEvaluated };
}
