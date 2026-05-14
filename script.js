// Alexya clone — small interactions
(function () {
  // Close promo bar
  const promoClose = document.getElementById('promoClose');
  const promoBar = document.getElementById('promoBar');
  if (promoClose && promoBar) {
    promoClose.addEventListener('click', () => promoBar.classList.add('hidden'));
  }

  // Countdown timer (mm : ss) starting at 103:06
  const timerEl = document.getElementById('promoTimer');
  if (timerEl) {
    let total = 103 * 60 + 6;
    setInterval(() => {
      if (total <= 0) return;
      total -= 1;
      const m = Math.floor(total / 60);
      const s = total % 60;
      timerEl.textContent = `${String(m).padStart(3, '0')} : ${String(s).padStart(2, '0')}`;
    }, 1000);
  }

  // Smooth-scroll anchors
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();
