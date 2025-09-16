/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/
let turn = "X";
/*------------------------ Cached Element References ------------------------*/

const squares = document.querySelectorAll("div");

/*-------------------------------- Functions --------------------------------*/
const switchTurn = () => {
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
};

function checkWin() {
  const arr = [squares[0], squares[1], squares[2]];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].textContent !== "X") {
      return false;
    }
  }
  return true;
  // console.log(win);
}
// console.log("win", checkWin());
/*----------------------------- Event Listeners -----------------------------*/
const handleClick = (i) => {
  const isAlreadyClicked = squares[i].textContent !== "";
  if (isAlreadyClicked) {
    return;
  }

  squares[i].textContent = turn;
  switchTurn();
  if (checkWin()) {
    document.getElementById("message").textContent = "";
  }
  document.getElementById("message").textContent = "You win";
};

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
