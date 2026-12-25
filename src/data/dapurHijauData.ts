export type DishCategory =
  | 'hidangan-utama'
  | 'nasi-mie'
  | 'kuah-rempah'
  | 'kopi-teh'
  | 'camilan';

export type DietaryTag = 'semua' | 'vegetarian' | 'pedas' | 'favorit';

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  price: number;
  shortDesc: string;
  description: string;
  servingNote: string;
  spiceLevel?: 'Tidak Pedas' | 'Sedang' | 'Pedas';
  isVegetarian?: boolean;
  isSignature?: boolean;
  image?: string;
}

export interface DapurCartItem {
  cartId: string;
  dishId: string;
  name: string;
  price: number;
  quantity: number;
  preference: string;
  notes?: string;
}

export interface ReservationRecord {
  code: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  area: 'Dalam Ruang' | 'Teras Hijau' | 'Meja Tenang';
  notes?: string;
  createdAt: string;
}

export const LOCAL_IMAGES = {
  heroTable: '/src/assets/images/hero_onboarding_1798211952208.jpg',
  bentoTall: '/src/assets/images/matcha_cream_1798211953518.jpg',
  bentoPlates: '/src/assets/images/butter_croissant_1798211953156.jpg',
  coffeeArt: '/src/assets/images/cappuccino_art_1798211952567.jpg',
  icedLatte: '/src/assets/images/latte_caramel_1798211952625.jpg',
  cinnamonWarm: '/src/assets/images/cinnamon_roll_1798211953651.jpg',
};

export const MENU_CATEGORY_META: Record<
  DishCategory,
  { label: string; startPrice: number; summary: string }
> = {
  'hidangan-utama': {
    label: 'Hidangan Utama',
    startPrice: 26000,
    summary: 'Lauk rumahan dimasak perlahan dengan rempah ulek segar dan sambal dapur.',
  },
  'nasi-mie': {
    label: 'Nasi & Mie',
    startPrice: 28000,
    summary: 'Wajan panas, aroma bawang goreng, dan nasi pandan wangi untuk santap kenyang.',
  },
  'kuah-rempah': {
    label: 'Kuah & Rempah',
    startPrice: 30000,
    summary: 'Kaldu hangat yang direbus lama dengan serai, daun jeruk, dan kluwek pilihan.',
  },
  'kopi-teh': {
    label: 'Kopi & Teh',
    startPrice: 16000,
    summary: 'Seduh manual biji Nusantara, teh melati wangi, dan racikan wedang jahe hangat.',
  },
  camilan: {
    label: 'Camilan & Roti',
    startPrice: 18000,
    summary: 'Teman duduk sore dari oven pagi dan gorengan hangat renyah.',
  },
};

export const PREVIEW_CATEGORIES: Array<{
  category: DishCategory;
  title: string;
  priceLabel: string;
  description: string;
  highlights: string[];
}> = [
  {
    category: 'hidangan-utama',
    title: 'Hidangan Utama',
    priceLabel: 'mulai Rp 26.000',
    description:
      'Ayam bakar madu, empal gepuk serundeng, dan tahu tempe bacem bumbu meresap.',
    highlights: ['Ayam Bakar Madu Kemangi', 'Empal Gepuk Serundeng', 'Tahu Tempe Bacem'],
  },
  {
    category: 'nasi-mie',
    title: 'Nasi & Mie',
    priceLabel: 'mulai Rp 28.000',
    description:
      'Nasi liwet daun jeruk, nasi goreng kampung, hingga mie tek-tek kuah kental.',
    highlights: ['Nasi Liwet Sunda Komplit', 'Nasi Goreng Kampung', 'Mie Goreng Tek-Tek'],
  },
  {
    category: 'kopi-teh',
    title: 'Minuman Hangat & Kopi',
    priceLabel: 'mulai Rp 16.000',
    description:
      'Es kopi susu gula aren, wedang jahe serai, teh melati seduh teko, dan matcha.',
    highlights: ['Kopi Susu Gula Aren', 'Wedang Jahe Serai', 'Velvet Matcha Krim'],
  },
];

