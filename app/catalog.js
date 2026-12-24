/**
 * Catalog & Store Detail Module
 */
import { NICHES } from './config.js';
import { attach3DTilt, attachMagneticButtons, staggerReveal, triggerSparkleBurst, flyToCart, flipOpenModal } from './animations.js';
import { makeArtwork } from './media.js';
import { playCartChime } from './audio.js';
import { addToCart } from './cart.js';
import { openModal } from './ui.js';

export function renderNichePills(activeNiche, onSelect) {
  const container = document.getElementById('niche-pills');
  if (!container) return;

  if (!container.querySelector('.niche-indicator')) {
    container.innerHTML = `<div class="niche-indicator"></div>` + NICHES.map(
      (n) => `
        <button class="niche-pill magnetic-btn ${n.id === activeNiche ? 'active' : ''}" data-niche="${n.id}">
          <img class="niche-img" src="${n.img}" alt="${n.label}" /> ${n.label}
        </button>
      `
    ).join('');
    container.querySelectorAll('.niche-pill').forEach((btn) => {
      btn.addEventListener('click', () => onSelect(btn.dataset.niche));
    });
    if (window.lucide) window.lucide.createIcons();
    attachMagneticButtons('.niche-pill');
  } else {
    container.querySelectorAll('.niche-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.niche === activeNiche);
    });
  }

  requestAnimationFrame(() => {
    const activeBtn = container.querySelector('.niche-pill.active');
    const indicator = container.querySelector('.niche-indicator');
    if (activeBtn && indicator) {
      indicator.style.width = `${activeBtn.offsetWidth}px`;
      indicator.style.height = `${activeBtn.offsetHeight}px`;
      indicator.style.left = `${activeBtn.offsetLeft}px`;
      indicator.style.top = `${activeBtn.offsetTop}px`;
    }
  });
}

const PAGE_SIZE = 4;
let currentFiltered = [];
let renderedCount = 0;
let scrollObserver = null;

export function renderCatalog(state, filters) {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const hasRegionStores = state.stores.some((s) => s.kabupaten === filters.kabupaten);
  currentFiltered = state.stores.filter((s) => {
    if (hasRegionStores && s.kabupaten !== filters.kabupaten) return false;
    if (filters.niche !== 'all' && s.niche !== filters.niche) return false;
    if (filters.kecamatan !== 'all' && s.kecamatan !== filters.kecamatan) return false;
    if (filters.desa !== 'all' && s.desa !== filters.desa) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchStore = s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
      const matchProd = s.products.some((p) => p.name.toLowerCase().includes(q));
      if (!matchStore && !matchProd) return false;
    }
    return true;
  });

  renderShowcaseRail(state, filters.kabupaten);

  grid.innerHTML = '';
  renderedCount = 0;

  if (currentFiltered.length === 0) {
    grid.innerHTML = `
      <div class="empty-card reveal-item">
        <div class="empty-icon"><i data-lucide="search-x" class="icon-lg"></i></div>
        <h3>Belum ada UMKM di filter ini</h3>
        <p>Coba ubah kecamatan atau kata kunci pencarian Anda.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    staggerReveal('.reveal-item');
    updateSentinel(false);
    return;
  }

  grid.innerHTML = Array.from({ length: PAGE_SIZE }, () => `
    <div class="skeleton-card">
      <div class="skeleton-shimmer skeleton-img"></div>
      <div class="skeleton-shimmer skeleton-line short"></div>
      <div class="skeleton-shimmer skeleton-line"></div>
    </div>
  `).join('');

  setTimeout(() => {
    grid.innerHTML = '';
    appendNextBatch(state);
    setupInfiniteScroll(state);
  }, 260);
}

function appendNextBatch(state) {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const nextItems = [];
  for (let i = 0; i < PAGE_SIZE; i++) {
    nextItems.push(currentFiltered[(renderedCount + i) % currentFiltered.length]);
  }

  const fragment = document.createDocumentFragment();
  nextItems.forEach((store) => {
    const fallbackImg = makeArtwork(store.name, store.niche, '#0ea5e9', '#1d4ed8', 'culinary');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <article class="store-card tilt-card reveal-item" data-store-id="${store.id}">
        <div class="store-cover-wrap">
          <img class="store-cover" src="${store.image}" alt="${store.name}" loading="lazy" />
          <div class="store-badge">${store.badge}</div>
        </div>
        <div class="store-header">
          <div>
            <span class="store-niche">${store.name}</span>
            <h3 class="store-name">${store.products[0]?.name || store.name}</h3>
            <p class="store-loc"><i data-lucide="map-pin" class="icon-xs"></i> ${store.desa}, Kec. ${store.kecamatan}</p>
          </div>
        </div>
        <p class="store-desc">${store.description}</p>
        <div class="store-footer">
          <span class="store-rating"><i data-lucide="star" class="icon-xs star-fill"></i> ${store.rating}</span>
          <button class="btn-detail magnetic-btn" data-store-id="${store.id}">Lihat Produk <i data-lucide="arrow-right" class="icon-xs"></i></button>
        </div>
      </article>
    `;
    const card = wrapper.firstElementChild;
    const imgEl = card.querySelector('.store-cover');
    if (imgEl) imgEl.onerror = () => { imgEl.src = fallbackImg; };
    card.addEventListener('click', () => {
      const wasOpen = card.classList.contains('desc-open');
      grid.querySelectorAll('.store-card.desc-open').forEach((other) => {
        other.classList.remove('desc-open');
      });
      if (!wasOpen) card.classList.add('desc-open');
    });
    card.querySelector('.btn-detail').addEventListener('click', (e) => {
      e.stopPropagation();
      openStoreModal(state, store, card);
    });
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  renderedCount += nextItems.length;

  attach3DTilt('.tilt-card');
  attachMagneticButtons('.magnetic-btn');
  staggerReveal('.reveal-item:not([data-revealed="true"])');
  grid.querySelectorAll('.reveal-item').forEach((el) => (el.dataset.revealed = 'true'));
  if (window.lucide) window.lucide.createIcons();

  updateSentinel(true);
}

