const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("player");
const compDisplay = document.getElementById("comp");
const resultDisplay = document.getElementById("res");
function play(playerChoice) {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    let res = "";
    if (playerChoice === compChoice) {
        res = "It's a Tie!";
    } else {
        switch (playerChoice) {
            case "rock":
                res = (compChoice === "scissors") ? "You Win 🎉" : "You Lose 😞";
                break;
            case "scissors":
                res = (compChoice === "paper") ? "You Win 🎉" : "You Lose 😞";
                break;
            case "paper":
                res = (compChoice === "rock") ? "You Win 🎉" : "You Lose 😞";
                break;
        }
    }
    playerDisplay.textContent = `Player: ${playerChoice}`;
    compDisplay.textContent = `Computer: ${compChoice}`;
    resultDisplay.textContent = res;
}

