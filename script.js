const cells = document.getElementsByClassName("cells");
let player = "O";
let isGameActive = true;
let clicks = 0;

function playerClick(idx) {
    if (!isGameActive) {
        alert("Game is over. Please restart the game.");
        return;
    }

    if (cells[idx].innerHTML == "") {
        cells[idx].innerHTML = player;
        clicks++;

    } else {
        alert("Cell is already filled. Please choose another cell.");
        return;
    }

    checkWinner();

    if (!isGameActive) return;

    if (clicks == 9) {
        document.getElementById("result").innerHTML = "Game Tie!";
        isGameActive = false;
        return;
    }

    if (player == "O") player = "X";
    else player = "O";

    if (isGameActive) {
        document.getElementById("result").innerHTML = "Player " + player + "'s turn";
    }
}

function checkWinner() {
    if (player == cells[0].innerHTML && player == cells[1].innerHTML && player == cells[2].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[3].innerHTML && player == cells[4].innerHTML && player == cells[5].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[6].innerHTML && player == cells[7].innerHTML && player == cells[8].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[0].innerHTML && player == cells[3].innerHTML && player == cells[6].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[1].innerHTML && player == cells[4].innerHTML && player == cells[7].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[2].innerHTML && player == cells[5].innerHTML && player == cells[8].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[0].innerHTML && player == cells[4].innerHTML && player == cells[8].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;

    } else if (player == cells[2].innerHTML && player == cells[4].innerHTML && player == cells[6].innerHTML) {
        document.getElementById("result").innerHTML = "Player " + player + " won the game!";
        isGameActive = false;
    }
}

function restart() {
    window.location = "index.html";
}