export const DAPUR_MENU: Dish[] = [
  // Hidangan Utama
  {
    id: 'ayam-bakar-madu',
    name: 'Ayam Bakar Madu Kemangi',
    category: 'hidangan-utama',
    price: 38000,
    shortDesc: 'Paha ayam kampung bakar arang, lalapan segar, sambal terasi tomat.',
    description:
      'Paha ayam kampung yang diungkep perlahan bersama lengkuas, ketumbar, dan gula jawa lalu dibakar di atas arang dengan olesan madu hutan dan daun kemangi segar.',
    servingNote: 'Tersedia dengan nasi putih hangat (+Rp 6.000)',
    spiceLevel: 'Sedang',
    isSignature: true,
  },
  {
    id: 'empal-gepuk-serundeng',
    name: 'Empal Gepuk Serundeng',
    category: 'hidangan-utama',
    price: 46000,
    shortDesc: 'Irisan daging sapi empuk manis gurih dengan taburan serundeng kelapa.',
    description:
      'Daging has dalam yang dimemarkan lembut, dimasak santan encer bersama asam jawa dan bumbu kuning, disajikan dengan serundeng kelapa sangrai serta sambal bawang.',
    servingNote: 'Disajikan hangat bersama acar timun wortel',
    spiceLevel: 'Tidak Pedas',
    isSignature: true,
  },
  {
    id: 'tahu-tempe-bacem',
    name: 'Tahu Tempe Bacem',
    category: 'hidangan-utama',
    price: 26000,
    shortDesc: 'Bacem gula aren dan air kelapa, gurih lembut dengan sambal kecap.',
    description:
      'Tahu sutra dan tempe kedelai lokal direbus perlahan dalam air kelapa, daun salam, dan gula aren hingga bumbu meresap sempurna.',
    servingNote: 'Pilihan nabati · Cocok untuk lauk berbagi',
    spiceLevel: 'Tidak Pedas',
    isVegetarian: true,
  },
  {
    id: 'ikan-dabu-dabu',
    name: 'Dori Panggang Dabu-Dabu',
    category: 'hidangan-utama',
    price: 42000,
    shortDesc: 'Fillet ikan lembut panggang rempah dengan topping sambal dabu-dabu segar.',
    description:
      'Fillet ikan panggang dengan perasan jeruk nipis dan minyak kelapa, dipadukan tomat hijau, bawang merah, serta cabai rawit cincang segar.',
    servingNote: 'Ringan dan menyegarkan',
    spiceLevel: 'Pedas',
  },
  {
    id: 'sayur-urap-selada',
    name: 'Urap Sayur Kebun',
    category: 'hidangan-utama',
    price: 28000,
    shortDesc: 'Sayuran rebus renyah dengan kelapa parut kencur dan daun jeruk.',
    description:
      'Kacang panjang, bayam hijau, taoge, dan kenikir segar yang dicampur bumbu kelapa parut kukus beraroma kencur halus.',
    servingNote: '100% nabati · Segar setiap pagi',
    spiceLevel: 'Tidak Pedas',
    isVegetarian: true,
  },

  // Nasi & Mie
  {
    id: 'nasi-liwet-sunda',
    name: 'Nasi Liwet Daun Jeruk',
    category: 'nasi-mie',
    price: 42000,
    shortDesc: 'Nasi liwet teri medan, ayam suwir serai, telur pindang, kerupuk.',
    description:
      'Nasi pandan wangi ditanak bersama serai, daun salam, dan santan tipis sehingga pulen gurih, dilengkapi ayam suwir rempah, tempe orek, dan sambal ijo.',
    servingNote: 'Porsi lengkap makan siang & malam',
    spiceLevel: 'Sedang',
    isSignature: true,
  },
  {
    id: 'nasi-goreng-kampung',
    name: 'Nasi Goreng Kampung',
    category: 'nasi-mie',
    price: 34000,
    shortDesc: 'Bumbu ulek bawang merah, ebi sangrai, telur mata sapi kampung.',
    description:
      'Nasi pera ditumis di wajan besi panas dengan terasi ringan, daun bawang, irisan kol renyah, dan acar nanas timun buatan dapur kami.',
    servingNote: 'Dapat dipesan versi vegetarian tanpa terasi',
    spiceLevel: 'Sedang',
  },
  {
    id: 'nasi-goreng-kecombrang',
    name: 'Nasi Goreng Kecombrang',
    category: 'nasi-mie',
    price: 36000,
    shortDesc: 'Aroma bunga kecombrang segar, jamur tiram, dan cabai merah iris.',
    description:
      'Perpaduan harum bunga kecombrang muda dengan jamur tiram suwir renyah dan kemangi hijau yang dimasak tanpa pengawet.',
    servingNote: 'Pilihan favorit nabati',
    spiceLevel: 'Pedas',
    isVegetarian: true,
    isSignature: true,
  },
  {
    id: 'mie-goreng-tektek',
    name: 'Mie Goreng Tek-Tek',
    category: 'nasi-mie',
    price: 28000,
    shortDesc: 'Mie kuning kenyal, kecap manis kedelai hitam, ayam suwir, sawi hijau.',
    description:
      'Mie goreng klasik dengan bumbu kemiri halus, kecap manis tradisional, telur orak-arik lembut, dan taburan bawang goreng renyah.',
    servingNote: 'Tersedia versi tanpa ayam',
    spiceLevel: 'Sedang',
  },

  // Kuah & Rempah
  {
    id: 'soto-ayam-kuning',
    name: 'Soto Ayam Kampung',
    category: 'kuah-rempah',
    price: 34000,
    shortDesc: 'Kaldu bening kunyit jahe, suwiran ayam, soun, telur rebus, koya.',
    description:
      'Kaldu ayam kampung yang direbus perlahan bersama kunyit bakar, jahe, dan daun jeruk purut, disajikan hangat bersama koya kerupuk udang dan jeruk nipis.',
    servingNote: 'Sajian hangat penenang hari hujan',
    spiceLevel: 'Tidak Pedas',
    isSignature: true,
  },
  {
    id: 'rawon-kluwek',
    name: 'Rawon Sapi Kluwek',
    category: 'kuah-rempah',
    price: 48000,
    shortDesc: 'Kuah hitam kluwek gurih mendalam, sandung lamur empuk, taoge pendek.',
    description:
      'Masakan khas Jawa Timur dengan bumbu kluwek pilihan yang difermentasi sempurna, dilengkapi telur asin separuh dan sambal terasi segar.',
    servingNote: 'Cocok disantap bersama nasi hangat',
    spiceLevel: 'Sedang',
    isSignature: true,
  },
  {
    id: 'sayur-asem-segar',
    name: 'Sayur Asem Jawa',
    category: 'kuah-rempah',
    price: 30000,
    shortDesc: 'Kuah asam manis menyegarkan berisi jagung manis, labu siam, melinjo.',
    description:
      'Kuah ringan kaya rempah dengan asam jawa muda dan cabai merah besar, membawa rasa rumah yang akrab dan menenangkan.',
    servingNote: '100% nabati · Rendah minyak',
    spiceLevel: 'Tidak Pedas',
    isVegetarian: true,
  },

  // Kopi & Teh
  {
    id: 'kopi-susu-aren',
    name: 'Kopi Susu Gula Aren',
    category: 'kopi-teh',
    price: 24000,
    shortDesc: 'Espresso Aceh Gayo, susu segar creamy, gula aren organik.',
    description:
      'Racikan espresso medium-roast berpadu susu segar pilihan dan sirup gula aren cair yang dimasak dengan sehelai daun pandan.',
    servingNote: 'Tersedia dingin atau hangat',
    isSignature: true,
    image: LOCAL_IMAGES.icedLatte,
  },
  {
    id: 'cappuccino-dapur',
    name: 'Cappuccino Seduh Hangat',
    category: 'kopi-teh',
    price: 28000,
    shortDesc: 'Double shot Toraja Sapan dengan microfoam susu lembut.',
    description:
      'Perpaduan seimbang antara manis alami susu hangat dan karakter cokelat gelap dari biji kopi Toraja sangrai pekanan.',
    servingNote: 'Disajikan hangat di cangkir keramik',
    image: LOCAL_IMAGES.coffeeArt,
  },
  {
    id: 'velvet-matcha',
    name: 'Velvet Matcha Krim',
    category: 'kopi-teh',
    price: 34000,
    shortDesc: 'Matcha Uji seduh halus berpadu susu dingin dan krim lembut.',
    description:
      'Rasa earthy matcha Uji berkualitas dengan tekstur krim susu ringan di atasnya — tenang dan tidak terlalu manis.',
    servingNote: 'Tersedia dengan susu oat (+Rp 8.000)',
    isVegetarian: true,
    isSignature: true,
    image: LOCAL_IMAGES.bentoTall,
  },
  {
    id: 'wedang-jahe-serai',
    name: 'Wedang Jahe Serai',
    category: 'kopi-teh',
    price: 18000,
    shortDesc: 'Seduhan jahe emprit bakar, batang serai, dan gula merah tebu.',
    description:
      'Minuman rempah tradisional penghangat tubuh yang direbus segar dengan kayu manis dan pandan wangi.',
    servingNote: 'Pilihan hangat tanpa kafein',
    isVegetarian: true,
  },
  {
    id: 'teh-melati-teko',
    name: 'Teh Melati Teko',
    category: 'kopi-teh',
    price: 16000,
    shortDesc: 'Teh daun wangi melati Jawa seduh teko tanah liat.',
    description:
      'Daun teh pilihan dari kebun tinggi yang dipadu bunga melati segar, disajikan dalam teko untuk dinikmati perlahan.',
    servingNote: 'Cukup untuk 2 cangkir hangat',
    isVegetarian: true,
  },

  // Camilan & Roti
  {
    id: 'butter-croissant',
    name: 'Croissant Mentega Hangat',
    category: 'camilan',
    price: 26000,
    shortDesc: 'Lapisan pastry renyah keemasan dengan aroma mentega Prancis.',
    description:
      'Dipanggang segar setiap pagi pukul 09.30 dengan kulit tipis garing dan serat lembut di dalam.',
    servingNote: 'Cocok menemani kopi atau teh sore',
    isVegetarian: true,
    image: LOCAL_IMAGES.bentoPlates,
  },
  {
    id: 'cinnamon-roll',
    name: 'Roti Kayu Manis Glasir',
    category: 'camilan',
    price: 28000,
    shortDesc: 'Roti brioche lembut gulung kayu manis kapulaga dan glasir vanila.',
    description:
      'Aroma kayu manis hangat dengan glasir krim vanila tipis yang meleleh saat disajikan.',
    servingNote: 'Dipanggang harian dalam jumlah terbatas',
    isVegetarian: true,
    image: LOCAL_IMAGES.cinnamonWarm,
  },
  {
    id: 'pisang-goreng-madu',
    name: 'Pisang Goreng Wijen',
    category: 'camilan',
    price: 22000,
    shortDesc: 'Pisang kepok matang balut tepung renyah wijen dan madu tipis.',
    description:
      'Camilan klasik sore hari yang digoreng garing sesaat setelah dipesan, manis alami dengan taburan gula palem.',
    servingNote: 'Isi 4 potong hangat',
    isVegetarian: true,
    isSignature: true,
  },
  {
    id: 'tahu-walik-cabe',
    name: 'Tahu Walik Krispi',
    category: 'camilan',
    price: 24000,
    shortDesc: 'Tahu pong balik isi adonan gurih renyah, disajikan sambal petis & kecap.',
    description:
      'Gurih garing di luar, lembut di dalam — sempurna untuk teman berbagi di meja kayu bersama kawan.',
    servingNote: 'Isi 6 potong hangat',
    spiceLevel: 'Sedang',
  },
];

export const CAFE_INFO = {
  brandFirst: 'NAU',
  brandSecond: 'CAFE',
  address: 'Jl. Taman Kemang Timur No. 24, Jakarta Selatan',
  neighborhood: 'Kemang Timur · Dekat Taman Rimbun',
  phone: '+62 812-8890-2424',
  whatsapp: '6281288902424',
  email: 'halo@naucafe.id',
  hoursMain: 'Selasa – Minggu · 10.00 – 22.00 WIB',
  hoursClosed: 'Senin · Libur istirahat dapur',
  lastOrder: 'Pesanan terakhir dapur pukul 21.15 WIB',
};

export const TIME_SLOTS = [
  '10:30',
  '12:00',
  '13:30',
  '15:30',
  '17:30',
  '19:00',
  '20:15',
];

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}
