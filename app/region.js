/**
 * Region & Multi-Kabupaten Theme Switcher Module
 */
import { KABUPATEN_PRESETS } from './config.js';
import { showToast } from './ui.js';
import { triggerCircularReveal, animateKineticText } from './animations.js';

export function applyKabupatenTheme(kabId, isUserSwitch = false) {
  const preset = KABUPATEN_PRESETS[kabId] || KABUPATEN_PRESETS.pemalang;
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
