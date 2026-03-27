/**
 * Canvas-based Minimax Tree Visualizer for TicTacToe AI.
 */

import { checkWinner, getEmptyPlaces } from './minimax.js';

const AI = 'O';
const PLAYER = 'X';
const EMPTY = null;

export function drawMiniTree(canvas, board, boardSize, gameOver) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Build a tiny partial tree from current board state
  const empty = getEmptyPlaces(board);
  if (!empty.length || gameOver) return;

  const limit = Math.min(empty.length, 4);
  const nodeR = 14;
  const rootX = W / 2;
  const rootY = 24;
  const spread = W / (limit + 1);

  // Draw root node
  drawTreeNode(ctx, rootX, rootY, nodeR, 'var(--o)', 'AI');

  for (let i = 0; i < limit; i++) {
    const idx = empty[i];
    board[idx] = AI;
    const result = checkWinner(board, boardSize);
    let score = 0;
    if (result) {
      score = result.winner === AI ? 1 : result.winner === PLAYER ? -1 : 0;
    }
    board[idx] = EMPTY;

    const cx = spread * (i + 1);
    const cy = H - 28;

    // Draw line from root to child
    ctx.beginPath();
    ctx.moveTo(rootX, rootY + nodeR);
    ctx.lineTo(cx, cy - nodeR);
    ctx.strokeStyle = '#2a4068';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const color = score > 0 ? '#06d6a0' : score < 0 ? '#ff6b6b' : '#567090';
    drawTreeNode(ctx, cx, cy, nodeR, color, 'c' + idx);

    // Score label below node
    ctx.fillStyle = color;
    ctx.font = '9px DM Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(score > 0 ? '+10' : score < 0 ? '-10' : '0', cx, cy + nodeR + 10);

    // Move index label above node
    const row = Math.floor(idx / boardSize) + 1;
    const col = (idx % boardSize) + 1;
    ctx.fillStyle = '#567090';
    ctx.font = '8px DM Mono, monospace';
    ctx.fillText(`→${col},${row}`, cx, cy - nodeR - 4);
  }

  // Count remaining branches if truncated
  if (empty.length > limit) {
    ctx.fillStyle = '#2a4068';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`+${empty.length - limit} more branches...`, W / 2, H - 4);
  }
}

function drawTreeNode(ctx, x, y, r, color, label) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color + '22'; // Subtle transparent background
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = 'bold 8px DM Mono, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
}

export function clearTreeCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#2a4068';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Tree preview after AI move', canvas.width / 2, canvas.height / 2);
}
