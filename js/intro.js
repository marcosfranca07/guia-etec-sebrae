document.addEventListener('DOMContentLoaded', () => {
  const progressFill = document.getElementById('progressFill');
  const loaderPercent = document.getElementById('loaderPercent');
  const loaderStatus = document.getElementById('loaderStatus');
  const loaderBox = document.getElementById('loaderBox');
  const enterBtn = document.getElementById('enterBtn');
  const crystalWrapper = document.getElementById('crystalWrapper');

  // 1. Animação de carregamento de 0% a 100%
  let progress = 0;
  const statuses = [
    'CARREGANDO CONCEITOS DE IA...',
    'ESTRUTURANDO TEMAS 1 E 2...',
    'PREPARANDO CARTA 2027...',
    'SISTEMA PRONTO.'
  ];

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      loaderStatus.textContent = statuses[3];
      setTimeout(() => {
        loaderBox.classList.add('hidden');
        enterBtn.classList.remove('hidden');
      }, 300);
    } else if (progress > 65) {
      loaderStatus.textContent = statuses[2];
    } else if (progress > 30) {
      loaderStatus.textContent = statuses[1];
    }

    progressFill.style.width = `${progress}%`;
    loaderPercent.textContent = `${progress}%`;
  }, 55);

  // 2. Inclinação 3D interativa do cristal com o mouse
  document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 22;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 22;
    crystalWrapper.style.transform = `rotateY(${-xAxis}deg) rotateX(${yAxis}deg)`;
  });

  // 3. Transição suave ao clicar para entrar no portal
  enterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetUrl = enterBtn.getAttribute('href');
    document.body.classList.add('page-exit');
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 400);
  });
});
