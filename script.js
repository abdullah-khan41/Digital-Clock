function showTime() {

  //current date and time
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = "AM";

  // AM / PM logic
  if (hours >= 12) {
    ampm = "PM";
  }

  // 24hr format -> 12hr 
  if (hours > 12) {
    hours = hours - 12;
  }

  // 0 ka matlab 12AM 
  if (hours === 0) {
    hours = 12;
  }

  // single digit ko 2 digit banana
  if (hours < 10) {
    hours = "0" + hours;
  }

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  // screen pr show
  document.getElementById("clock").innerHTML =
    hours + ":" + minutes + ":" + seconds + " " + ampm;

}

// har aik second baad function call
setInterval(showTime, 1000);

// page load honay pr time show hoga
showTime();