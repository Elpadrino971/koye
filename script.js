// Alexya clone — minimal JS
(function () {
  const burger = document.getElementById('burger');
  const links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          links && links.classList.remove('open');
        }
      }
    });
  });

  // Subtle parallax on hero blob
  const blur = document.querySelector('.bg-blur');
  if (blur) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.05;
      blur.style.transform = `translate3d(0, ${y}px, 0)`;
    }, { passive: true });
  }
})();
