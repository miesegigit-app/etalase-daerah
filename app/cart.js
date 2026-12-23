/**
 * Shopping Cart & Multi-Store WhatsApp Checkout Module
 */
import { saveAppData } from './storage.js';
import { showToast, openModal, closeModal } from './ui.js';
import { animateOdometer } from './animations.js';

export function addToCart(state, store, product) {
  const existing = state.cart.find((item) => item.productId === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image || '',
      storeName: store.name,
      storeWa: store.wa,
      qty: 1
    });
  }
  saveAppData(state);
  updateCartBadge(state.cart);
  showToast(`${product.name} masuk keranjang!`, 'success');
}

export function updateCartBadge(cart) {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  animateOdometer(badge, totalQty);
  badge.classList.toggle('pulse', totalQty > 0);
}

export function renderCartModal(state) {
  const listEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!listEl || !totalEl) return;

  if (state.cart.length === 0) {
    listEl.innerHTML = '<p class="empty-state">Keranjang belanja masih kosong.</p>';
    totalEl.textContent = 'Rp 0';
    openModal('cart-modal');
    return;
  }

  const groups = {};
  let grandTotal = 0;

  state.cart.forEach((item, idx) => {
    const key = item.storeWa || item.storeName;
    if (!groups[key]) {
      groups[key] = { storeName: item.storeName, storeWa: item.storeWa, items: [], subtotal: 0 };
    }
    const sub = item.price * item.qty;
    groups[key].items.push({ ...item, idx });
    groups[key].subtotal += sub;
    grandTotal += sub;
  });

  listEl.innerHTML = Object.values(groups)
    .map(
      (g) => `
      <div class="cart-store-group">
        <div class="cart-store-head">
          <strong>${g.storeName}</strong>
          <span>Subtotal: Rp ${g.subtotal.toLocaleString('id-ID')}</span>
        </div>
        ${g.items
          .map(
            (item) => `
          <div class="cart-row">
            <div>
              <strong>${item.name}</strong>
              <div class="cart-sub">Rp ${item.price.toLocaleString('id-ID')}</div>
            </div>
            <div class="cart-actions">
              <button class="qty-btn" data-action="dec" data-idx="${item.idx}">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-idx="${item.idx}">+</button>
            </div>
          </div>
        `
          )
          .join('')}
        <button class="btn-checkout btn-store-wa magnetic-btn" data-wa="${g.storeWa}">
          Pesan ke ${g.storeName} via WhatsApp
        </button>
      </div>
    `
    )
    .join('');

  totalEl.textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;

  listEl.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (btn.dataset.action === 'inc') {
        state.cart[idx].qty += 1;
      } else {
        state.cart[idx].qty -= 1;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      }
      saveAppData(state);
      updateCartBadge(state.cart);
      renderCartModal(state);
    });
  });

  listEl.querySelectorAll('.btn-store-wa').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetGroup = groups[btn.dataset.wa];
      if (targetGroup) checkoutStoreWhatsApp(targetGroup);
    });
  });

  openModal('cart-modal');
}

function checkoutStoreWhatsApp(group) {
  const lines = group.items.map(
    (item) => `• ${item.name} (${item.qty}x) = Rp ${(item.price * item.qty).toLocaleString('id-ID')}`
  );
  const text = encodeURIComponent(
    `Halo ${group.storeName}, saya ingin memesan:\n\n${lines.join('\n')}\n\nTotal: Rp ${group.subtotal.toLocaleString('id-ID')}`
  );
  closeModal('cart-modal');
  window.open(`https://wa.me/${group.storeWa}?text=${text}`, '_blank');
}

export function checkoutWhatsApp(state) {
  if (state.cart.length === 0) showToast('Keranjang masih kosong!', 'info');
}
