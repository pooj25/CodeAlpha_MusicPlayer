const songs = [
    { title: "Song 1", src: "songs/song1.mp3" },
    { title: "Song 2", src: "songs/song2.mp3" },
    { title: "Song 3", src: "songs/song3.mp3" }
];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playBtn = document.getElementById("playBtn");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlist = document.getElementById("playlist");
const equalizer = document.querySelector(".equalizer");

function loadSong(index) {
    audio.src = songs[index].src;
    title.textContent = songs[index].title;
}

function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
        equalizer.classList.add("playing");
    } else {
        audio.pause();
        playBtn.textContent = "▶";
        equalizer.classList.remove("playing");
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
    equalizer.classList.add("playing");
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
    equalizer.classList.add("playing");
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
}

audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

audio.addEventListener("ended", () => {
    equalizer.classList.remove("playing");
    nextSong();
});

function createPlaylist() {
    songs.forEach((song, index) => {
        const div = document.createElement("div");
        div.textContent = song.title;
        div.onclick = () => {
            currentSong = index;
            loadSong(currentSong);
            audio.play();
            playBtn.textContent = "⏸";
            equalizer.classList.add("playing");
        };
        playlist.appendChild(div);
    });
}

loadSong(currentSong);
createPlaylist();