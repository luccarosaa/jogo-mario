const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const clouds = document.querySelector('.clouds');
const gameOverImage = document.querySelector('.game-over');
const scoreOutput = document.querySelector('#pontos');
const jumpButton = document.querySelector('#jump-button');
const restartButton = document.querySelector('#restart-button');
const status = document.querySelector('#game-status');

let running = true;
let jumping = false;
let passedPipe = false;
let score = 0;

function jump() {
    if (!running || jumping) return;
    jumping = true;
    mario.classList.add('jump');
}

mario.addEventListener('animationend', event => {
    if (event.animationName !== 'jump') return;
    mario.classList.remove('jump');
    jumping = false;
});

function endGame() {
    if (!running) return;
    running = false;
    pipe.style.animationPlayState = 'paused';
    clouds.style.animationPlayState = 'paused';
    mario.style.animationPlayState = 'paused';
    mario.src = 'img/mario-over.gif';
    gameOverImage.hidden = false;
    jumpButton.disabled = true;
    restartButton.hidden = false;
    status.textContent = `Fim de jogo. ${score} ponto(s). Pressione R ou Jogar novamente.`;
    restartButton.focus();
}

function checkGame() {
    if (!running) return;
    const hero = mario.getBoundingClientRect();
    const obstacle = pipe.getBoundingClientRect();
    // Recorta as margens transparentes das imagens para a colisão visual.
    const heroLeft = hero.left + hero.width * 0.12;
    const heroRight = hero.right - hero.width * 0.12;
    const obstacleLeft = obstacle.left + obstacle.width * 0.1;
    const obstacleRight = obstacle.right - obstacle.width * 0.1;
    if (heroRight > obstacleLeft && heroLeft < obstacleRight &&
        hero.bottom - hero.height * 0.08 > obstacle.top + obstacle.height * 0.08) {
        endGame();
        return;
    }
    if (!passedPipe && obstacleRight < heroLeft) {
        passedPipe = true;
        scoreOutput.value = String(++score);
    }
    requestAnimationFrame(checkGame);
}

pipe.addEventListener('animationiteration', () => {
    passedPipe = false;
});

jumpButton.addEventListener('click', jump);
restartButton.addEventListener('click', () => window.location.reload());
document.addEventListener('keydown', event => {
    if (!running && (event.key === 'r' || event.key === 'R')) {
        event.preventDefault();
        window.location.reload();
    } else if (running && (event.code === 'Space' || event.code === 'ArrowUp') &&
        !(event.target instanceof Element && event.target.closest('button'))) {
        event.preventDefault();
        jump();
    }
});

requestAnimationFrame(checkGame);
