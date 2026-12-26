
// PINDAH HALAMAN
function nextPage(number) {

    // Sembunyikan semua halaman
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Tampilkan halaman yang dipilih
    document.getElementById("page" + number)
        .classList.add("active");

    // Mulai kembali dari posisi atas
    window.scrollTo(0, 0);

    // Buat animasi hati
    createHearts(5);
}

// BUKA SURAT
function openLetter() {

    const letter = document.getElementById("letter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
}

// KEJUTAN
function showSecret() {

    document.getElementById("secret").style.display = "block";

    createHearts(30);
}

// ANIMASI HATI
function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = [
            "💗",
            "💕",
            "💖",
            "💞",
            "🌸"
        ][Math.floor(Math.random() * 5)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
}

// HATI BERGERAK OTOMATIS
setInterval(() => {
    createHearts(1);
}, 2000);
