# TicTacToe AI — Minimax + Alpha-Beta Pruning

> An unbeatable AI Tic-Tac-Toe game implementing Minimax with Alpha-Beta Pruning, 3 difficulty levels, move undo, AI vs AI mode, and a live minimax tree visualizer.

## 🔗 Live Demo
Deploy on GitHub Pages — zero dependencies, pure HTML/CSS/JS.

## 📁 Project Structure

```
tictactoe-ai/
├── index.html                  # Complete single-file app
├── README.md
└── src/
    ├── ai/
    │   ├── minimax.js          # Minimax + α-β pruning algorithm
    │   └── treeVisualizer.js   # Partial tree builder for visualization
    ├── game/
    │   └── gameState.js        # Pure state management (immutable)
    └── utils/
        └── storage.js          # LocalStorage score persistence
```

## ⚙️ Algorithm

### Minimax
Recursively evaluates all game states. Terminal states scored:
- AI (O) wins → `+10 - depth` (prefers faster wins)
- Player (X) wins → `depth - 10`
- Draw → `0`

### Alpha-Beta Pruning
- `α` = best score maximiser (AI) can guarantee
- `β` = best score minimiser (Player) can guarantee
- When `β ≤ α` → prune branch (cannot affect outcome)

| Metric | Plain Minimax | With α-β Pruning |
|--------|--------------|-----------------|
| Nodes evaluated (3×3) | ~255,168 | ~5,000 |
| Time complexity | O(b^d) | O(b^(d/2)) |
| Reduction | — | **~98%** |

## 🎮 Features

| Feature | Description |
|---------|-------------|
| 3 Difficulty Levels | Easy (random), Medium (60% optimal), Hard (full minimax) |
| 3 Game Modes | PvP, Player vs AI, AI vs AI |
| 2 Board Sizes | 3×3 (classic) and 4×4 (forces pruning) |
| Move Undo | Undoes both player and AI moves in PvC |
| Live Stats | Nodes evaluated, AI think time, move count, games played |
| Move Log | Full history of every move with positions |
| Tree Visualizer | Canvas-drawn partial minimax tree after each AI move |
| Score Persistence | LocalStorage — scores survive page refresh |
| Confetti | Win celebration animation |

## 🚀 Getting Started

```bash
# Any static server works
npx serve .
# or
python -m http.server 8080
```

## 💡 Resume Bullet Point

> "Built an unbeatable Tic-Tac-Toe AI using Minimax with Alpha-Beta Pruning (3×3 and 4×4 boards); reduced tree node evaluations from ~255K to ~5K (~98%); features 3 difficulty levels, AI-vs-AI demo mode, live minimax tree visualization, and move undo."

## 🛠 Tech Stack

- Vanilla JavaScript (ES Modules)
- HTML5 Canvas API (tree visualizer)
- CSS Custom Properties + Google Fonts (Clash Display + DM Mono + Cabinet Grotesk)
- localStorage for persistence
- No frameworks, no build tools

## 👤 Author

**Kartik** — B.Tech CSE (Data Science), Bennett University (2024–2028)  
GitHub: [github.com/Kaartikkkk](https://github.com/Kaartikkkk)
