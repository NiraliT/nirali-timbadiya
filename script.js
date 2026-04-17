const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx+'px'; cursor.style.top = my+'px'; });
  function animateRing() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx+'px'; ring.style.top = ry+'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '56px'; ring.style.height = '56px'; ring.style.borderColor = 'rgba(124,58,237,0.7)'; cursor.style.transform = 'translate(-50%,-50%) scale(1.5)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(124,58,237,0.4)'; cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
  });

  // Counter animation
  function animateCounters() {
    document.querySelectorAll('[data-target]').forEach(el => {
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 40;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + (el.closest('.stat-item').querySelector('.stat-text').textContent.includes('%') ? '%' : '+');
      }, 40);
    });
  }
  setTimeout(animateCounters, 1200);

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || entry.target.style.getPropertyValue('--delay') || '0';
        const ms = typeof delay === 'string' && delay.endsWith('s') ? parseFloat(delay)*1000 : parseFloat(delay)||0;
        setTimeout(() => entry.target.classList.add('visible'), ms);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-card, .proj-card, .exp-item').forEach(el => observer.observe(el));

  // Stagger skill cards
  document.querySelectorAll('.skill-card').forEach((el, i) => el.style.setProperty('--delay', (i * 0.1)+'s'));