function setupInfiniteScroll(state) {
  const sentinel = document.getElementById('scroll-sentinel');
  if (!sentinel) return;
  if (scrollObserver) scrollObserver.disconnect();

  const tryLoadMore = () => {
    if (currentFiltered.length === 0) return;
    const rect = sentinel.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 180) {
      appendNextBatch(state);
    }
  };

  scrollObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) tryLoadMore();
    },
    { rootMargin: '180px' }
  );
  scrollObserver.observe(sentinel);

  window.onscroll = tryLoadMore;
}

function updateSentinel(hasMore) {
  const sentinel = document.getElementById('scroll-sentinel');
  if (!sentinel) return;
  sentinel.innerHTML = hasMore
    ? '<span class="scroll-hint">Memuat UMKM lainnya...</span>'
    : currentFiltered.length > 0
      ? '<span class="scroll-hint">Semua UMKM telah ditampilkan</span>'
      : '';
}

function openStoreModal(state, store, sourceEl = null) {
  const titleEl = document.getElementById('modal-store-name');
  const locEl = document.getElementById('modal-store-loc');
  const prodEl = document.getElementById('modal-store-products');
  if (!titleEl || !locEl || !prodEl) return;

  titleEl.textContent = store.name;
  locEl.innerHTML = `<i data-lucide="map-pin" class="icon-xs"></i> ${store.desa}, Kec. ${store.kecamatan} • <i data-lucide="star" class="icon-xs star-fill"></i> ${store.rating}`;
  prodEl.innerHTML = store.products
    .map(
      (p) => `
      <div class="product-row">
        <div class="product-info">
          <img class="product-thumb" src="${p.image}" alt="${p.name}" loading="lazy" />
          <div>
            <strong>${p.name}</strong>
            <div class="product-price">Rp ${p.price.toLocaleString('id-ID')}</div>
          </div>
        </div>
        <button class="btn-add-cart magnetic-btn" data-pid="${p.id}">+ Keranjang</button>
      </div>
    `
    )
    .join('');

  prodEl.querySelectorAll('.product-thumb').forEach((img, idx) => {
    const p = store.products[idx];
    if (p) img.onerror = () => { img.src = makeArtwork(p.name, store.name, '#4f46e5', '#0ea5e9', 'craft'); };
  });

  prodEl.querySelectorAll('.btn-add-cart').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const prod = store.products.find((p) => p.id === btn.dataset.pid);
      if (prod) {
        playCartChime();
        triggerSparkleBurst(e.clientX, e.clientY);
        flyToCart(btn, prod.image, document.getElementById('btn-open-cart'));
        addToCart(state, store, prod);
      }
    });
  });

  const visitBtn = document.getElementById('btn-visit-store');
  if (visitBtn) {
    visitBtn.onclick = () => {
      const msg = encodeURIComponent(`Halo ${store.name}, saya melihat etalase toko Anda di Etalase Daerah.`);
      window.open(`https://wa.me/${store.wa}?text=${msg}`, '_blank');
    };
  }

  attachMagneticButtons('.btn-add-cart');
  if (window.lucide) window.lucide.createIcons();
  flipOpenModal(sourceEl, 'store-modal');
}

function renderShowcaseRail(state, kabupaten) {
  const rail = document.getElementById('showcase-rail');
  const section = document.getElementById('showcase-section');
  if (!rail || !section) return;

  const featured = state.stores.filter((s) => s.kabupaten === kabupaten && s.rating >= 4.8);
  if (featured.length === 0) {
    section.style.display = 'none';
    return;
  }
  section.style.display = 'block';

  rail.innerHTML = featured
    .map(
      (s) => `
      <div class="rail-card" data-store-id="${s.id}" tabindex="0">
        <img class="rail-img" src="${s.image}" alt="${s.name}" loading="lazy" />
        <div class="rail-info">
          <span class="rail-badge">${s.badge}</span>
          <h4>${s.name}</h4>
          <p><i data-lucide="star" class="icon-xs star-fill"></i> ${s.rating} • ${s.kecamatan}</p>
        </div>
      </div>
    `
    )
    .join('');

  rail.querySelectorAll('.rail-card').forEach((card, idx) => {
    const store = featured[idx];
    const img = card.querySelector('.rail-img');
    if (img && store) {
      img.onerror = () => { img.src = makeArtwork(store.name, store.niche, '#0ea5e9', '#4f46e5', 'culinary'); };
    }
    card.addEventListener('click', () => {
      if (store) openStoreModal(state, store, card);
    });
  });
}
