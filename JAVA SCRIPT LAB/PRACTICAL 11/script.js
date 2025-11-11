let timeLeft = 10;
let timerDisplay = document.getElementById("timer");

// Countdown timer using setInterval
let countdown = setInterval(() => {
  timerDisplay.textContent = timeLeft;
  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(countdown);
    timerDisplay.textContent = "0";
    timerDisplay.style.color = "#06d6a0";
    alert("Class has started! Please take your seats.");
  }
}, 1000);

// Reminder alert before start using setTimeout
setTimeout(() => {
  alert("⏰ Hurry up! Only a few seconds left before class begins!");
}, 5000);
