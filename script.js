const sections = document.querySelectorAll("section");
const nameInput = document.getElementById("nameInput");
const typingSong = document.getElementById("typingSong");
const noBtn = document.getElementById("noBtn");
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

let songStarted = false;

/* Envelope */
function openEnvelope() {
    document.querySelector(".envelope").classList.add("open");
    setTimeout(() => switchSection("nameSection"), 1000);
}

/* Switch Sections */
function switchSection(id) {
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* Fade in song */
nameInput.addEventListener("input", () => {
    if (!songStarted) {
        typingSong.volume = 0;
        typingSong.play();
        let fade = setInterval(() => {
            if (typingSong.volume < 1) {
                typingSong.volume += 0.05;
            } else clearInterval(fade);
        }, 200);
        songStarted = true;
    }
});

/* Go to Valentine */
function goToValentine() {
    const name = nameInput.value;
    if (!name) return;
    document.getElementById("personalMessage").innerText = `Hey ${name} 💖`;
    switchSection("valentineSection");
}

/* Moving No button */
noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "relative";
    noBtn.style.left = Math.random() * 200 - 100 + "px";
    noBtn.style.top = Math.random() * 200 - 100 + "px";
});

/* YES clicked */
function sayYes() {
    launchConfetti();
    switchSection("finalSection");
}

/* Confetti */
function launchConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    for (let i = 0; i < 200; i++) {
        ctx.fillStyle = `hsl(${Math.random()*360},100%,50%)`;
        ctx.fillRect(Math.random()*confettiCanvas.width,
                     Math.random()*confettiCanvas.height,
                     5, 5);
    }
}

const rows = document.querySelectorAll(".song-row");
const audio = document.getElementById("audio");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("player-title");
const artist = document.getElementById("player-artist");
const cover = document.getElementById("player-cover");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

let currentRow = null;

/* Select Song */
rows.forEach(row => {
    row.addEventListener("click", () => {
        if (currentRow) currentRow.classList.remove("active");

        currentRow = row;
        row.classList.add("active");

        audio.src = row.dataset.src;
        cover.src = row.dataset.cover;
        title.textContent = row.querySelector(".song-name").textContent;
        artist.textContent = row.querySelector("span").textContent;

        audio.play();
        playPause.textContent = "⏸";
    });
});

/* Play/Pause */
playPause.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playPause.textContent = "⏸";
    } else {
        audio.pause();
        playPause.textContent = "▶";
    }
});

/* Update Progress */
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

/* Seek */
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Volume */
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

/* Time Format */
function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

