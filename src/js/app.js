
class GameBoard {
  constructor() {
    this.element = document.getElementById('board');
    this.cells = [];
    this.createCells();
  }

  createCells() {
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      this.element.appendChild(cell);
      this.cells.push(cell);
    }
  }

  getRandomCell() {
    return this.cells[Math.floor(Math.random() * this.cells.length)];
  }

  clearAll() {
    this.cells.forEach(cell => cell.innerHTML = '');
  }
}

class Goblin {
  constructor(board) {
    this.board = board;
    this.activeCell = null;
  }

  appear() {
    this.board.clearAll();
    this.activeCell = this.board.getRandomCell();
    const goblinDiv = document.createElement('div');
    goblinDiv.classList.add('goblin');
    this.activeCell.appendChild(goblinDiv);
  }

  disappear() {
    if (this.activeCell) {
      this.activeCell.innerHTML = '';
      this.activeCell = null;
    }
  }
}

class Game {
  constructor() {
    this.board = new GameBoard();
    this.goblin = new Goblin(this.board);

    this.scoreElement = document.getElementById('score');
    this.missesElement = document.getElementById('misses');
    this.gameOverElement = document.getElementById('game-over');

    this.score = 0;
    this.misses = 0;
    this.intervalId = null;

    this.board.element.addEventListener('click', (event) => {
      if (event.target.closest('.goblin')) {
        this.score += 1;
        this.scoreElement.textContent = this.score;
        this.goblin.disappear();
      }
    });
  }

  start() {
    this.score = 0;
    this.misses = 0;
    this.scoreElement.textContent = '0';
    this.missesElement.textContent = '0';
    this.gameOverElement.classList.add('hidden');

    this.intervalId = setInterval(() => {
      this.goblin.appear();

      setTimeout(() => {
        if (this.goblin.activeCell) { 
          this.misses += 1;
          this.missesElement.textContent = this.misses;
          this.goblin.disappear();

          if (this.misses >= 5) {
            this.end();
          }
        }
      }, 1000);
    }, 1200);
  }

  end() {
    clearInterval(this.intervalId);
    this.goblin.disappear();
    this.gameOverElement.classList.remove('hidden');
  }
}

const game = new Game();
game.start();