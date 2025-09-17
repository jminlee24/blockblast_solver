export type Board = number[][]
export class Point {
  x: number
  y: number
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y
  }

}
export class Piece {
  private _points: Point[];

  constructor(points: Point[]) {
    this._points = points;
  }

  get points(): Point[] {
    return this._points;
  }

}

export function checkRows(board: Board) {
  const res = []
  for (let i = 0; i < board.length; i++) {
    let good = true;
    for (let val of board[i]) {
      if (val != 1) {
        good = false;
        break;
      }
    }
    if (good) {
      res.push(i);
    }
  }

  return res;
}

export function checkCols(board: Board) {
  const res = []
  for (let j = 0; j < board[0].length; j++) {
    let good = true;
    for (let i = 0; i < board.length; i++) {
      let val = board[i][j];

      if (val != 1) {
        good = false;
        break;
      }
    }
    if (good) {
      res.push(j);
    }
  }
  return res;
}

export function clearCols(board: Board, cols: number[]) {
  for (let col of cols) {
    for (let i = 0; i < board.length; i++) {
      board[i][col] = 0
    }
  }
}

export function clearRows(board: Board, rows: number[]) {
  for (let row of rows) {
    for (let j = 0; j < board[row].length; j++) {
      board[row][j] = 0
    }
  }
}

export function isValidMove(board: Board, piece: Piece, point: Point) {
  for (const coord of piece.points) {
    if (coord.x + point.x >= board.length || coord.y + point.y >= board[coord.x].length) {
      return false
    }

    try{

    if (board[coord.x + point.x][coord.y + point.y] == 1) {
      return false;
    }
    }
    catch(e){
    }
  }
  return true;
}

export function placePiece(board: Board, piece: Piece, point: Point) {
  for (const coord of piece.points) {
    board[coord.x + point.x][coord.y + point.y] = 1
  }

  let cols = checkCols(board)
  let rows = checkRows(board)

  if (cols) {
    clearCols(board, cols)
  }
  if (rows) {
    clearRows(board, rows)
  }

}

export function solve(board: Board, pieces: Piece[]): { solved: boolean, locations: { piece: Piece; point: Point }[] } {
  if (pieces.length == 0) {
    return { solved: true, locations: [] }
  }

  for (const piece of pieces) {
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {

        let b = JSON.parse(JSON.stringify(board));
        const point = new Point(i, j)

        if (isValidMove(b, piece, point)) {
          placePiece(b, piece, point)
          const res = solve(b, pieces.filter(obj => obj !== piece))
          if (res.solved) {
            res.locations.unshift({ piece, point })
            console.log("ADOAUWDOIJAWIO")
            console.log(res, b, piece, point)
            return res
          }
        }

      }
    }
  }

  return { solved: false, locations: [] }
}
