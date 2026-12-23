/**
 * Relevant Offline-Ready Artwork Generator (SVG Data URIs)
 * Menjamin gambar selalu tampil instan, tajam, dan relevan tanpa bergantung pada server eksternal.
 */
function svgUri(svg) {
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg.trim())))}`;
}

function escXml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function makeArtwork(title, subtitle, c1, c2, shape = 'pineapple') {
  const shapes = {
    pineapple: `<circle cx="300" cy="190" r="85" fill="rgba(255,255,255,0.14)"/><path d="M300 95 L320 135 L280 135 Z" fill="#22c55e"/><ellipse cx="300" cy="200" rx="46" ry="62" fill="#f59e0b"/>`,
    batik: `<circle cx="300" cy="190" r="95" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="6" stroke-dasharray="12 8"/><rect x="235" y="125" width="130" height="130" rx="22" transform="rotate(45 300 190)" fill="rgba(255,255,255,0.18)"/>`,
    culinary: `<circle cx="300" cy="195" r="80" fill="rgba(255,255,255,0.16)"/><path d="M235 195 Q300 260 365 195 Z" fill="#f8fafc" opacity="0.9"/><circle cx="285" cy="175" r="14" fill="#ef4444"/><circle cx="318" cy="178" r="12" fill="#f59e0b"/>`,
    craft: `<rect x="220" y="115" width="160" height="150" rx="24" fill="rgba(255,255,255,0.14)"/><path d="M240 155 H360 M240 190 H360 M240 225 H360" stroke="rgba(255,255,255,0.45)" stroke-width="8" stroke-linecap="round"/>`,
    tea: `<circle cx="300" cy="190" r="82" fill="rgba(255,255,255,0.15)"/><rect x="255" y="155" width="90" height="75" rx="18" fill="#d97706"/><path d="M345 170 Q375 185 345 210" fill="none" stroke="#d97706" stroke-width="10"/>`
  };

  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#g)"/>
      ${shapes[shape] || shapes.craft}
      <text x="30" y="325" fill="#ffffff" font-family="system-ui, sans-serif" font-size="26" font-weight="700">${escXml(title)}</text>
      <text x="30" y="352" fill="rgba(255,255,255,0.8)" font-family="system-ui, sans-serif" font-size="16">${escXml(subtitle)}</text>
    </svg>
  `);
}
