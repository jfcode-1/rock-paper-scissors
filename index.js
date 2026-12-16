/**
 *          Rules
 *          -----
 *  1. Rock beats Scissors
 *  2. Scissors beats Paper
 *  3. Paper beats Rock
 */

let humanScore = 0,
  computerScore = 0;

// alert(`welcome!
// Let's play Rock Paper Scissors Game.
// Choose between "Rock", "Paper", and "Scissors"`)

// function that randomly gets a computer choice

function getComputerChoice() {
  let choice = "";
  let random = Math.floor(Math.random() * 3 + 1);
  if (random === 1) {
    choice = "rock";
  } else if (random === 2) {
    choice = "paper";
  } else {
    choice = "scissors";
  }
  console.log(`Computer played : ${choice.toUpperCase()}`);
  return choice;
}

// function that gets a human choice
function getHumanChoice() {
  let choice = "";
  let userInput = prompt(
    "please make your move by typing your choice in this box below.\n",
  );
  if (userInput.toLowerCase() === "rock") {
    choice = "rock";
  } else if (userInput.toLowerCase() === "paper") {
    choice = "paper";
  } else if (userInput.toLowerCase() === "scissors") {
    choice = "scissors";
  } else {
    console.warn("Invalid entry");
  }
  console.log(`You played : ${choice.toUpperCase()}`);
  return choice;
}

// function that play a single round
function playRound(humanChoice, computerChoice) {
  let winner = 0;

  // determine the winner
  if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore += 1;
    winner = computerScore;
    console.log(
      `Computer Wins! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
    );
  } else if (computerChoice === "scissor" && humanChoice === "paper") {
    computerScore += 1;
    winner = computerScore;
    console.log(
      `Computer Wins! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
    );
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore += 1;
    winner = computerScore;
    console.log(
      `Computer Wins! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
    );
  } else if (computerChoice === humanChoice) {
    winner = computerScore;
    console.log(`It's a tie! Play again!`);
  } else {
    humanScore += 1;
    winner = humanScore;
    console.log(
      `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
    );
  }
  console.log(`Human Score : ${humanScore}\nComputer score: ${computerScore}`);
  return winner;
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection)
