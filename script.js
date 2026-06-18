const car = document.getElementById("car");
const enemy = document.getElementById("enemy");
const scoreText = document.getElementById("score");

let carX = 125;
let enemyY = -100;
let enemyX = Math.floor(Math.random() * 255);
let score = 0;
let speed = 5;
let gameOver = false;

document.addEventListener("keydown", (e) => {
  if (gameOver) return;

  if (e.key === "ArrowLeft" && carX > 0) {
    carX -= 25;
  }

  if (e.key === "ArrowRight" && carX < 255) {
    carX += 25;
  }

  car.style.left = carX + "px";
});

function gameLoop() {
  if (gameOver) return;

  enemyY += speed;
  enemy.style.top = enemyY + "px";
  enemy.style.left = enemyX + "px";

  if (enemyY > 500) {
    enemyY = -100;
    enemyX = Math.floor(Math.random() * 255);
    score++;
    scoreText.innerText = score;

    if (score % 5 === 0) {
      speed++;
    }
  }

  if (
    carX < enemyX + 45 &&
    carX + 45 > enemyX &&
    400 < enemyY + 80 &&
    480 > enemyY
  ) {
    gameOver = true;
    alert("Fim de jogo! Pontuação: " + score);
    location.reload();
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
