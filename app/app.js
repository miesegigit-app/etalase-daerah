/**
 * Main Application Entry Point
 * Menghubungkan seluruh modul fitur dalam satu alur yang bersih.
 */
import { loadAppData } from './storage.js';
import { initParticles } from './particles.js';
import { initCursorSpotlight, triggerSparkleBurst } from './animations.js';
import { applyKabupatenTheme, updateDesaOptions } from './region.js';
import { renderNichePills, renderCatalog } from './catalog.js';
import { updateCartBadge, renderCartModal, checkoutWhatsApp } from './cart.js';
import { closeModal } from './ui.js';
import { initPromoPopup } from './promo.js';
import { playBrandJingle } from './audio.js';

const REGION_KEY = 'etalase_selected_kabupaten';
const state = loadAppData();
const savedKab = localStorage.getItem(REGION_KEY);
const filters = {
  kabupaten: savedKab || 'pemalang',
  niche: 'all',
  kecamatan: 'all',
  desa: 'all',
  search: ''
};

function refreshCatalog() {
  renderCatalog(state, filters);
}

function enterAppWithRegion(kabId, isUserSwitch = false) {
  filters.kabupaten = kabId;
  filters.kecamatan = 'all';
  filters.desa = 'all';
  localStorage.setItem(REGION_KEY, kabId);

  const gate = document.getElementById('region-gate');
  const mainApp = document.getElementById('main-app');
  if (gate) gate.style.display = 'none';
  if (mainApp) mainApp.style.display = '';

  const preset = applyKabupatenTheme(kabId, isUserSwitch);
  const labelEl = document.getElementById('active-region-label');
  if (labelEl && preset) labelEl.textContent = preset.name;

  refreshCatalog();
}

function handleNicheSelect(selectedNiche) {
  filters.niche = selectedNiche;
  renderNichePills(filters.niche, handleNicheSelect);
  refreshCatalog();
}

document.addEventListener('DOMContentLoaded', () => {
  initParticles('bg-canvas');
  initCursorSpotlight();
  updateCartBadge(state.cart);
  renderNichePills(filters.niche, handleNicheSelect);

  const gate = document.getElementById('region-gate');
  const mainApp = document.getElementById('main-app');

  if (!savedKab) {
    if (gate) gate.style.display = 'grid';
    if (mainApp) mainApp.style.display = 'none';
  } else {
    enterAppWithRegion(savedKab, false);
  }

  document.querySelectorAll('.gate-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      enterAppWithRegion(btn.dataset.kab, true);
    });
  });

  document.getElementById('btn-exit-region')?.addEventListener('click', () => {
    localStorage.removeItem(REGION_KEY);
    if (mainApp) mainApp.style.display = 'none';
    if (gate) gate.style.display = 'grid';
  });

  const kecSelect = document.getElementById('filter-kecamatan');
  kecSelect?.addEventListener('change', (e) => {
    filters.kecamatan = e.target.value;
    filters.desa = 'all';
    updateDesaOptions(filters.kabupaten, filters.kecamatan);
    refreshCatalog();
  });

  const desaSelect = document.getElementById('filter-desa');
  desaSelect?.addEventListener('change', (e) => {
    filters.desa = e.target.value;
    refreshCatalog();
  });

  const searchInput = document.getElementById('search-input');
  searchInput?.addEventListener('input', (e) => {
    filters.search = e.target.value.trim();
    refreshCatalog();
  });

  document.getElementById('btn-open-cart')?.addEventListener('click', () => renderCartModal(state));
  document.getElementById('btn-checkout-wa')?.addEventListener('click', () => checkoutWhatsApp(state));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  if (window.lucide) window.lucide.createIcons();
  initPromoPopup();

  document.getElementById('btn-play-jingle')?.addEventListener('click', () => {
    playBrandJingle();
  });

  // Putar jingle otomatis saat interaksi pertama pengguna (aturan autoplay browser)
  const playOnce = () => {
    playBrandJingle();
    window.removeEventListener('pointerdown', playOnce);
  };
  window.addEventListener('pointerdown', playOnce, { once: true });

  const backToTopBtn = document.getElementById('btn-back-to-top');
  const cartBtn = document.getElementById('btn-open-cart');
  const progressCircle = document.getElementById('scroll-progress-circle');
  const circumference = 2 * Math.PI * 23;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;

    if (progressCircle) {
      progressCircle.style.strokeDashoffset = circumference * (1 - progress);
    }
    backToTopBtn?.classList.toggle('visible', scrollTop > 260);
    cartBtn?.classList.toggle('floating-bottom', window.innerWidth <= 680 && scrollTop > 200);
  });

  backToTopBtn?.addEventListener('click', (e) => {
    triggerSparkleBurst(e.clientX, e.clientY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
