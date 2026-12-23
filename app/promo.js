/**
 * Rotating Surprise Promo Pop-up Module
 * Menampilkan promo bergantian saat pertama kali berkunjung dan berkala saat scroll.
 */
import { triggerSparkleBurst } from './animations.js';
import { showToast } from './ui.js';

const PROMO_ASSETS = [
  { img: './assets/promo/promo-1.png', msg: 'Mega Promo Diskon s/d 80% berhasil diklaim!' },
  { img: './assets/promo/promo-2.png', msg: 'Voucher Gratis Ongkir Rp 0 siap digunakan!' },
  { img: './assets/promo/promo-3.png', msg: 'Flash Sale Serba Rp 10.000 aktif!' },
  { img: './assets/promo/promo-4.png', msg: 'Koin Harian berhasil diklaim!' }
];

let promoIndex = 0;
let lastShownAt = 0;

export function initPromoPopup() {
  const modal = document.getElementById('promo-modal');
  const imgEl = document.getElementById('promo-img');
  const closeBtn = document.getElementById('promo-close');
  if (!modal || !imgEl || !closeBtn) return;

  function showNextPromo() {
    if (modal.classList.contains('active')) return;
    const item = PROMO_ASSETS[promoIndex % PROMO_ASSETS.length];
    promoIndex += 1;
    lastShownAt = Date.now();

    imgEl.src = item.img;
    modal.classList.add('active');

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    triggerSparkleBurst(cx, cy);
    setTimeout(() => triggerSparkleBurst(cx - 80, cy - 60), 180);
    setTimeout(() => triggerSparkleBurst(cx + 80, cy - 60), 320);
  }

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  imgEl.addEventListener('click', (e) => {
    const current = PROMO_ASSETS[(promoIndex - 1 + PROMO_ASSETS.length) % PROMO_ASSETS.length];
    triggerSparkleBurst(e.clientX, e.clientY);
    showToast(current.msg, 'success');
    modal.classList.remove('active');
  });

  // Muncul pertama kali setelah 1.8 detik
  setTimeout(showNextPromo, 1800);

  // Muncul bergantian setiap 90 detik saat pengguna aktif scroll
  window.addEventListener('scroll', () => {
    if (Date.now() - lastShownAt > 90000) {
      showNextPromo();
    }
  });
}
