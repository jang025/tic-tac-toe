/*-------------------------------- Constants --------------------------------*/
const WINNING_COMBOS = [
  [0, 1, 2], // rows
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // columns
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonals
  [2, 4, 6],
];

/*---------------------------- Variables (state) ----------------------------*/
let turn = "X";
let gameOver = false;

/*------------------------ Cached Element References ------------------------*/

const squares = document.querySelectorAll("div");
const messageEl = document.getElementById("message");
/*-------------------------------- Functions --------------------------------*/
const switchTurn = () => {
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
};

function checkWin() {
  // Check rows
  for (let row = 0; row < 3; row++) {
    let i = row * 3;
    if (
      squares[i].textContent === turn &&
      squares[i + 1].textContent === turn &&
      squares[i + 2].textContent === turn
    ) {
      return true;
    }
  }

  // Check columns
  for (let col = 0; col < 3; col++) {
    if (
      squares[col].textContent === turn &&
      squares[col + 3].textContent === turn &&
      squares[col + 6].textContent === turn
    ) {
      return true;
    }
  }

  // Check diagonals
  if (
    squares[0].textContent === turn &&
    squares[4].textContent === turn &&
    squares[8].textContent === turn
  ) {
    return true;
  }

  if (
    squares[2].textContent === turn &&
    squares[4].textContent === turn &&
    squares[6].textContent === turn
  ) {
    return true;
  }

  return false;
}

function handleClick(i) {
  if (gameOver) return;

  const square = squares[i];
  if (square.textContent !== "") return;

  square.textContent = turn;

  if (checkWin()) {
    messageEl.textContent = `${turn} wins! 🎉`;
    gameOver = true;
    return;
  }

  switchTurn();
  messageEl.textContent = `It's ${turn}'s turn`;
}

/*----------------------------- Event Listeners -----------------------------*/
for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", () => handleClick(i));
}

//? Pseudocode
/*
1) Define the required variables used to track the state of the game.

2) Store cached element references.

3) Upon loading, the game state should be initialized, and a function should be called to render this game state.

4) The state of the game should be rendered to the user.

5) Define the required constants.

6) Handle a player clicking a square with a `handleClick` function.

7) Create Reset functionality. 
*/
