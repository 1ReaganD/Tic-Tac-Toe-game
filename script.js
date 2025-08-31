//GameBoard factory function
const gameBoard = () => {

  //Creating a gameboard
  const gameBoardArray = ["", "", "", "", "", "", "", "", ""];

  //Assigning markers to the board
  const placeMarker = (index, marker) => {
    if (gameBoardArray[index] === "") {
      gameBoardArray[index] = marker;
      return true;
    }
    console.log("The space is already filled with either X or O");
  }

  //Reset the gameboard
  const resetGameBoard = () => {
    for (let i = gameBoardArray.length - 1; i >= 0; i--) {
      gameBoardArray[i] = "";
    }
    return gameBoardArray;
  }

  return { gameBoardArray, placeMarker, resetGameBoard }
}








//Player object factory
const Player = (name, marker) => {
  return { name, marker }
}








//The actual game
const GameController = (function () {
  let board = gameBoard();
  const player1 = Player("player1", "X");
  const player2 = Player("player2", "O");
  let currentPlayer = player1;



  //Winning conformation
  const checkWin = () => {
    const ubao = board.gameBoardArray;
    const winningCondition = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
    ];
    for (const condition of winningCondition) {
      const [a, b, c] = condition;
      if (ubao[a] != "" && ubao[a] === ubao[b] && ubao[b] === ubao[c]) {
        console.log("Winner found");
        return true;
      }
    }
    return false;
  }

  //Tie confirmation
  const checkTie = () => {
    return board.gameBoardArray.every(element => element != "");
  }

  //Switching Players
  const switchPlayers = () => {
    currentPlayer = (currentPlayer === player1) ? player2 : player1;
  }

  const playMechanism = (index) => {
    if (board.placeMarker(index, currentPlayer.marker)) {
      if (checkWin()) {
        console.log(`${currentPlayer.name} wins`);
        return "win and the game is over";
      }
      if (checkTie()) {
        console.log("It's a tie");
        return "Tie and the game is over";
      }
      switchPlayers();
      console.log("Another player to play");
      return "continue";
    }
  }

  getcurrentPlayer = () => {return currentPlayer.name};
  getBoard = () => board;

  //Start game
  const startGame = () => {
    board.resetGameBoard();
    console.log(board.resetGameBoard());
    currentPlayer = player1;
    console.log("New game Started");
  };

  return { startGame, playMechanism, getcurrentPlayer, getBoard }
})();


const modal = document.querySelector(".modal");

const cells = document.querySelectorAll(`[class*="cell"]`);
cells.forEach(
  (cell, index) => cell.addEventListener("click", function () {
    const result = GameController.playMechanism(index);

    if (result) {
      cell.textContent = GameController.getBoard().gameBoardArray[index];

      if (result === "win and the game is over" || result === "Tie and the game is over") {
        // alert(result);
        modal.innerHTML = "";
        const div = document.createElement("div");
        div.classList.add("modalDynamic");
        const span = document.createElement("span");
        span.textContent = "X";
        span.classList.add("closeDynamic");
        div.appendChild(span);
        const h2 = document.createElement("h2");
        h2.classList.add("h2Dynamic");
        if(result === "win and the game is over"){
          console.log(getcurrentPlayer());
          if(getcurrentPlayer() === "player1"){
            h2.textContent = `win and the game is over ${p1.value}`;
          }else{
             h2.textContent = `win and the game is over ${p2.value}`;
          }
        }else{
          h2.textContent = result;
        }
        div.appendChild(h2);
        modal.appendChild(div);
        modal.style.display = "block";
        // When the user clicks anywhere outside of the modal, close it
        span.addEventListener("click", function (e) {
            modal.style.display = "none";
        })
      }
    }
  })
);

const button = document.querySelector("#button");

button.addEventListener("click", function () {
  cells.forEach((cell) => cell.textContent = "");
  GameController.startGame();
});

const yourNames = document.querySelector("#yourNames");

const closeModal = document.querySelector(".close");

yourNames.addEventListener("click", function () {
  modal.style.display = "block";
})
closeModal.addEventListener("click", function () {
  modal.style.display = "none";
})
// When the user clicks anywhere outside of the modal, close it
window.addEventListener("click", function (e) {
  // console.log(e.target)
  if (e.target == modal) {
    modal.style.display = "none";
  }
})

const getPlayerNames = document.querySelector("#getPlayerNames");
const p1 = document.querySelector("#p1");
const p2 = document.querySelector("#p2");
const h2Player1 = document.querySelector(".h2Player1");
const h2Player2 = document.querySelector(".h2Player2");

getPlayerNames.addEventListener("click", function () {
  h2Player1.textContent = p1.value;
  p1.textContent = "";
  h2Player2.textContent = p2.value;
  p1.textContent = "";
  modal.style.display = "none";
})