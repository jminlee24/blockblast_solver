import { type Board } from "./solver.js";
import { Point, Piece } from "./solver.js";
import * as solver from "./solver.js";
import { Grid } from "./display.js";

let board: Board = [];
for (let i = 0; i < 8; i++) {
  const row = new Array(0);
  for (let j = 0; j < 8; j++) {
    row[j] = 0;
  }
  board.push(row);
}

let emptyBoard: Board = []
for (let i = 0; i < 8; i++) {
  const row = new Array(0);
  for (let j = 0; j < 8; j++) {
    row[j] = 0;
  }
  emptyBoard.push(row);
}

let potentialPieces: Piece[] = [];

potentialPieces.push(
  new Piece([
    new Point(0, 0),
    new Point(0, 1),
    new Point(0, 2),
    new Point(0, 3)]
  ),
  new Piece([
    new Point(1, 0),
    new Point(0, 1),
    new Point(1, 1),
    new Point(1, 2)
  ]),
  new Piece([
    new Point(0, 0),
    new Point(0, 1),
    new Point(0, 2),
    new Point(1, 0),
    new Point(1, 1),
    new Point(1, 2),
    new Point(2, 0),
    new Point(2, 1),
    new Point(2, 2),
  ])
);

const solvedButton = document.getElementById("solveButton")

let grid: Grid;
let gameBoard: Board;
let gamePieces: Piece[];

let pieceBoard1: Board;
let pieceBoard2: Board;
let pieceBoard3: Board;

gameBoard = JSON.parse(JSON.stringify(board));
pieceBoard1 = JSON.parse(JSON.stringify(board));
pieceBoard2 = JSON.parse(JSON.stringify(board));
pieceBoard3 = JSON.parse(JSON.stringify(board));

gamePieces = [...potentialPieces];

grid = new Grid('gameCanvas', gameBoard);

const pieceGrid1 = new Grid("pieceCanvas1", pieceBoard1)
const pieceGrid2 = new Grid("pieceCanvas2", pieceBoard2)
const pieceGrid3 = new Grid("pieceCanvas3", pieceBoard3)

function getPointsFromBoard(board: Board) {
  let res = []
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] == 1) {
        res.push(new Point(i, j))
      }
    }
  }
  return res
}

window.addEventListener('resize', () => {
  if (grid) {
    grid.resize();
  }
});

solvedButton?.addEventListener('click', () => {
  const potentialPieces: Piece[] = []

  const piece1 = new Piece(getPointsFromBoard(pieceGrid1.getBoard()))
  if (piece1) {
    potentialPieces.push(piece1)
  }
  const piece2 = new Piece(getPointsFromBoard(pieceGrid2.getBoard()));
  if (piece2) {
    potentialPieces.push(piece2)
  }
  const piece3 = new Piece(getPointsFromBoard(pieceGrid3.getBoard()))
  if (piece3) {
    potentialPieces.push(piece3)
  }

  console.log(potentialPieces, grid.getBoard())

  const res = solver.solve(grid.getBoard(), potentialPieces);

  pieceBoard1 = JSON.parse(JSON.stringify(emptyBoard));
  pieceBoard2 = JSON.parse(JSON.stringify(emptyBoard));
  pieceBoard3 = JSON.parse(JSON.stringify(emptyBoard));

  solver.placePiece(pieceBoard1, res.locations[0].piece, res.locations[0].point)
  solver.placePiece(pieceBoard2, res.locations[1].piece, res.locations[1].point)
  solver.placePiece(pieceBoard3, res.locations[2].piece, res.locations[2].point)

  pieceGrid1.updateBoard(pieceBoard1)
  pieceGrid2.updateBoard(pieceBoard2)
  pieceGrid3.updateBoard(pieceBoard3)

  let gridBoard = JSON.parse(JSON.stringify(grid.getBoard()))

  solver.placePiece(gridBoard, res.locations[0].piece, res.locations[0].point)
  grid.updateBoard(gridBoard)

  gridBoard = JSON.parse(JSON.stringify(grid.getBoard()))

  const isv2 = solver.isValidMove(gridBoard, res.locations[1].piece, res.locations[1].point)
  console.log(isv2)
  solver.placePiece(gridBoard, res.locations[1].piece, res.locations[1].point)
  grid.updateBoard(gridBoard)

  console.log(res)

})



