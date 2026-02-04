const buttons = document.querySelectorAll("button");
const resultEl = document.querySelector("#result");
const yourScore = document.querySelector("#user-score");
const compScore = document.querySelector("#computer-score");
let bot = 0;
let person = 0;
function computerGame() {
  const options = ["scissors", "rock", "paper"];
  const randomChoose = Math.floor(Math.random() * 3);
  return options[randomChoose];
}
function playRound(user, computer) {
  if (user === computer) {
    return "Tie";
  }
  if (
    (user === "scissors" && computer === "paper") ||
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock")
  ) {
    person++;
    return "You win!";
  }
  bot++;
  return "you lose!";
}
for (let i = 0; i < buttons.length; i++) {
  let button = buttons[i];
  button.addEventListener("click", function () {
    const result = playRound(button.id, computerGame());
    resultEl.textContent = result;
    yourScore.textContent = person;
    compScore.textContent = bot;
  });
}
