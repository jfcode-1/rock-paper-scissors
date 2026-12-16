/**
 *          Rules
 *          -----
 *  1. Rock beats Scissors
 *  2. Scissors beats Paper
 *  3. Paper beats Rock
 */

// function that randomly gets a computer choice
// "rock", "paper", or "scissors"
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

getComputerChoice();

// function that gets a human choice
function getHumanChoice() {
  let choice;
  let userInput = Number(
    prompt(
      "please choose your move by entering a number:\n--> 1 for ROCK\n-->  2 for PAPER\n-->  3 for SCISSORS",
    ),
  );
  if (userInput === 1) {
    choice = "rock";
  } else if (userInput === 2) {
    choice = "paper";
  } else if (userInput === 3) {
    choice = "scissors";
  }
}

// getHumanChoice();
