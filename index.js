const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#statusText");
const restartBtn = document.querySelector("#restartBtn");
const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

initializeGame();

function initializeGame(){
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = `${currentPlayer}'s turn`;
    running = true;
    
}
function cellClicked(){
    const cellIndex = this.getAttribute("cellIndex");

    if(options[cellIndex] != "" || !running){
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();

    if (running) {
        setTimeout(botMove, 500);
    }
}
function updateCell(cell, index){
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}
function changePlayer(){
    currentPlayer = (currentPlayer == "X") ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s turn`;
}
function checkWinner(){
    let roundWon = false;

    for(let i = 0; i < winConditions.length; i++){
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];

        if(cellA == "" || cellB == "" || cellC == ""){
            continue;
        }
        if(cellA == cellB && cellB == cellC){
            roundWon = true;
            break;
        }
    }

    if(roundWon){
        statusText.textContent = `${currentPlayer} wins!`;
        running = false;
    }
    else if(!options.includes("")){
        statusText.textContent = `Draw!`;
        running = false;
    }
    else{
        changePlayer();
    }
}
function restartGame(){
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `${currentPlayer}'s turn`;
    cells.forEach(cell => cell.textContent = "");
    running = true;
}
function botMove() {
    if (!running) return;

    // Try to win
    let move = findBestMove("O");
    if (move === null) {
        // Try to block player
        move = findBestMove("X");
    }
    if (move === null) {
        // Else pick random
        const emptyIndices = options
            .map((val, idx) => val === "" ? idx : null)
            .filter(val => val !== null);
        move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    }

    const botCell = document.querySelector(`.cell[cellIndex='${move}']`);
    currentPlayer = "O";
    updateCell(botCell, move);
    checkWinner();

    if (running) {
        currentPlayer = "X";
        statusText.textContent = `${currentPlayer}'s turn`;
    }
}

function findBestMove(symbol) {
    for (let i = 0; i < winConditions.length; i++) {
        const [a, b, c] = winConditions[i];
        const line = [options[a], options[b], options[c]];

        // 2 symbols and 1 empty
        if (line.filter(val => val === symbol).length === 2 &&
            line.includes("")) {
            const emptyIndex = [a, b, c][line.indexOf("")];
            return emptyIndex;
        }
    }
    return null;
}
