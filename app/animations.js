/**
 * Mind-Blowing Animation Engine
 * 1. 3D Tilt Cards dengan Dynamic Specular Glare
 * 2. Magnetic Buttons
 * 3. Staggered Entrance Reveal
 */

export function attach3DTilt(selector = '.tilt-card') {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';

    const glare = document.createElement('div');
    glare.className = 'card-glare';
    card.appendChild(glare);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.28), transparent 65%)`;
      glare.style.opacity = '1';

      const cover = card.querySelector('.store-cover');
      if (cover) {
        const px = ((x - centerX) / centerX) * -10;
        const py = ((y - centerY) / centerY) * -10;
        cover.style.transform = `scale(1.08) translate(${px}px, ${py}px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      glare.style.opacity = '0';
      const cover = card.querySelector('.store-cover');
      if (cover) cover.style.transform = 'scale(1) translate(0px, 0px)';
    });
  });
}

export function attachMagneticButtons(selector = '.magnetic-btn') {
  document.querySelectorAll(selector).forEach((btn) => {
    if (btn.dataset.magBound) return;
    btn.dataset.magBound = 'true';

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

export function staggerReveal(selector = '.reveal-item') {
  const items = document.querySelectorAll(selector);
  items.forEach((el, idx) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px) scale(0.96)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0) scale(1)';
    }, idx * 75);
  });
}

export function initCursorSpotlight() {
  if (document.getElementById('cursor-spotlight')) return;
  const spot = document.createElement('div');
  spot.id = 'cursor-spotlight';
  document.body.appendChild(spot);

  window.addEventListener('mousemove', (e) => {
    spot.style.transform = `translate(${e.clientX - 180}px, ${e.clientY - 180}px)`;
    spot.style.opacity = '1';
  });

  window.addEventListener('mouseleave', () => {
    spot.style.opacity = '0';
  });
}

export function triggerSparkleBurst(x, y) {
  const colors = [
    getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#0ea5e9',
    getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f59e0b',
    '#ffffff'
  ];

  for (let i = 0; i < 18; i++) {
    const spark = document.createElement('div');
    spark.className = 'sparkle-particle';
    const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
    const velocity = 45 + Math.random() * 65;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;

    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.background = colors[i % colors.length];
    spark.style.setProperty('--tx', `${tx}px`);
    spark.style.setProperty('--ty', `${ty}px`);

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 650);
  }
}

export function flyToCart(sourceEl, imageUrl, targetEl) {
  if (!sourceEl || !targetEl) return;
  const sRect = sourceEl.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();

  const startX = sRect.left + sRect.width / 2 - 24;
  const startY = sRect.top + sRect.height / 2 - 24;
  const endX = tRect.left + tRect.width / 2 - 24;
  const endY = tRect.top + tRect.height / 2 - 24;

  const flyer = document.createElement('img');
  flyer.src = imageUrl;
  flyer.className = 'fly-to-cart-img';
  flyer.style.transition = 'none';
  flyer.style.left = `${startX}px`;
  flyer.style.top = `${startY}px`;
  document.body.appendChild(flyer);

  const duration = 1800;
  const startTime = performance.now();

  function step(now) {
    const rawT = Math.min(1, (now - startTime) / duration);
    // Smooth ease-in-out: lembut saat mulai dan lembut saat mendarat
    const ease = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

    const curX = (endX - startX) * ease;
    const arcLift = Math.sin(rawT * Math.PI) * -130;
    const curY = (endY - startY) * ease + arcLift;

    const scale = 1 - 0.72 * ease;
    const rotate = Math.sin(rawT * Math.PI) * 20;
    const opacity = rawT > 0.85 ? 1 - (rawT - 0.85) / 0.15 : 1;

    flyer.style.transform = `translate(${curX}px, ${curY}px) scale(${scale}) rotate(${rotate}deg)`;
    flyer.style.opacity = `${opacity}`;

    if (rawT < 1) {
      requestAnimationFrame(step);
    } else {
      flyer.remove();
      targetEl.classList.remove('cart-bounce');
      void targetEl.offsetWidth;
      targetEl.classList.add('cart-bounce');
    }
  }

  requestAnimationFrame(step);
}

