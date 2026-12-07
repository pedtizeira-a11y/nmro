const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const tryAgain = document.getElementById('tryAgain');
const buttons = document.getElementById('buttons');
const yesAnswer = document.getElementById('yesAnswer');
const noAnswer = document.getElementById('noAnswer');
const flowerRain = document.getElementById('flowerRain');
const song = document.getElementById('song');

let rainInterval;

function makeFlower() {
  const flower = document.createElement('span');
  flower.className = 'falling-flower';
  flower.textContent = ['🌸', '🌷', '🌺', '💮', '🌼'][Math.floor(Math.random() * 5)];
  flower.style.left = `${Math.random() * 100}vw`;
  flower.style.fontSize = `${18 + Math.random() * 25}px`;
  flower.style.animationDuration = `${3 + Math.random() * 4}s`;
  flowerRain.appendChild(flower);
  setTimeout(() => flower.remove(), 7500);
}

yesButton.addEventListener('click', () => {
  buttons.hidden = true;
  noAnswer.hidden = true;
  yesAnswer.hidden = false;

  // Chuva de flores contínua enquanto a resposta "sim" estiver na tela.
  for (let i = 0; i < 24; i++) setTimeout(makeFlower, i * 90);
  rainInterval = setInterval(makeFlower, 180);

  // O navegador pode exigir interação do usuário para iniciar o áudio.
  song.play().catch(() => {
    // Se o arquivo ainda não estiver na pasta assets, a página continua funcionando.
  });
});

noButton.addEventListener('click', () => {
  yesAnswer.hidden = true;
  noAnswer.hidden = false;
  buttons.hidden = true;
  song.pause();
  song.currentTime = 0;
  clearInterval(rainInterval);
  flowerRain.replaceChildren();
});

tryAgain.addEventListener('click', () => {
  noAnswer.hidden = true;
  buttons.hidden = false;
});
