// =====================================
// 1. MENGAMBIL ELEMENT HTML
// =====================================

const audio = document.getElementById("playlistAudio");

const playButton = document.getElementById("playButton");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const shuffleButton = document.getElementById("shuffleButton");

const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");

const volumeSlider = document.getElementById("volumeSlider");
const progressSlider = document.getElementById("progressSlider");

const currentTimeText = document.getElementById("currentTime");
const durationTimeText = document.getElementById("durationTime");

const playerHint = document.getElementById("playerHint");

const hidePlayerButton = document.getElementById("hidePlayerButton");
const showPlayerButton = document.getElementById("showPlayerButton");

const musicPlayer = document.querySelector(".music-player");

// =====================================
// 2. DATA PLAYLIST
// =====================================

const playlist = [
    {
        title: "Valentine",
        artist: "Laufey",
        src: "Music/01-valentine.mp3"
    },
    {
        title: "Always",
        artist: "Daniel Caesar",
        src: "Music/02-always.mp3"
    },
    {
        title: "love.",
        artist: "wave to earth",
        src: "Music/03-love.mp3"
    },
    {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        src: "Music/04-until-i-found-you.mp3"
    },
    {
        title: "Every Summertime",
        artist: "NIKI",
        src: "Music/05-every-summertime.mp3"
    },
    {
        title: "honeybee",
        artist: "Olivia Rodrigo",
        src: "Music/06-honeybee.mp3"
    }
];


// =====================================
// 3. PLAYER STATE
// =====================================

let currentTrack = 0;
let isShuffle = false;


// =====================================
// 4. MEMUAT LAGU
// =====================================

function loadTrack(index) {

    currentTrack = index;

    const track = playlist[currentTrack];

    audio.src = track.src;

    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;

    progressSlider.value = 0;

    currentTimeText.textContent = "0:00";
    durationTimeText.textContent = "0:00";

    playerHint.textContent =
        "a little music for our little journey ♡";

}


// =====================================
// 5. PLAY MUSIC
// =====================================

function playMusic() {

    audio.play()
        .then(() => {

            playButton.classList.add("is-playing");

            playButton.setAttribute("aria-label", "Pause");

            playerHint.textContent =
                "now playing something special for you ♡";

        })
        .catch((error) => {

            console.error("Music playback failed:", error);

            playerHint.textContent =
                "tap play to start the music ♡";

        });

}


// =====================================
// 6. PAUSE MUSIC
// =====================================

function pauseMusic() {

    audio.pause();

    playButton.classList.remove("is-playing");

    playButton.setAttribute("aria-label", "Play");

    playerHint.textContent =
        "take a little break ♡";

}


// =====================================
// 7. PLAY / PAUSE BUTTON
// =====================================

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

});


// =====================================
// 8. NEXT TRACK
// =====================================

function nextTrack() {

    let nextIndex;

    if (isShuffle && playlist.length > 1) {

        do {

            nextIndex = Math.floor(
                Math.random() * playlist.length
            );

        } while (nextIndex === currentTrack);

    } else {

        nextIndex = (currentTrack + 1) % playlist.length;

    }

    loadTrack(nextIndex);

    playMusic();

}

nextButton.addEventListener("click", nextTrack);


// =====================================
// 9. PREVIOUS TRACK
// =====================================

function previousTrack() {

    if (audio.currentTime > 3) {

        audio.currentTime = 0;

        return;

    }

    const previousIndex =
        (currentTrack - 1 + playlist.length) % playlist.length;

    loadTrack(previousIndex);

    playMusic();

}

previousButton.addEventListener("click", previousTrack);


// =====================================
// 10. AUTO NEXT TRACK
// =====================================

audio.addEventListener("ended", () => {

    nextTrack();

});


// =====================================
// 11. SHUFFLE MODE
// =====================================

shuffleButton.addEventListener("click", () => {

    isShuffle = !isShuffle;

    shuffleButton.classList.toggle(
        "active",
        isShuffle
    );

});


// =====================================
// 12. VOLUME CONTROL
// =====================================

audio.volume = Number(volumeSlider.value);

volumeSlider.addEventListener("input", () => {

    audio.volume = Number(volumeSlider.value);

});


// =====================================
// 13. FORMAT DURASI
// =====================================

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {

        return "0:00";

    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

}


// =====================================
// 14. UPDATE DURASI LAGU
// =====================================

audio.addEventListener("loadedmetadata", () => {

    durationTimeText.textContent =
        formatTime(audio.duration);

});


// =====================================
// 15. UPDATE PROGRESS BAR
// =====================================

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const progress =
        (audio.currentTime / audio.duration) * 100;

    progressSlider.value = progress;

    currentTimeText.textContent =
        formatTime(audio.currentTime);

});


// =====================================
// 16. SEEK MUSIC
// =====================================

progressSlider.addEventListener("input", () => {

    if (!audio.duration) return;

    const seekTime =
        (progressSlider.value / 100) * audio.duration;

    audio.currentTime = seekTime;

});


// =====================================
// 17. ERROR HANDLING
// =====================================

audio.addEventListener("error", () => {

    playerHint.textContent =
        "oops, lagu ini nggak bisa dimuat ♡";

    console.error(
        "Unable to load music:",
        playlist[currentTrack].src
    );

});


// =====================================
// 18. INITIALIZE PLAYER
// =====================================

loadTrack(currentTrack);


// =====================================
// 19. HIDE & UNHIDE MUSIC PLAYER
// =====================================

hidePlayerButton.addEventListener("click", () => {

    musicPlayer.classList.add("is-hidden");

    showPlayerButton.classList.add("is-visible");

});


showPlayerButton.addEventListener("click", () => {

    musicPlayer.classList.remove("is-hidden");

    showPlayerButton.classList.remove("is-visible");

});