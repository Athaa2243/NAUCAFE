import { FulfillmentMode, MenuCategory, MenuItem, StoreSettings } from '../types';

export const HERO_ONBOARDING_IMAGE = '/src/assets/images/hero_onboarding_1798211952208.jpg';
export const LATTE_CARAMEL_IMAGE = '/src/assets/images/latte_caramel_1798211952625.jpg';
export const CAPPUCCINO_ART_IMAGE = '/src/assets/images/cappuccino_art_1798211952567.jpg';
export const BUTTER_CROISSANT_IMAGE = '/src/assets/images/butter_croissant_1798211953156.jpg';
export const MATCHA_CREAM_IMAGE = '/src/assets/images/matcha_cream_1798211953518.jpg';
export const CINNAMON_ROLL_IMAGE = '/src/assets/images/cinnamon_roll_1798211953651.jpg';

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  isOpen: true,
  deliveryAddress: 'Jl. Bangka Raya No. 18, Jakarta Selatan',
  tableNumber: 'Meja 07 • Lantai 1',
  branchName: 'Costra Bakery Kemang',
  address: 'Jl. Kemang Raya No. 48, Jakarta Selatan',
  hours: 'Setiap Hari • 07:00 – 21:00 WIB',
  whatsapp: '6281234567890',
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'caramel-oat-latte',
    name: 'Oat Milk Caramel Latte',
    shortName: 'Caramel Oat Latte',
    tagline: 'Espresso & karamel',
    description:
      'Espresso house blend Costra berpadu susu oat lembut dan saus karamel panggang buatan dapur kami.',
    category: 'coffee',
    price: 42000,
    image: LATTE_CARAMEL_IMAGE,
    fallbackVariant: 'latte',
    origin: 'Aceh Gayo',
    roast: 'Medium',
    featuredCoffee: true,
    featuredFavorite: true,
    available: true,
  },
  {
    id: 'artisan-cappuccino',
    name: 'Artisan Cappuccino',
    shortName: 'Artisan Cappuccino',
    tagline: 'Microfoam cokelat halus',
    description:
      'Double shot espresso Toraja Sapan dengan steamed milk seimbang, microfoam tebal, dan taburan kakao tipis.',
    category: 'coffee',
    price: 38000,
    image: CAPPUCCINO_ART_IMAGE,
    fallbackVariant: 'latte',
    origin: 'Toraja Sapan',
    roast: 'Medium-Dark',
    featuredCoffee: true,
    featuredFavorite: false,
    available: true,
  },
  {
    id: 'slow-cold-brew',
    name: 'Slow Cold Brew',
    shortName: 'Slow Cold Brew',
    tagline: 'Seduh dingin 16 jam',
    description:
      'Ekstraksi dingin lambat biji Kintamani selama 16 jam menghasilkan karakter bersih dengan sentuhan buah manis dan cokelat hitam.',
    category: 'coffee',
    price: 36000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwAJcIls7CHNMz98r122EGtJMX0_7C7a5kPEIbnFIVw_7J1jjebyIUTRKDPpBfO--GLQTAPmc7DJ8tb-r8gIQYR5S97tEhuNDDmoC1gWSqWyunmtac3pL_BdWYK0OE_Yzmr5gMShcbOwGiScpRxZo12AJfnoNi00j3Ktg-q2o2Ef_C0SMUjKmEq13NeYzFj4kE6F19xmISeo0-oDRWQQoGVM81s7eCNDEPK09NiUj2FiE73g',
    fallbackVariant: 'cold-brew',
    origin: 'Kintamani',
    roast: 'Light-Medium',
    featuredCoffee: true,
    featuredFavorite: false,
    available: true,
  },
  {
    id: 'citrus-espresso',
    name: 'Citrus Espresso',
    shortName: 'Citrus Espresso',
    tagline: 'Espresso & jeruk segar',
    description:
      'Single shot Flores Bajawa berpadu dengan tonic water dingin dan perasan kulit jeruk manis yang menyegarkan sore hari.',
    category: 'coffee',
    price: 40000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCu5H2oGu4t6kHHzH4MOV6A3vmlVUJqrlubqFAhPeHnpt0BZ1lJN0dYJU-KtkHkAqAQqdJa9FdJXKVd5TZD_5vDo1tBTk1HDS9g4kxZSoaC67eSGoebwizPFRk5E7Xgflr1t8RliJBVZATJIoXV1cmgdAY1GOmil3_PUd827C58HItIEafOP-jyIVG0H3bv2XB2_qrv8aXWpkHRVBF8cXRH-kfLtrI4tSARTZii-k7Scm4uA_SGEleQtA',
    fallbackVariant: 'citrus-espresso',
    origin: 'Flores Bajawa',
    roast: 'Medium',
    featuredCoffee: true,
    featuredFavorite: false,
    available: true,
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    shortName: 'Butter Croissant',
    tagline: 'Mentega Prancis hangat',
    description:
      'Croissant laminasi 27 lapis dengan mentega Prancis beraroma harum, kulit keemasan renyah dan bagian dalam lembut bersarang.',
    category: 'pastry',
    price: 32000,
    image: BUTTER_CROISSANT_IMAGE,
    fallbackVariant: 'pastry',
    featuredCoffee: false,
    featuredFavorite: true,
    available: true,
  },
  {
    id: 'velvet-matcha',
    name: 'Velvet Matcha',
    shortName: 'Velvet Matcha',
    tagline: 'Matcha Uji & krim',
    description:
      'Bubuk matcha ceremonial asal Uji Kyoto yang dikocok halus bersama susu segar dingin dan topping krim manis lembut.',
    category: 'matcha',
    price: 45000,
    image: MATCHA_CREAM_IMAGE,
    fallbackVariant: 'matcha',
    featuredCoffee: false,
    featuredFavorite: true,
    available: true,
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    shortName: 'Cinnamon Roll',
    tagline: 'Kayu manis & glasir',
    description:
      'Roti brioche lembut gulung berisi kayu manis kapulaga hangat, disiram glasir krim keju vanila yang meleleh.',
    category: 'pastry',
    price: 34000,
    image: CINNAMON_ROLL_IMAGE,
    fallbackVariant: 'pastry',
    featuredCoffee: false,
    featuredFavorite: true,
    available: true,
  },
];

