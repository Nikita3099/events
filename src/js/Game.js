import Goblin from './Goblin.js';
import GameBoard from './GameBoard.js';

export default class Game {
  constructor() {
    this.board = new GameBoard();
    this.goblin = new Goblin(this.board);

    this.scoreEl = document.getElementById('score');
    this.missesEl = document.getElementById('misses');
    this.gameOverEl = document.getElementById('game-over');

    this.score = 0;
    this.misses = 0;
    this.maxMisses = 5;
    this.intervalId = null;
    this.timeoutId = null;

    this.board.element.addEventListener('click', (e) => {
      if (e.target.closest('.goblin-img')) {
        this.score += 1;
        this.scoreEl.textContent = this.score;
        this.goblin.disappear();
        if (this.timeoutId) clearTimeout(this.timeoutId);
      }
    });
  }

  start() {
    this.score = 0;
    this.misses = 0;
    this.scoreEl.textContent = '0';
    this.missesEl.textContent = '0';
    this.gameOverEl.classList.add('hidden');
    this.gameOverEl.style.display = 'none';

    this.intervalId = setInterval(() => {
      this.goblin.appear();

      this.timeoutId = setTimeout(() => {
        if (this.goblin.activeCell) {
          this.misses += 1;
          this.missesEl.textContent = this.misses;
          this.goblin.disappear();

          if (this.misses >= this.maxMisses) {
            this.end();
          }
        }
      }, 1000);
    }, 1200);
  }

  end() {
    clearInterval(this.intervalId);
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.goblin.disappear();
    this.gameOverEl.style.display = 'block';
  }
}