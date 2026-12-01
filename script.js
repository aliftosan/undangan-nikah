// ===== PEMBUKAAN UNDANGAN & MUSIK =====
const openButton = document.getElementById("openInvitation");
const cover = document.querySelector(".cover");
const invitation = document.getElementById("invitation");
const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = musicToggle.querySelector(".music-label");

let invitationOpened = false;

function updateMusicButton(isPlaying) {
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
    musicLabel.textContent = isPlaying ? "Musik aktif" : "Putar musik";
}

// Browser mengizinkan pemutaran audio setelah interaksi pengguna.
// Musik mulai tepat saat tombol Buka Undangan diklik.
openButton.addEventListener("click", async function () {
    if (invitationOpened) return;
    invitationOpened = true;

    invitation.style.display = "flex";
    invitation.classList.remove("is-visible");

    // Memulai audio dalam konteks klik pengguna agar tidak diblokir browser.
    try {
        weddingMusic.volume = 0.65;
        await weddingMusic.play();
        musicToggle.classList.add("is-ready");
        updateMusicButton(true);
    } catch (error) {
        // Jika browser/perangkat menolak audio, tamu tetap dapat menyalakannya lewat tombol musik.
        musicToggle.classList.add("is-ready");
        updateMusicButton(false);
    }

    // Memulai transisi setelah elemen undangan tampil.
    requestAnimationFrame(() => {
        requestAnimationFrame(() => invitation.classList.add("is-visible"));
    });

    cover.classList.add("is-closing");

    // Menyembunyikan cover setelah transisi selesai.
    window.setTimeout(() => {
        cover.style.display = "none";
        invitation.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 850);

    // Aktifkan animasi masuk untuk bagian-bagian halaman.
    observeRevealElements();
});

musicToggle.addEventListener("click", async function () {
    if (weddingMusic.paused) {
        try {
            await weddingMusic.play();
            updateMusicButton(true);
        } catch (error) {
            updateMusicButton(false);
        }
    } else {
        weddingMusic.pause();
        updateMusicButton(false);
    }
});

weddingMusic.addEventListener("ended", () => updateMusicButton(false));
weddingMusic.addEventListener("pause", () => updateMusicButton(false));
weddingMusic.addEventListener("play", () => updateMusicButton(true));

// ===== COUNTDOWN =====
// Tanggal target yang sudah ada di file pengguna dipertahankan tanpa diubah.
const weddingDate = new Date("June 12, 2027 10:00:00").getTime();

const countdownTimer = setInterval(function () {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        clearInterval(countdownTimer);
        const countdown = document.querySelector(".countdown");
        if (countdown) countdown.innerHTML = "Hari bahagia telah tiba!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}, 1000);

// ===== ANIMASI SAAT BAGIAN HALAMAN MUNCUL =====
const revealTargets = [
    ".invitation-content",
    ".map-section",
    ".gallery-section",
    ".rsvp-section"
];

function observeRevealElements() {
    const elements = document.querySelectorAll(revealTargets.join(","));
    elements.forEach(element => element.classList.add("reveal"));

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element => element.classList.add("is-revealed"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    elements.forEach(element => observer.observe(element));
}
