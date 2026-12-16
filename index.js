let humanScore = 0,
  computerScore = 0;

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

function playRound(humanChoice, computerChoice) {
  let winner = 0;

  // determine the winner
  if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore += 1;
    winner = computerScore;
    console.log(
      `Computer Wins! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
    );
  } else if (computerChoice === "scissors" && humanChoice === "paper") {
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

function playGame() {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);
  console.log("*****************************+*****************************");
}

function getWinner(humanScore, computerScore) {
  for (i = 1; i <= +5; i++) {
    playGame();
  }
  humanScore++;
  computerScore++;
}

function setWinner() {
  let winner = "";
  getWinner();

  if (humanScore > computerScore) {
    winner = "Human";
    winningScore = humanScore;
  } else if (computerScore > humanScore) {
    winner = "Computer";
    winningScore = computerScore;
  } else {
    winner = "Tie";
    winningScore = humanScore;
  }

  if (winner === "Tie") console.log(`Game over. It's a tie.`);
  else if (winner === "Computer")
    console.log(
      `Game Over. The ${winner} wins, taking ${winningScore} rounds.`,
    );
  else console.log(`Game over. You win by ${winningScore} rounds.`);
}

alert(`Let's play Rock-Paper-Scissors game!`)
setWinner();
