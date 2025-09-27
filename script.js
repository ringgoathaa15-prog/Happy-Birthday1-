// Ambil elemen
const giftBox = document.getElementById("gift-box");
const surpriseMessage = document.getElementById("surprise-message");
const musik = document.getElementById("musik");
const playBtn = document.getElementById("play-btn");

// Event klik kado
giftBox.addEventListener("click", () => {
    giftBox.classList.add("hide"); // animasi hilang
    setTimeout(() => {
        giftBox.style.display = "none";
        surpriseMessage.classList.add("show"); 
        createParticles(); 
    }, 800); 
});

// Musik
if (playBtn) {
    playBtn.addEventListener("click", () => {
        musik.play();
        playBtn.style.display = "none";
    });
}

// Fungsi untuk membuat confetti & hati
function createParticles() {
    const confettiContainer = document.getElementById('confetti-container');
    const heartContainer = document.getElementById('heart-container');
    const colors = ['#ffb3ba', '#bae1ff', '#baffc9', '#ffffba'];

    // Membuat confetti
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = `${Math.random() * 2}s`;
        confettiContainer.appendChild(confetti);
    }

    // Membuat hati
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDelay = `${Math.random() * 3}s`;
        heartContainer.appendChild(heart);
    }
}