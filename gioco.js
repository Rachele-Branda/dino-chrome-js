const game = document.getElementById("game");
const dino = document.getElementById("dino");
const scoreElement = document.getElementById("score");
const startScreen = document.getElementById("start-screen");
let score = 0;
let gameSpeed = 1.5;
let isGameRunning = false;
let gameInterval;
let spawnTimeout;

function jump() {
if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");
    setTimeout(() => dino.classList.remove("jump"), 500);
}
}

function startGame() {
if (isGameRunning) return;
isGameRunning = true;
startScreen.style.display = "none";
scoreElement.style.display = "block";
gameInterval = setInterval(gameLoop, 10);
createCactus();
}

document.addEventListener("keydown", (e) => {
if (e.code === "Space" || e.code === "ArrowUp") {
    if (!isGameRunning) {
    startGame();
    } else {
    jump();
    }
}
});

function createCactus() {
if (!isGameRunning) return;
const obstacle = document.createElement("div");
obstacle.classList.add("obstacle");
obstacle.style.animationDuration = gameSpeed + "s";
game.appendChild(obstacle);

obstacle.addEventListener("animationend", () => {
    if (obstacle.parentNode) {
    obstacle.remove();
    }
});

// Ritardo minimo di 1.2s per garantire che gli ostacoli non siano troppo vicini
spawnTimeout = setTimeout(createCactus, 1500 + Math.random() * 800);
}

function gameLoop() {
const dinoRect = dino.getBoundingClientRect();

document.querySelectorAll(".obstacle").forEach((obstacle) => {
    const obstacleRect = obstacle.getBoundingClientRect();

    if (
    dinoRect.left < obstacleRect.right &&
    dinoRect.right > obstacleRect.left &&
    dinoRect.top < obstacleRect.bottom &&
    dinoRect.bottom > obstacleRect.top
    ) {
    clearInterval(gameInterval);
    clearTimeout(spawnTimeout);
    isGameRunning = false;
    alert("Game Over! Score: " + Math.floor(score));
    location.reload();
    }
});

score += 0.05;
scoreElement.innerHTML = Math.floor(score).toString().padStart(5, "0");

if (Math.floor(score) % 100 === 0 && score > 0.1) {
    gameSpeed = Math.max(0.8, gameSpeed - 0.01);
}
}
