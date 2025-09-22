function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let targetNum;
let wrongGuesses;
let attempts;
let maxGuesses = 7;
let wins = 0;
let losses = 0;

const button = document.querySelector("#Guess");
const playAgainBtn = document.querySelector("#PlayAgain");
const previousGuesses = document.querySelector("#previousGuesses");
const message = document.querySelector("#message");
const winsDisplay = document.querySelector("#wins");
const lossesDisplay = document.querySelector("#losses");

function startGame() {
  targetNum = generateRandomNumber(1, 99);
  wrongGuesses = [];
  attempts = 0;
  previousGuesses.textContent = "";
  message.textContent = "";
  button.style.display = "inline-block";
  playAgainBtn.style.display = "none";
  document.querySelector("#guessInput").value = "";
}
startGame();

button.addEventListener("click", function () {
  let guessInput = document.querySelector("#guessInput");
  let guess = Number(guessInput.value);

  if (!guess) return;

  if (guess > 99) {
    message.textContent = "Error: Number too big (max 99)";
    message.className = "";
    return;
  }
  if (guess < 1) {
    message.textContent = "Error: Number too small (min 1)";
    message.className = "";
    return;
  }

  attempts++;

  if (guess === targetNum) {
    message.textContent = ` You got it! The number was ${targetNum}. Attempts: ${attempts}`;
    message.className = "win";
    wins++;
    winsDisplay.textContent = wins;
    endGame();
  } else {
    wrongGuesses.push(guess);
    let hint = guess > targetNum ? "Too high!" : "Too low!";
    previousGuesses.textContent =
      "Previous guesses: " + wrongGuesses.join(", ");
    message.textContent = hint;
    message.className = "";
  }

  if (wrongGuesses.length >= maxGuesses) {
    message.textContent = ` You Lost! The number was ${targetNum}`;
    message.className = "lose";
    losses++;
    lossesDisplay.textContent = losses;
    endGame();
  }

  guessInput.value = "";
  guessInput.focus();
});

function endGame() {
  button.style.display = "none";
  playAgainBtn.style.display = "inline-block";
}

playAgainBtn.addEventListener("click", startGame);
