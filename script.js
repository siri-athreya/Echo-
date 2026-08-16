/* =====================================================
   ECHO — REAL MUSIC PLAYER
===================================================== */


/* =====================================================
   SONG LIBRARY
===================================================== */

const songs = [
    {
        title: "AFTERGLOW",
        artist: "Mira Vale",
        file: "assets/audio/afterglow.mp3",
        color: "#ff4382",
        secondary: "#ff9f43",
        glow: "rgba(255, 67, 130, 0.30)"
    },

    {
        title: "NEON DREAMS",
        artist: "LUXE",
        file: "assets/audio/neon-dreams.mp3",
        color: "#5b4cff",
        secondary: "#00d9ff",
        glow: "rgba(91, 76, 255, 0.30)"
    },

    {
        title: "MIDNIGHT RADIO",
        artist: "The Static",
        file: "assets/audio/midnight-radio.mp3",
        color: "#ff6937",
        secondary: "#ff315d",
        glow: "rgba(255, 105, 55, 0.30)"
    },

    {
        title: "BLUE HOUR",
        artist: "NOVA",
        file: "assets/audio/blue-hour.mp3",
        color: "#2859ff",
        secondary: "#00bfff",
        glow: "rgba(40, 89, 255, 0.30)"
    }
];


/* =====================================================
   AUDIO OBJECT
===================================================== */

const audio = new Audio();

audio.preload = "metadata";


/* =====================================================
   PLAYER STATE
===================================================== */

let currentSong = 0;


/* =====================================================
   CREATE PLAYER
===================================================== */

const player = document.createElement("div");

player.className = "music-player";


player.innerHTML = `

    <div class="player-song">

        <div class="player-cover"></div>

        <div class="player-details">

            <strong class="player-title">
                Nothing playing
            </strong>

            <span class="player-artist">
                Choose a song
            </span>

        </div>

    </div>


    <div class="player-controls">

        <button class="previous-btn">
            |◀
        </button>

        <button class="main-play-btn">
            ▶
        </button>

        <button class="next-btn">
            ▶|
        </button>

    </div>


    <div class="player-progress">

        <span class="current-time">
            0:00
        </span>

        <div class="progress-track">

            <div class="progress-fill"></div>

        </div>

        <span class="total-time">
            0:00
        </span>

    </div>

`;


document.body.appendChild(player);


/* =====================================================
   GET PLAYER ELEMENTS
===================================================== */

const playerCover =
    document.querySelector(".player-cover");

const playerTitle =
    document.querySelector(".player-title");

const playerArtist =
    document.querySelector(".player-artist");

const mainPlayButton =
    document.querySelector(".main-play-btn");

const previousButton =
    document.querySelector(".previous-btn");

const nextButton =
    document.querySelector(".next-btn");

const progressTrack =
    document.querySelector(".progress-track");

const progressFill =
    document.querySelector(".progress-fill");

const currentTimeDisplay =
    document.querySelector(".current-time");

const totalTimeDisplay =
    document.querySelector(".total-time");


/* =====================================================
   FORMAT TIME
===================================================== */

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
}


/* =====================================================
   LOAD SONG
===================================================== */

function loadSong(index) {

    currentSong = index;

    const song = songs[currentSong];

    /* Change the entire ECHO atmosphere */

document.documentElement.style.setProperty(
    "--music-color",
    song.color
);

document.documentElement.style.setProperty(
    "--music-glow",
    song.glow
);

document.documentElement.style.setProperty(
    "--music-secondary",
    song.secondary
);


    /* Update text */

    playerTitle.textContent =
        song.title;

    playerArtist.textContent =
        song.artist;


    /* Update album artwork */

    playerCover.style.background = `
        radial-gradient(
            circle at 30% 30%,
            white,
            transparent 20%
        ),
        linear-gradient(
            135deg,
            ${song.color},
            #15151c
        )
    `;


    /* Load actual MP3 */

    audio.src = song.file;

    audio.load();


    /* Reset player */

    progressFill.style.width = "0%";

    currentTimeDisplay.textContent =
        "0:00";

    totalTimeDisplay.textContent =
        "0:00";

    mainPlayButton.textContent =
        "▶";
}


/* =====================================================
   PLAY SONG
===================================================== */

function playSong() {

    audio.play()
        .then(() => {

            mainPlayButton.textContent =
                "❚❚";

            player.classList.add("playing");

        })
        .catch(error => {

            console.error(
                "Audio could not play:",
                error
            );

        });
}


