import { type Board, type Piece } from "./solver.js";

export class Grid {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private cellSize: number;
  private board: Board;
  public cellColor: string;

  constructor(canvasId: string, board: Board) {
    this.cellColor = '#4CAF50'
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!this.canvas) {
      throw new Error(`Canvas with id '${canvasId}' not found`);
    }

    this.ctx = this.canvas.getContext('2d')!;
    this.board = board;

    // Calculate cell size based on canvas dimensions
    this.cellSize = Math.min(this.canvas.width, this.canvas.height) / Math.max(board.length, board[0].length);

    this.setupEventListeners();
    this.render();
  }

  private setupEventListeners(): void {
    this.canvas.addEventListener('click', (e) => this.handleClick(e));
  }

  private handleClick(e: MouseEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x > this.board.length * this.cellSize) {
      return;
    }

    const gridX = Math.floor(x / this.cellSize);
    const gridY = Math.floor(y / this.cellSize);

    if (gridX >= 0 && gridX < this.board.length && gridY >= 0 && gridY < this.board[0].length) {
      // Toggle the cell state
      this.board[gridX][gridY] = this.board[gridX][gridY] === 1 ? 0 : 1;
      this.render();
    }
  }

  public updateBoard(newBoard: Board): void {
    this.board = newBoard;
    this.render();
  }


  public getBoard(): Board {
    return this.board;
  }

  private render(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawGrid();

    this.drawBoard();

  }

  private drawGrid(): void {
    this.ctx.strokeStyle = '#ccc';
    this.ctx.lineWidth = 1;

    // Vertical lines
    for (let i = 0; i <= this.board.length; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i * this.cellSize, 0);
      this.ctx.lineTo(i * this.cellSize, this.board[0].length * this.cellSize);
      this.ctx.stroke();
    }

    // Horizontal lines
    for (let j = 0; j <= this.board[0].length; j++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, j * this.cellSize);
      this.ctx.lineTo(this.board.length * this.cellSize, j * this.cellSize);
      this.ctx.stroke();
    }
  }

  private drawBoard(): void {
    for (let i = 0; i < this.board.length; i++) {
      for (let j = 0; j < this.board[i].length; j++) {
        if (this.board[i][j] === 1) {
          this.ctx.fillStyle = this.cellColor;
          this.ctx.fillRect(
            i * this.cellSize + 1,
            j * this.cellSize + 1,
            this.cellSize - 2,
            this.cellSize - 2
          );
        }
      }
    }
  }

  public resize(): void {
    // Recalculate cell size when canvas is resized
    this.cellSize = Math.min(this.canvas.width, this.canvas.height) / Math.max(this.board.length, this.board[0].length);
    this.render();
  }
}


