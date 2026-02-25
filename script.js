const words = [
  "hello", "never", "bullet", "spring", "summer",
  "fall", "winter", "game", "book store",
  "call of duty", "mother", "fortnite",
  "playstation", "xbox", "laptop",
  "paper tissue", "parking"
];

const display = document.querySelector(".clue");
const playerStatus = document.querySelector(".status p");
const image = document.querySelector(".display img");
const lettersContainer = document.querySelector(".letters");
const resetBtn = document.querySelector(".reset-btn");

let chances = 0;
let usedLetters = new Set();
let randomWord = "";
let blankWord = [];
let gameOver = false;

const MAX_CHANCES = 6;

const getRandomWord = () =>
  words[Math.floor(Math.random() * words.length)];

function initBlanks(word) {
  blankWord = word.split("").map(char =>
    char === " " ? " " : "_"
  );
  display.innerText = blankWord.join(" ");
}

function handleInput(input) {
  input = input.toLowerCase();

  if (
    gameOver ||
    usedLetters.has(input) ||
    chances >= MAX_CHANCES ||
    !/^[a-z]$/.test(input)
  ) return;

  usedLetters.add(input);

  const btn = document.getElementById(input.toUpperCase());
  if (btn) btn.classList.add("clicked");

  let correct = false;

  randomWord.split("").forEach((char, index) => {
    if (char.toLowerCase() === input) {
      blankWord[index] = char;
      correct = true;
    }
  });

  if (!correct) {
    chances++;
    image.src = `./images/hangman${chances}.png`;
  }

  display.innerText = blankWord.join(" ");
  checkWinLoss();
}

function checkWinLoss() {
  if (!blankWord.includes("_")) {
    playerStatus.innerText = "YOU WIN 🎉";
    image.src="./images/winner.png"
    gameOver = true;
  } 
  else if (chances === MAX_CHANCES) {
    playerStatus.innerText = `💀 GAME OVER! Word was: ${randomWord}`;
    gameOver = true;
  }
}

function resetGame() {
  chances = 0;
  usedLetters.clear();
  gameOver = false;
  randomWord = getRandomWord();
  initBlanks(randomWord);

  playerStatus.innerText = "Choose any letter";
  image.src = "./images/hangman0.png";

  document
    .querySelectorAll(".letters div")
    .forEach(el => el.classList.remove("clicked"));
}

lettersContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "DIV")
    handleInput(e.target.innerText);
});

window.addEventListener("keydown", (e) => {
  if (/^[a-zA-Z]$/.test(e.key))
    handleInput(e.key);
});

resetBtn.addEventListener("click", resetGame);

resetGame();