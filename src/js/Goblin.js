import goblinImage from '../images/goblin.png';

export default class Goblin {
  constructor(board) {
    this.board = board;
    this.activeCell = null;
  }

  appear() {
    this.board.clearAll();
    this.activeCell = this.board.getRandomCell();

    const img = document.createElement('img');
    img.src = goblinImage;       
    img.alt = 'Гоблин';
    img.classList.add('goblin-img');
    img.draggable = false;
    img.loading = 'eager';
    this.activeCell.appendChild(img);
  }

  disappear() {
    if (this.activeCell) {
      this.activeCell.innerHTML = '';
      this.activeCell = null;
    }
  }
}