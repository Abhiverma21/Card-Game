let level = document.getElementById("level");
let cardContainer = document.getElementById("cardContainer");
let scoreDisplay = document.getElementById("score");
let highscoreDisplay = document.getElementById("highscore");
let reset = document.getElementById("reset");
let timer = document.getElementById("timer");

let card1 = null;
let card2 = null;
let lockthird = false;
let score = 0;
let bestTime = 0;
let timeLeft;
let timerId;
let waitingForReset = false;
let totalpairs = 0;

//generate how many card
level.addEventListener("change", () => {
  let levelValue = level.value;
  generateCards(levelValue);
});
function generateCards(levelValue) {
  let storedData =
    JSON.parse(localStorage.getItem("memoryGameHighScores")) || {};

  if (storedData[levelValue]) {
    bestTime = storedData[levelValue];
    highscoreDisplay.textContent = `Best Time: ${bestTime}s`;
  } else {
    bestTime = 0;
    highscoreDisplay.textContent = `Best Time: --`;
  }
  let totalcards;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  if (levelValue == "Low") totalcards = 8;
  if (levelValue == "Med") totalcards = 16;
  if (levelValue == "High") totalcards = 32;
  gettimer();

  let pairs = totalcards / 2;
  totalpairs = pairs;

  let number = [];
  //number generate kr rhe h
  for (let i = 0; i < pairs; i++) {
    let num = Math.floor(Math.random() * 10);
    number.push(num);
  }
  let finalnumbers = [...number, ...number];

  for (let i = 0; i < finalnumbers.length; i++) {
    let idx = Math.floor(Math.random() * finalnumbers.length);
    let temp = finalnumbers[i];
    finalnumbers[i] = finalnumbers[idx];
    finalnumbers[idx] = temp;
  }
  displayCards(finalnumbers);
}

//display cards

function displayCards(finalnumbers) {
  cardContainer.innerHTML = "";
  finalnumbers.forEach((card) => {
    let cardDiv = document.createElement("div");
    cardDiv.dataset.value = card;
    cardDiv.textContent = "?";
    cardDiv.className =
      "bg-red-300 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-2xl font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-red-400";

    cardDiv.addEventListener("click", () => {
      if (waitingForReset) {
        card1.textContent = "?";
        card2.textContent = "?";
        card1.classList.replace("bg-red-800", "bg-red-300");
        card2.classList.replace("bg-red-800", "bg-red-300");
        resetboard();
        waitingForReset = false;
      }
      if (lockthird) return;
      if (cardDiv === card1) return;
      cardDiv.textContent = card;
      cardDiv.classList.replace("bg-red-300", "bg-red-800");

      if (!card1) {
        card1 = cardDiv;
      } else {
        card2 = cardDiv;
        match();
      }
    });

    cardContainer.append(cardDiv);
  });
}

//match logic
function match() {
  let isMatch = card1.dataset.value === card2.dataset.value;
  let difficulty = level.value;

  let storedData =
    JSON.parse(localStorage.getItem("memoryGameHighScores")) || {};

  if (isMatch) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    card1.classList.replace("bg-red-800", "bg-green-400");
    card2.classList.replace("bg-red-800", "bg-green-400");

    disable();
    if (score === totalpairs) {
      clearInterval(timerId);
      let timetaken = totaltime - timeLeft;
      if (!storedData[difficulty] || timetaken < storedData[difficulty]) {
        storedData[difficulty] = timetaken;
        localStorage.setItem("memoryGameHighScores", JSON.stringify(storedData));
        bestTime = timetaken;
        highscoreDisplay.textContent = `Best Time: ${bestTime}s`;
      }
      setTimeout(() => {
        alert("You Win");
      }, 300);
    }

  } else {
    waitingForReset = true;
  }
}

//card fir se flip krna
function resetcard() {
  lockthird = true;
  setTimeout(() => {
    card1.textContent = "?";
    card2.textContent = "?";

    card1.classList.replace("bg-red-800", "bg-red-300");
    card2.classList.replace("bg-red-800", "bg-red-300");
    resetboard();
  }, 2000);
}
//match card ko disable krna
function disable() {
  card1.classList.add("pointer-events-none");
  card2.classList.add("pointer-events-none");
  resetboard();
}
//resetboard
function resetboard() {
  card1 = null;
  card2 = null;
  lockthird = false;
}

//timer function
function gettimer() {
  clearInterval(timerId);
  const difficulty = level.value;
  if (difficulty == "Low") {
    timeLeft = 30;
    totaltime = 30;
  } else if (difficulty == "Med") {
    timeLeft = 40;
        totaltime = 40;

  } else {
    timeLeft = 60;
        totaltime = 60;

  }

  timerId = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGame();
      return;
    }
    const displayTime = document.getElementById("timer");
    let formattedTime = timeLeft.toString().padStart(2, "0");

    displayTime.innerHTML = `Timer : 00:${formattedTime}`;
  }, 1000);
}

//reset btn

let btn = document.createElement("button");
btn.innerText = "Reset Game";
btn.className = "bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200";
btn.addEventListener("click", () => {
  window.location.reload();
});
reset.append(btn);


//end Game
function endGame() {
  alert("Times up !");
    window.location.reload(); 
  return;
}
