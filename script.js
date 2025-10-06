// Animação de corações flutuantes
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 3) + 's';
    heart.style.fontSize = (18 + Math.random() * 22) + 'px';
    heart.style.opacity = 0.7 + Math.random() * 0.3;
    heart.innerText = ['💖','💗','💘','💝','💞','💕','💓','💟'][Math.floor(Math.random()*8)];
    document.getElementById('hearts-container').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}
setInterval(createHeart, 700);


const carousel = document.getElementById('carousel');
const images = carousel.querySelectorAll('.carousel-img');
let currentIndex = 0;

function showImage(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    currentIndex = index;
    carousel.scrollTo({
        left: images[0].clientWidth * index,
        behavior: 'smooth'
    });
}
document.getElementById('prevBtn').onclick = () => showImage(currentIndex - 1);
document.getElementById('nextBtn').onclick = () => showImage(currentIndex + 1);

let startX = 0;
carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});
carousel.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    if (endX - startX > 40) showImage(currentIndex - 1);
    else if (startX - endX > 40) showImage(currentIndex + 1);
});


const btn = document.getElementById('showLetterButton');
const carta = document.getElementById('loveLetter');
const musica = document.getElementById('romanticMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const musicStatus = document.getElementById('musicStatus');
let musicStarted = false;

function playMusic() {
    musica.volume = 0.5;
    musica.play();
    playPauseBtn.textContent = '⏸️';
    musicStatus.textContent = 'Música tocando';
}
function pauseMusic() {
    musica.pause();
    playPauseBtn.textContent = '▶️';
    musicStatus.textContent = 'Música parada';
}

btn.addEventListener('click', function() {
    carta.classList.remove('hidden');
    btn.style.display = 'none';
    if (!musicStarted) {
        playMusic();
        musicStarted = true;
    }
});
playPauseBtn.addEventListener('click', function() {
    if (musica.paused) playMusic();
    else pauseMusic();
});
musica.addEventListener('ended', pauseMusic);

carta.addEventListener('transitionend', function() {
    if (carta.classList.contains('hidden')) carta.style.display = 'none';
    else carta.style.display = 'block';
});


window.addEventListener('load', () => {
    playPauseBtn.textContent = '▶️';
    musicStatus.textContent = 'Música parada';
    showImage(0);
});


carta.addEventListener('click', function() {
    if (!musica.paused) pauseMusic();
    else playMusic();
});