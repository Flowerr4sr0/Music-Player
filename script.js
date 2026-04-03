const fileInput = document.getElementById("fileInput");
const openBtn = document.getElementById("openBtn");
const audio = document.getElementById("audio");

const playPause = document.getElementById("playPause");
const seekBar = document.getElementById("seekBar");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const albumCover = document.getElementById("albumCover");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

// open file
openBtn.onclick = () => fileInput.click();

// load file
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    audio.src = url;

    title.textContent = file.name;
    artist.textContent = "Local file";

    audio.play();
});

// play/pause
playPause.onclick = () => {
    if (audio.paused) {
        audio.play();
        playPause.textContent = "⏸";
    } else {
        audio.pause();
        playPause.textContent = "▶";
    }
};

// update seek bar
audio.addEventListener("timeupdate", () => {
    seekBar.max = audio.duration;
    seekBar.value = audio.currentTime;

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

// seek
seekBar.addEventListener("input", () => {
    audio.currentTime = seekBar.value;
});

// format time
function formatTime(time) {
    if (isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
        .toString()
        .padStart(2, "0");

    return `${minutes}:${seconds}`;
}