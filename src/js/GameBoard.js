export default class GameBoard {
  constructor() {
    this.element = document.getElementById('board');
    this.cells = [];
    this.cellCount = 16;
    this.createCells();
  }

  createCells() {
    for (let i = 0; i < this.cellCount; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      this.element.appendChild(cell);
      this.cells.push(cell);
    }
  }

  getRandomCell() {
    let index;
    do {
      index = Math.floor(Math.random() * this.cells.length);
    } while (this.lastCellIndex === index && this.cells.length > 1);

    this.lastCellIndex = index;
    return this.cells[index];
  }

  clearAll() {
    this.cells.forEach(cell => (cell.innerHTML = ''));
  }
}