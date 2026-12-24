/**
 * Region & Multi-Kabupaten Theme Switcher Module
 */
import { KABUPATEN_PRESETS } from './config.js';
import { showToast } from './ui.js';
import { triggerCircularReveal, animateKineticText } from './animations.js';

export function applyKabupatenTheme(kabId, isUserSwitch = false, customName = null) {
  const preset = KABUPATEN_PRESETS[kabId] || {
    ...KABUPATEN_PRESETS.pemalang,
    id: kabId,
    name: customName || kabId,
    appName: `Etalase ${customName || kabId}`,
    tagline: `Bangga Produk & UMKM Lokal ${customName || kabId}`
  };
  const root = document.documentElement;

  if (isUserSwitch) {
    triggerCircularReveal(document.getElementById('kabupaten-switcher'), preset.primary);
  }

  root.style.setProperty('--primary', preset.primary);
  root.style.setProperty('--secondary', preset.secondary);
  root.style.setProperty('--accent', preset.accent);

  const titleEl = document.getElementById('app-title');
  const taglineEl = document.getElementById('app-tagline');
  if (titleEl) {
    titleEl.textContent = preset.appName;
    animateKineticText(titleEl);
  }
  if (taglineEl) taglineEl.textContent = preset.tagline;

  populateKecamatan(preset.kecamatan);
  showToast(`Menampilkan ${preset.name}`, 'success');
  return preset;
}

export function populateKecamatan(kecamatanMap) {
  const kecSelect = document.getElementById('filter-kecamatan');
  const desaSelect = document.getElementById('filter-desa');
  if (!kecSelect || !desaSelect) return;

  kecSelect.innerHTML = '<option value="all">Semua Kecamatan</option>';
  Object.keys(kecamatanMap).forEach((kec) => {
    const opt = document.createElement('option');
    opt.value = kec;
    opt.textContent = `Kec. ${kec}`;
    kecSelect.appendChild(opt);
  });

  desaSelect.innerHTML = '<option value="all">Semua Desa</option>';
  desaSelect.disabled = true;
}

export function updateDesaOptions(kabId, selectedKec) {
  const desaSelect = document.getElementById('filter-desa');
  if (!desaSelect) return;

  const preset = KABUPATEN_PRESETS[kabId] || KABUPATEN_PRESETS.pemalang;
  desaSelect.innerHTML = '<option value="all">Semua Desa</option>';

  if (selectedKec === 'all' || !preset.kecamatan[selectedKec]) {
    desaSelect.disabled = true;
    return;
  }

  desaSelect.disabled = false;
  preset.kecamatan[selectedKec].forEach((desa) => {
    const opt = document.createElement('option');
    opt.value = desa;
    opt.textContent = desa;
    desaSelect.appendChild(opt);
  });
}


const API_BASE = 'https://www.emsifa.com/api-wilayah-indonesia/api';

export async function initIndonesiaRegionGate(onSelectRegion) {
  const provSelect = document.getElementById('gate-province');
  const searchInput = document.getElementById('gate-search');
  const listEl = document.getElementById('gate-options');
  if (!provSelect || !searchInput || !listEl) return;

  let allRegencies = [];
  listEl.innerHTML = '<div class="gate-loading">Memuat seluruh Kabupaten/Kota di Indonesia...</div>';

  try {
    const provRes = await fetch(`${API_BASE}/provinces.json`);
    const provinces = await provRes.json();

    provinces.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      provSelect.appendChild(opt);
    });

    const regArrays = await Promise.all(
      provinces.map((p) =>
        fetch(`${API_BASE}/regencies/${p.id}.json`)
          .then((r) => r.json())
          .then((items) => items.map((item) => ({ ...item, provinceName: p.name })))
          .catch(() => [])
      )
    );
    allRegencies = regArrays.flat();
  } catch {
    allRegencies = [
      { id: 'pemalang', name: 'KABUPATEN PEMALANG', provinceName: 'JAWA TENGAH' },
      { id: 'pekalongan', name: 'KABUPATEN PEKALONGAN', provinceName: 'JAWA TENGAH' },
      { id: 'tegal', name: 'KABUPATEN TEGAL', provinceName: 'JAWA TENGAH' }
    ];
  }

  function renderList() {
    const provId = provSelect.value;
    const q = searchInput.value.trim().toLowerCase();

    const filtered = allRegencies.filter((r) => {
      if (provId !== 'all' && r.province_id !== provId) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.provinceName.toLowerCase().includes(q)) return false;
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="gate-loading">Kabupaten/Kota tidak ditemukan.</div>';
      return;
    }

    listEl.innerHTML = filtered
      .slice(0, 60)
      .map(
        (r) => `
        <button class="gate-btn" data-name="${r.name}">
          <strong>${r.name}</strong>
          <span>${r.provinceName}</span>
        </button>
      `
      )
      .join('');

    listEl.querySelectorAll('.gate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rawName = btn.dataset.name;
        const lower = rawName.toLowerCase();
        const presetId = lower.includes('pemalang')
          ? 'pemalang'
          : lower.includes('pekalongan')
            ? 'pekalongan'
            : lower.includes('tegal')
              ? 'tegal'
              : rawName;
        onSelectRegion(presetId, rawName);
      });
    });
  }

  provSelect.addEventListener('change', renderList);
  searchInput.addEventListener('input', renderList);
  renderList();
}
