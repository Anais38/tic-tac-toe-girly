const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".status");
const resetBtn = document.getElementById("reset");
const difficultySelect = document.getElementById("difficulty");

let currentPlayer = "X"; // Toi
let board = ["", "", "", "", "", "", "", "", ""];
let running = true;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function startGame(){
  cells.forEach(cell => cell.addEventListener("click", cellClicked));
  resetBtn.addEventListener("click", resetGame);
  statusText.textContent = `Ton tour, joue avec ${currentPlayer}`;
}

function cellClicked(){
  const index = this.getAttribute("data-index");

  if(board[index] !== "" || !running || currentPlayer !== "X"){
    return;
  }

  updateCell(this, index, "X");
  checkWinner();

  if(running){
    setTimeout(computerMove, 500);
  }
}

function updateCell(cell, index, player){
  board[index] = player;
  cell.textContent = player;
  cell.style.color = player === "X" ? "#e75480" : "#d63384";
}

function changePlayer(){
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner(){
  let roundWon = false;

  for(let condition of winConditions){
    const [a, b, c] = condition;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      roundWon = true;
      break;
    }
  }

  if(roundWon){
    statusText.textContent = currentPlayer === "X" 
      ? "🎉 Bravo tu as gagné ! 🎉" 
      : "💻 L'ordi a gagné... 😢";
    running = false;
  } 
  else if(!board.includes("")){
    statusText.textContent = "😮 Match nul !";
    running = false;
  } 
  else {
    changePlayer();
    if(currentPlayer === "X"){
      statusText.textContent = "Ton tour !";
    }
  }
}

function computerMove(){
  let difficulty = difficultySelect.value;
  let move;

  if(difficulty === "easy"){
    move = randomMove();
  } else {
    move = bestMove();
  }

  if(move != null){
    const cell = cells[move];
    updateCell(cell, move, "O");
    checkWinner();
  }
}

function randomMove(){
  let emptyIndices = board
    .map((val, i) => val === "" ? i : null)
    .filter(val => val !== null);
  if(emptyIndices.length === 0) return null;
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

// Minimax pour niveau difficile
function bestMove(){
  let bestScore = -Infinity;
  let move;

  for(let i=0; i<board.length; i++){
    if(board[i] === ""){
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";
      if(score > bestScore){
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(board, depth, isMaximizing){
  let winner = evaluate();
  if(winner !== null){
    return winner === "O" ? 10 - depth : (winner === "X" ? depth - 10 : 0);
  }

  if(isMaximizing){
    let bestScore = -Infinity;
    for(let i=0; i<board.length; i++){
      if(board[i] === ""){
        board[i] = "O";
        let score = minimax(board, depth+1, false);
        board[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for(let i=0; i<board.length; i++){
      if(board[i] === ""){
        board[i] = "X";
        let score = minimax(board, depth+1, true);
        board[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function evaluate(){
  for(let condition of winConditions){
    const [a, b, c] = condition;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      return board[a]; // retourne "X" ou "O"
    }
  }
  if(!board.includes("")) return "draw";
  return null;
}

function resetGame(){
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = `Ton tour, joue avec ${currentPlayer}`;
  cells.forEach(cell => cell.textContent = "");
}

startGame();
