/**
 * Multi-Kabupaten White-Label Configuration
 * Memungkinkan satu aplikasi digunakan oleh berbagai kabupaten dengan identitas masing-masing.
 */
export const KABUPATEN_PRESETS = {
  pemalang: {
    id: 'pemalang',
    name: 'Kabupaten Pemalang',
    appName: 'Etalase Pemalang',
    tagline: 'Bangga Produk & UMKM Lokal Pemalang',
    primary: '#0ea5e9',
    secondary: '#6366f1',
    accent: '#f59e0b',
    kecamatan: {
      Pemalang: ['Mulyoharjo', 'Pelutan', 'Kebondalem', 'Bojongbata', 'Sugihwaras'],
      Taman: ['Beji', 'Pedurungan', 'Taman', 'Wanarejan', 'Cibelok'],
      Comal: ['Purwoharjo', 'Kauman', 'Sidorejo', 'Gandu', 'Ambokembang'],
      Petarukan: ['Petarukan', 'Kalirandu', 'Serang', 'Kendaldoyong'],
      Randudongkal: ['Randudongkal', 'Semingkir', 'Penusupan', 'Kecepit']
    }
  },
  pekalongan: {
    id: 'pekalongan',
    name: 'Kabupaten Pekalongan',
    appName: 'Etalase Pekalongan',
    tagline: 'Karya Batik & UMKM Kota Santri',
    primary: '#10b981',
    secondary: '#059669',
    accent: '#fbbf24',
    kecamatan: {
      Kajen: ['Kajen', 'Nyamok', 'Tanjungsari', 'Sinangoh'],
      Kedungwuni: ['Kedungwuni', 'Pekajangan', 'Ambokembang', 'Tosaran'],
      Wiradesa: ['Wiradesa', 'Bener', 'Gumawang', 'Kemplong']
    }
  },
  tegal: {
    id: 'tegal',
    name: 'Kabupaten Tegal',
    appName: 'Etalase Tegal',
    tagline: 'Pesona Kuliner & Industri Kreatif Slawi',
    primary: '#f43f5e',
    secondary: '#e11d48',
    accent: '#fb923c',
    kecamatan: {
      Slawi: ['Slawi Wetan', 'Slawi Kulon', 'Procot', 'Kudaile'],
      Adiwerna: ['Adiwerna', 'Banjaran', 'Tembok Banjaran', 'Pesarean'],
      Talang: ['Talang', 'Bengle', 'Pesayangan', 'Kaladawa']
    }
  }
};

export const NICHES = [
  { id: 'all', label: 'Semua', icon: 'sparkles', img: './assets/hero/hero-basket.png' },
  { id: 'Kuliner', label: 'Kuliner', icon: 'utensils', img: './assets/categories/cat-kuliner.png' },
  { id: 'Fashion', label: 'Fashion & Batik', icon: 'shirt', img: './assets/categories/cat-fashion.png' },
  { id: 'Kriya', label: 'Kerajinan', icon: 'palette', img: './assets/categories/cat-kriya.png' },
  { id: 'Jasa', label: 'Jasa Lokal', icon: 'wrench', img: './assets/categories/cat-jasa.png' },
  { id: 'Agri', label: 'Hasil Bumi', icon: 'wheat', img: './assets/categories/cat-agri.png' }
];
