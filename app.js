// Shared app shell: promo bar, sidebar injection, mobile toggle, active state
(function () {
  // ===== Countdown timer in promo bar =====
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

  // ===== Close promo bar =====
  const promoClose = document.getElementById('promoClose');
  const promoBar = document.getElementById('promoBar');
  if (promoClose && promoBar) {
    promoClose.addEventListener('click', () => promoBar.classList.add('hidden'));
  }

  // ===== Mobile burger (landing) =====
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      burger.classList.toggle('open');
    });
  }

  // ===== Smooth scroll =====
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ===== Inject sidebar on dashboard pages =====
  const slot = document.getElementById('sidebar-slot');
  if (slot) {
    const current = document.body.getAttribute('data-page') || '';
    const items = [
      { id: 'history', label: 'History', icon: '⏱', href: 'history.html' },
      { id: 'support', label: 'Support', icon: '?', href: 'support.html' },
      { id: 'api',     label: 'API Keys', icon: '🔑', href: 'api-keys.html' },
      { id: 'discord', label: 'Join Discord', icon: '◎', href: '#' },
    ];
    const tools = [
      { id: 'academy',  label: 'Learn Academy', icon: '📘', href: 'academy.html', badge: '3' },
      { id: 'avatar',   label: 'Avatar', icon: '👤', href: 'generate-avatar.html' },
      { id: 'video',    label: 'Video', icon: '🎬', href: 'generate-video.html', promo: true },
      { id: 'seedance', label: 'Seedance 2.0', icon: '💃', href: 'seedance.html' },
      { id: 'image',    label: 'Image', icon: '🖼️', href: 'image.html', promo: true },
      { id: 'motion',   label: 'Motion', icon: '🎭', href: 'motion.html', promo: true },
      { id: 'lipsync',  label: 'Lipsync', icon: '🎤', href: 'lipsync.html' },
      { id: 'voice',    label: 'Voice', icon: '🔊', href: 'voice.html' },
    ];

    const render = (list) => list.map(i => `
      <a href="${i.href}" class="dash-menu-item ${current === i.id ? 'active' : ''}" data-id="${i.id}">
        <span class="ico">${i.icon}</span>
        <span class="lbl">${i.label}</span>
        ${i.badge ? `<span class="m-badge">${i.badge}</span>` : ''}
        ${i.promo ? `<span class="m-promo">PROMO</span>` : ''}
      </a>`).join('');

    slot.innerHTML = `
      <aside class="dash-side" id="dashSide">
        <a class="dash-brand" href="index.html">ALEXYA</a>
        <button class="credits-btn">+ 55 Credits</button>
        <nav class="dash-menu">${render(items)}</nav>
        <div class="dash-sep"></div>
        <nav class="dash-menu">${render(tools)}</nav>
        <div class="dash-user">
          <span class="dash-avatar"></span>
          <span class="dash-username">louisgusta…</span>
          <a href="index.html" class="dash-logout" aria-label="Log out">↗</a>
        </div>
      </aside>
      <button class="side-toggle" id="sideToggle" aria-label="Open menu">☰</button>
    `;

    const toggle = document.getElementById('sideToggle');
    const side = document.getElementById('dashSide');
    if (toggle && side) {
      toggle.addEventListener('click', () => side.classList.toggle('open'));
      document.addEventListener('click', (e) => {
        if (window.innerWidth < 880 && side.classList.contains('open')) {
          if (!side.contains(e.target) && e.target !== toggle) side.classList.remove('open');
        }
      });
    }
  }
})();
