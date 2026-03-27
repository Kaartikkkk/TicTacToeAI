/**
 * LocalStorage score persistence for TicTacToe AI
 */

export function loadScores() {
  try {
    const scores = localStorage.getItem('ttt_scores');
    return scores ? JSON.parse(scores) : { X: 0, O: 0, draws: 0 };
  } catch (e) {
    console.warn('Failed to load scores from localStorage', e);
    return { X: 0, O: 0, draws: 0 };
  }
}

export function saveScores(scores) {
  try {
    localStorage.setItem('ttt_scores', JSON.stringify(scores));
  } catch (e) {
    console.warn('Failed to save scores to localStorage', e);
  }
}

export function loadGames() {
  try {
    const games = localStorage.getItem('ttt_games');
    return games ? parseInt(games, 10) : 0;
  } catch (e) {
    console.warn('Failed to load game count from localStorage', e);
    return 0;
  }
}

export function saveGames(gamesPlayed) {
  try {
    localStorage.setItem('ttt_games', String(gamesPlayed));
  } catch (e) {
    console.warn('Failed to save game count to localStorage', e);
  }
}
