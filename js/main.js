const video = document.getElementById("video");
const timeText = document.getElementById("timeText");
const totalTime = document.getElementById("totalTime");
const progress = document.getElementById("progress");
const speedControl = document.getElementById("speed");

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function playVideo() {
  video.play();
}

function pauseVideo() {
  video.pause();
}

function stopVideo() {
  video.pause();
  video.currentTime = 0;
}

function forwardVideo() {
  video.currentTime += 10;
}

function reverseVideo() {
  video.currentTime -= 10;
}

function fwd5() {
  video.currentTime += 5;
}

function back5() {
  video.currentTime -= 5;
}

function muteVideo() {
  video.muted = !video.muted;
}

video.addEventListener("timeupdate", () => {
  timeText.textContent = formatTime(video.currentTime);
  progress.value = (video.currentTime / video.duration) * 100;
});

video.addEventListener("loadedmetadata", () => {
  totalTime.textContent = formatTime(video.duration);
});

speedControl.addEventListener("input", () => {
  video.playbackRate = speedControl.value;
});
