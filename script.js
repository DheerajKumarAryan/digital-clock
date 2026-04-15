function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let amPm = "";
  if (is24Hour === false) {
    if (hours >= 12) {
      amPm = "PM";
    } else {
      amPm = "AM";
    }

    if (hours > 12) {
      hours = hours - 12;
    }

    if (hours === 0) {
      hours = 12;
    }
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  if (seconds < 10) {
    seconds = `0${seconds}`;
  }

  let time;
  if (is24Hour) {
    time = `${hours}:${minutes}:${seconds}`;
  } else {
    time = `${hours}:${minutes}:${seconds} ${amPm}`;
  }

  document.getElementById("clock").textContent = time;
}

document.getElementById("toggle").addEventListener("click", function () {
  if (is24Hour === true) {
    is24Hour = false;
  } else {
    is24Hour = true;
  }

  // button text change
  if (is24Hour === true) {
    this.textContent = "12 Hour";
  } else {
    this.textContent = "24 Hour";
  }

  updateClock();
});

let is24Hour = false;

updateClock();
setInterval(updateClock, 1000);


const date = new Date();
let day = date.getDate();
let month = date.getMonth()+1;
let year = date.getFullYear();

 if (day < 10) {
    day = `0${day}`;
  }
  if (month < 10) {
    month = `0${month}`;
  }

  document.getElementById("date").textContent = `${day}:${month}:${year}`;