/* =====================================================
   PAUSE SONG
===================================================== */

function pauseSong() {

    audio.pause();

    mainPlayButton.textContent =
        "▶";

    player.classList.remove("playing");
}


/* =====================================================
   TOGGLE PLAY / PAUSE
===================================================== */

function togglePlay() {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }
}


/* =====================================================
   NEXT SONG
===================================================== */

function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {

        currentSong = 0;

    }

    loadSong(currentSong);

    player.classList.add("active");

    playSong();
}


/* =====================================================
   PREVIOUS SONG
===================================================== */

function previousSong() {

    currentSong--;

    if (currentSong < 0) {

        currentSong =
            songs.length - 1;

    }

    loadSong(currentSong);

    player.classList.add("active");

    playSong();
}


/* =====================================================
   AUDIO TIME UPDATE
===================================================== */

audio.addEventListener(
    "timeupdate",
    () => {

        if (!audio.duration) {
            return;
        }


        const percentage =
            (audio.currentTime /
                audio.duration) * 100;


        progressFill.style.width =
            `${percentage}%`;


        currentTimeDisplay.textContent =
            formatTime(
                audio.currentTime
            );


        totalTimeDisplay.textContent =
            formatTime(
                audio.duration
            );

    }
);


/* =====================================================
   SONG ENDED
===================================================== */

audio.addEventListener(
    "ended",
    () => {

        nextSong();

    }
);


/* =====================================================
   AUDIO LOADED
===================================================== */

audio.addEventListener(
    "loadedmetadata",
    () => {

        totalTimeDisplay.textContent =
            formatTime(
                audio.duration
            );

    }
);


/* =====================================================
   PROGRESS BAR SEEKING
===================================================== */

progressTrack.addEventListener(
    "click",
    (event) => {

        if (!audio.duration) {
            return;
        }


        const trackWidth =
            progressTrack.clientWidth;


        const clickPosition =
            event.offsetX;


        const percentage =
            clickPosition /
            trackWidth;


        audio.currentTime =
            percentage *
            audio.duration;

    }
);


/* =====================================================
   MAIN PLAYER BUTTONS
===================================================== */

mainPlayButton.addEventListener(
    "click",
    togglePlay
);


nextButton.addEventListener(
    "click",
    nextSong
);


previousButton.addEventListener(
    "click",
    previousSong
);


/* =====================================================
   ALBUM PLAY BUTTONS
===================================================== */

const albumButtons =
    document.querySelectorAll(
        ".play-button"
    );


albumButtons.forEach(
    (button, index) => {

        button.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();


                loadSong(index);


                player.classList.add(
                    "active"
                );


                playSong();

            }
        );

    }
);


/* =====================================================
   HERO PLAY BUTTON
===================================================== */

const heroButton =
    document.querySelector(
        ".hero .primary-button"
    );


heroButton.addEventListener(
    "click",
    () => {

        const randomSong =
            Math.floor(
                Math.random() *
                songs.length
            );


        loadSong(randomSong);

        player.classList.add(
            "active"
        );

        playSong();

    }
);


/* =====================================================
   START LISTENING BUTTON
===================================================== */

const startListening =
    document.querySelector(
        ".nav-button"
    );


startListening.addEventListener(
    "click",
    () => {

        loadSong(0);

        player.classList.add(
            "active"
        );

        playSong();

    }
);


/* =====================================================
   FEATURED ARTIST
===================================================== */

const listenButton =
    document.querySelector(
        ".outline-button"
    );


listenButton.addEventListener(
    "click",
    () => {

        loadSong(1);

        player.classList.add(
            "active"
        );

        playSong();

    }
);


/* =====================================================
   INITIAL SONG
===================================================== */

loadSong(0);

/* =====================================================
   MOOD BUTTONS
===================================================== */

const moodSongs = {
    "Late Night": 2,
    "Energy": 1,
    "Heartbreak": 0,
    "Dreamy": 3,
    "Unstoppable": 1
};


const moodButtons =
    document.querySelectorAll(".mood");


moodButtons.forEach(button => {

    button.addEventListener("click", (event) => {

        /* Stop the # link from jumping to the top */
        event.preventDefault();


        /* Get the actual mood name */
        const moodName =
            button.querySelector("strong").textContent.trim();


        /* Find the matching song */
        const songIndex =
            moodSongs[moodName];


        if (songIndex === undefined) {
            return;
        }


        /* Load the song */
        loadSong(songIndex);


        /* Show the player */
        player.classList.add("active");


        /* Start playing */
        playSong();

    });

});