export const ONBOARDING_SLIDES = [
  {
    badgeTitle: 'Fresh Batch 07:00',
    badgeSub: 'Croissant & House Blend',
    badgeTime: '10 mnt',
    tagline: 'awake your senses',
    title: 'Kehangatan Kopi & Roti Setiap Pagi',
    body: 'Pesan untuk ambil di gerai, antar ke lokasi, atau langsung dari meja sambil kumpulkan cap member Costra.',
    image: HERO_ONBOARDING_IMAGE,
    alt: 'Secangkir latte hangat dan butter croissant di meja krem Costra',
  },
  {
    badgeTitle: 'Single Origin',
    badgeSub: 'Aceh Gayo & Toraja Sapan',
    badgeTime: 'Fresh',
    tagline: 'roasted with care',
    title: 'Biji Kopi Nusantara Pilihan',
    body: 'Disangrai tiap pekan dan diseduh oleh barista kami dengan takaran presisi agar setiap tegukan terasa seimbang.',
    image: CAPPUCCINO_ART_IMAGE,
    alt: 'Artisan cappuccino dengan latte art halus di meja kayu Costra',
  },
  {
    badgeTitle: 'Costra Member',
    badgeSub: '8 cap = 1 kopi gratis',
    badgeTime: '6 / 8',
    tagline: 'crafted for regulars',
    title: 'Kumpulkan Cap Setiap Pesanan',
    body: 'Nikmati kemudahan pesan tanpa antre, simpan menu favoritmu, dan tukarkan cap member dengan sajian gratis.',
    image: BUTTER_CROISSANT_IMAGE,
    alt: 'Dua French butter croissant hangat bertekstur renyah di piring keramik',
  },
];

export const CATEGORY_LABELS: Array<{ id: 'all' | MenuCategory; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'coffee', label: 'Kopi Susu' },
  { id: 'pastry', label: 'Pastry' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'non-coffee', label: 'Non-Coffee' },
];

export const CATEGORY_NAME_MAP: Record<MenuCategory, string> = {
  coffee: 'Coffee',
  pastry: 'Pastry',
  matcha: 'Matcha',
  'non-coffee': 'Non-Coffee',
};

export const FULFILLMENT_META: Record<
  FulfillmentMode,
  { shortLabel: string; longLabel: string; estimate: string }
> = {
  pickup: {
    shortLabel: 'Pickup',
    longLabel: 'Ambil Sendiri',
    estimate: 'Siap diambil dalam 10 menit',
  },
  delivery: {
    shortLabel: 'Delivery',
    longLabel: 'Pesan Antar',
    estimate: 'Estimasi tiba 20–25 menit',
  },
  table: {
    shortLabel: 'Dari Meja',
    longLabel: 'Dari Meja',
    estimate: 'Diantar langsung ke meja kamu',
  },
};

export const MEMBER_STAMPS_GOAL = 8;
export const TAX_RATE = 0.1;
export const DELIVERY_FEE = 10000;
export const FREE_DELIVERY_THRESHOLD = 100000;

export function formatIDR(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function getDefaultImageForCategory(category: MenuCategory): string {
  switch (category) {
    case 'pastry':
      return BUTTER_CROISSANT_IMAGE;
    case 'matcha':
      return MATCHA_CREAM_IMAGE;
    case 'non-coffee':
      return LATTE_CARAMEL_IMAGE;
    case 'coffee':
    default:
      return CAPPUCCINO_ART_IMAGE;
  }
}

export function getFallbackVariantForCategory(
  category: MenuCategory,
): MenuItem['fallbackVariant'] {
  switch (category) {
    case 'pastry':
      return 'pastry';
    case 'matcha':
      return 'matcha';
    case 'coffee':
    case 'non-coffee':
    default:
      return 'latte';
  }
}
