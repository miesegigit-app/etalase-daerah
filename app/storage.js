/**
 * Local Storage & Seed Data Module
 */
import { makeArtwork } from './media.js';

const STORAGE_KEY = 'etalase_daerah_v8_data';

const DEFAULT_STORES = [
  {
    id: 'st-1',
    kabupaten: 'pemalang',
    name: 'Nanas Madu & Olahan Pak Budi',
    niche: 'Kuliner',
    kecamatan: 'Pemalang',
    desa: 'Mulyoharjo',
    wa: '6281234567890',
    rating: 4.9,
    badge: 'Unggulan',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    description: 'Sedia nanas madu segar, keripik nanas, dan selai nanas khas Pemalang tanpa bahan pengawet.',
    products: [
      { id: 'p-101', name: 'Nasi Grombyang Daging Sapi', price: 20000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-102', name: 'Sate Babat Kuah Manis', price: 6000, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-103', name: 'Es Teh Manis Melati', price: 4000, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-2',
    kabupaten: 'pemalang',
    name: 'Sarung Goyor Tenun Comal',
    niche: 'Fashion',
    kecamatan: 'Comal',
    desa: 'Cangak',
    wa: '6285223344556',
    rating: 4.8,
    badge: 'Karya Asli',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80',
    description: 'Sarung Goyor tenun halus ATBM khas pesisir Pemalang dengan bahan adem dan motif elegan.',
    products: [
      { id: 'p-201', name: 'Sarung Goyor Halus ATBM Botolan', price: 275000, image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-202', name: 'Sarung Goyor Asli Benang Dobel', price: 320000, image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-3',
    kabupaten: 'pemalang',
    name: 'Sate Loso Khas Cangak',
    niche: 'Kuliner',
    kecamatan: 'Comal',
    desa: 'Cangak',
    wa: '6281326778899',
    rating: 4.9,
    badge: 'Terlaris',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
    description: 'Sate Loso daging kerbau empuk dengan bumbu kacang khas dan sup tulang balungan hangat.',
    products: [
      { id: 'p-301', name: 'Porsi Sate Loso Daging Kerbau', price: 35000, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-302', name: 'Sup Tulang Balungan Hangat', price: 20000, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-4',
    kabupaten: 'pemalang',
    name: 'Rental Mobil Ikhlas Comal',
    niche: 'Jasa',
    kecamatan: 'Comal',
    desa: 'Purwosari',
    wa: '6287711223344',
    rating: 4.7,
    badge: '24 Jam',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=700&q=80',
    description: 'Layanan sewa mobil keluarga bersih, terawat, dan nyaman beserta supir berpengalaman.',
    products: [
      { id: 'p-401', name: 'Sewa Avanza / Xenia + Supir', price: 450000, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-402', name: 'Sewa Innova Reborn Nyaman', price: 750000, image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-7',
    kabupaten: 'pemalang',
    name: 'Servis AC & Pompa Kang Joko',
    niche: 'Jasa',
    kecamatan: 'Petarukan',
    desa: 'Petarukan',
    wa: '6289988776655',
    rating: 4.9,
    badge: 'Bergaransi',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80',
    description: 'Jasa cuci AC, isi freon, dan perbaikan pompa air panggilan area Pemalang & Petarukan.',
    products: [
      { id: 'p-701', name: 'Cuci AC Split Rumah Bersih', price: 65000, image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-702', name: 'Service Pompa Air & Gulung Dinamo', price: 95000, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-8',
    kabupaten: 'pemalang',
    name: 'Kopi Robusta Gunung Slamet',
    niche: 'Agri',
    kecamatan: 'Randudongkal',
    desa: 'Penusupan',
    wa: '6281277665544',
    rating: 4.8,
    badge: 'Panen Lokal',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80',
    description: 'Biji kopi dan bubuk robusta petik merah dari lereng Gunung Slamet, aroma kuat.',
    products: [
      { id: 'p-801', name: 'Kopi Bubuk Robusta 250g', price: 38000, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-802', name: 'Roasted Bean Medium Dark 500g', price: 72000, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-9',
    kabupaten: 'pemalang',
    name: 'Kerajinan Kulit & Tas Taman',
    niche: 'Kriya',
    kecamatan: 'Taman',
    desa: 'Wanarejan',
    wa: '6285712349876',
    rating: 4.8,
    badge: 'Handmade',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80',
    description: 'Dompet, sabuk, dan tas kulit sapi asli jahitan tangan pengrajin Wanarejan.',
    products: [
      { id: 'p-901', name: 'Dompet Kulit Asli Pria', price: 135000, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-902', name: 'Tas Selempang Kulit Minimalis', price: 245000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-10',
    kabupaten: 'pemalang',
    name: 'Beras Organik & Madu Murni',
    niche: 'Agri',
    kecamatan: 'Randudongkal',
    desa: 'Semingkir',
    wa: '6281399881122',
    rating: 4.9,
    badge: 'Organik',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80',
    description: 'Beras pulen organik tanpa pestisida dan madu hutan murni kemasan botol kaca.',
    products: [
      { id: 'p-1001', name: 'Beras Organik Pulen (5kg)', price: 78000, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-1002', name: 'Madu Hutan Murni 350ml', price: 85000, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-11',
    kabupaten: 'pemalang',
    name: 'Bakso & Mie Ayam Mas Adit',
    niche: 'Kuliner',
    kecamatan: 'Pemalang',
    desa: 'Mulyoharjo',
    wa: '6285211002299',
    rating: 4.7,
    badge: 'Favorit',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80',
    description: 'Bakso urat daging sapi asli dan mie ayam jamur porsi jumbo.',
    products: [
      { id: 'p-1101', name: 'Bakso Urat Komplit', price: 18000, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-1102', name: 'Mie Ayam Jamur Spesial', price: 15000, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-12',
    kabupaten: 'pemalang',
    name: 'Distro & Sablon Pemalang Pride',
    niche: 'Fashion',
    kecamatan: 'Taman',
    desa: 'Pedurungan',
    wa: '6287833445566',
    rating: 4.8,
    badge: 'Lokal Brand',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
    description: 'Kaos katun combed 30s bertema budaya Pemalang dan jasa sablon DTF satuan.',
    products: [
      { id: 'p-1201', name: 'Kaos Pemalang Pride Hitam', price: 95000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-1202', name: 'Hoodie Cotton Fleece', price: 185000, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-5',
    kabupaten: 'pekalongan',
    name: 'Batik Pekalongan Heritage',
    niche: 'Fashion',
    kecamatan: 'Kedungwuni',
    desa: 'Pekajangan',
    wa: '6281322334455',
    rating: 4.9,
    badge: 'Ekspor',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=700&q=80',
    description: 'Pusat batik cap dan tulis Pekalongan dengan motif Jlamprang modern.',
    products: [
      { id: 'p-501', name: 'Sarung Batik Premium', price: 150000, image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'st-6',
    kabupaten: 'tegal',
    name: 'Teh Poci & Tahu Aci Slawi',
    niche: 'Kuliner',
    kecamatan: 'Slawi',
    desa: 'Slawi Wetan',
    wa: '6281988776655',
    rating: 4.9,
    badge: 'Legendaris',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
    description: 'Paket teh poci tanah liat lengkap dengan gula batu dan tahu aci hangat.',
    products: [
      { id: 'p-601', name: 'Set Teh Poci Tanah Liat', price: 85000, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80' },
      { id: 'p-602', name: 'Tahu Aci Vakum (20 pcs)', price: 35000, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80' }
    ]
  }
];

export function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = { stores: DEFAULT_STORES, cart: [] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return { stores: DEFAULT_STORES, cart: [] };
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Gagal menyimpan data lokal:', e);
  }
}
