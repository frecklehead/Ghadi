function pad(value) {
  return value < 10 ? "0" + value : String(value);
}

function time() {
  const hourEl = document.getElementById("hour");
  const minuteEl = document.getElementById("minute");
  const secondsEl = document.getElementById("seconds");
  const ampmEl = document.getElementById("ampm");

  const now = new Date();
  const hours24 = now.getHours();

  // 0 -> 12 AM, 12 -> 12 PM, 13 -> 1 PM
  hourEl.textContent = pad(hours24 % 12 || 12);
  minuteEl.textContent = pad(now.getMinutes());
  secondsEl.textContent = pad(now.getSeconds());
  ampmEl.textContent = hours24 < 12 ? "AM" : "PM";
}

time();
setInterval(time, 1000);