export function initScrollVelocitySkew(selector = '.catalog-grid') {
  const target = document.querySelector(selector);
  if (!target) return;

  let lastY = window.scrollY;
  let currentSkew = 0;

  function update() {
    const newY = window.scrollY;
    const delta = newY - lastY;
    lastY = newY;

    const targetSkew = Math.max(-4, Math.min(4, delta * 0.14));
    currentSkew += (targetSkew - currentSkew) * 0.16;

    if (Math.abs(currentSkew) > 0.02) {
      target.style.transform = `skewY(${currentSkew.toFixed(2)}deg)`;
    } else {
      target.style.transform = 'skewY(0deg)';
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

export function triggerCircularReveal(originEl, color) {
  const overlay = document.createElement('div');
  overlay.className = 'circular-reveal-overlay';
  const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: 40, width: 0, height: 0 };
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  overlay.style.background = color || 'var(--primary)';
  overlay.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
  document.body.appendChild(overlay);

  const maxRadius = Math.hypot(window.innerWidth, window.innerHeight);
  requestAnimationFrame(() => {
    overlay.style.clipPath = `circle(${maxRadius}px at ${cx}px ${cy}px)`;
    overlay.style.opacity = '0';
  });

  setTimeout(() => overlay.remove(), 750);
}

export function animateKineticText(el) {
  if (!el) return;
  el.classList.remove('kinetic-reveal');
  void el.offsetWidth;
  el.classList.add('kinetic-reveal');
}

export function animateOdometer(badgeEl, newValue) {
  if (!badgeEl) return;
  const oldVal = badgeEl.textContent;
  if (oldVal === String(newValue)) return;

  badgeEl.classList.remove('odometer-roll');
  void badgeEl.offsetWidth;
  badgeEl.textContent = newValue;
  badgeEl.classList.add('odometer-roll');
}

let lastFlipSource = null;

export function flipOpenModal(sourceEl, modalId) {
  const modal = document.getElementById(modalId);
  const card = modal?.querySelector('.modal-card');
  if (!modal || !card) return;

  lastFlipSource = sourceEl;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (!sourceEl) return;
  const sRect = sourceEl.getBoundingClientRect();
  const cRect = card.getBoundingClientRect();
  if (sRect.bottom < 0 || sRect.top > window.innerHeight) return;

  const dx = sRect.left + sRect.width / 2 - (cRect.left + cRect.width / 2);
  const dy = sRect.top + sRect.height / 2 - (cRect.top + cRect.height / 2);
  const sx = Math.max(0.25, sRect.width / cRect.width);
  const sy = Math.max(0.25, sRect.height / cRect.height);

  card.style.transition = 'none';
  card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
  card.style.opacity = '0.4';

  requestAnimationFrame(() => {
    card.style.transition = 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease';
    card.style.transform = 'translate(0, 0) scale(1, 1)';
    card.style.opacity = '1';
  });
}

export function flipCloseModal(modalId) {
  const modal = document.getElementById(modalId);
  const card = modal?.querySelector('.modal-card');
  if (!modal || !card) return;

  if (lastFlipSource) {
    const sRect = lastFlipSource.getBoundingClientRect();
    const cRect = card.getBoundingClientRect();
    if (sRect.bottom >= 0 && sRect.top <= window.innerHeight) {
      const dx = sRect.left + sRect.width / 2 - (cRect.left + cRect.width / 2);
      const dy = sRect.top + sRect.height / 2 - (cRect.top + cRect.height / 2);
      card.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease';
      card.style.transform = `translate(${dx}px, ${dy}px) scale(0.35)`;
      card.style.opacity = '0';
      setTimeout(() => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        card.style.transform = '';
        card.style.opacity = '';
        lastFlipSource = null;
      }, 320);
      return;
    }
  }

  modal.classList.remove('active');
  document.body.style.overflow = '';
  lastFlipSource = null;
}
