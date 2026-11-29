
// ==========================================
// VINTAGE WEDDING INVITATION
// JAVASCRIPT
// ==========================================


// ==========================================
// 1. ELEMENT
// ==========================================

const cover = document.getElementById("cover");
const openInvitation = document.getElementById("openInvitation");
const mainInvitation = document.getElementById("mainInvitation");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const snowCanvas = document.getElementById("snowCanvas");
const snowContext = snowCanvas.getContext("2d");


// ==========================================
// 2. BUKA UNDANGAN
// ==========================================

openInvitation.addEventListener("click", function () {

    // Tampilkan isi undangan
    mainInvitation.classList.remove("hidden");
    setTimeout(function () {
    observeRevealElements();
    }, 500);

    

    // Efek transisi cover
    cover.style.transition = "opacity 1.5s ease";
    cover.style.opacity = "0";

    // Hilangkan cover setelah transisi
    setTimeout(function () {
        cover.style.display = "none";
    }, 1500);

    // Tampilkan tombol musik
    musicButton.classList.remove("hidden");

    // Mulai musik
    backgroundMusic.play()
        .then(function () {
            musicButton.textContent = "♫";
        })
        .catch(function () {
            musicButton.textContent = "♪";
            console.log("Musik belum dapat diputar.");
        });

    // Scroll ke halaman utama
    setTimeout(function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 100);

});


// ==========================================
// 3. TOMBOL MUSIK
// ==========================================

musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        backgroundMusic.play();

        musicButton.textContent = "♫";

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "♪";

    }

});


// ==========================================
// 4. ANIMASI FOTO SAAT MASUK LAYAR
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

let invitationIsOpen = false;

function checkReveal() {

    if (!invitationIsOpen) return;

    revealElements.forEach(function (element) {

        const posisi = element.getBoundingClientRect();

        if (posisi.top < window.innerHeight * 0.85 &&
            posisi.bottom > 0) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", checkReveal);

function observeRevealElements() {
    invitationIsOpen = true;
    checkReveal();
}

// ==========================================
// 5. ANIMASI SALJU
// ==========================================

let snowflakes = [];

let snowCount = 100;

function resizeSnowCanvas() {

    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;

    createSnowflakes();

}

function createSnowflakes() {

    snowflakes = [];

    for (let i = 0; i < snowCount; i++) {

        snowflakes.push({

            x: Math.random() * snowCanvas.width,

            y: Math.random() * snowCanvas.height,

            radius: Math.random() * 3 + 1,

            speed: Math.random() * 1 + 0.5,

            wind: Math.random() * 0.5 - 0.25,

            opacity: Math.random() * 0.6 + 0.2

        });

    }

}

function drawSnow() {

    snowContext.clearRect(
        0,
        0,
        snowCanvas.width,
        snowCanvas.height
    );

    snowflakes.forEach(function (snow) {

        snowContext.beginPath();

        snowContext.arc(
            snow.x,
            snow.y,
            snow.radius,
            0,
            Math.PI * 2
        );

        snowContext.fillStyle =
            "rgba(255,255,255," + snow.opacity + ")";

        snowContext.shadowBlur = 5;

        snowContext.shadowColor = "rgba(255,255,255,0.5)";

        snowContext.fill();

        // Gerakan turun
        snow.y += snow.speed;

        // Gerakan ke samping
        snow.x += snow.wind;

        // Jika salju keluar layar
        if (snow.y > snowCanvas.height) {

            snow.y = -10;

            snow.x = Math.random() * snowCanvas.width;

        }

        // Jika keluar sisi layar
        if (snow.x > snowCanvas.width) {
            snow.x = 0;
        }

        if (snow.x < 0) {
            snow.x = snowCanvas.width;
        }

    });

    snowContext.shadowBlur = 0;

    requestAnimationFrame(drawSnow);

}

resizeSnowCanvas();

drawSnow();

window.addEventListener("resize", resizeSnowCanvas);


// ==========================================
// 6. COUNTDOWN PERNIKAHAN
// ==========================================

// GANTI TANGGAL DI BAWAH SESUAI TANGGAL ACARA
// Format: YYYY-MM-DDTHH:MM:SS

const weddingDate = new Date("2027-01-01T08:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;

    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ==========================================
// 7. TAHAP SELESAI
// ==========================================

console.log("Vintage Wedding Invitation berhasil dimuat.");
