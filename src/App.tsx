import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bus,
  Car,
  Check,
  Clock,
  Coffee,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Trees,
  Utensils,
} from 'lucide-react';
import { DapurHeader } from './components/dapur/DapurHeader';
import { DapurMenuSection } from './components/dapur/DapurMenuSection';
import {
  CartDrawer,
  DishDetailModal,
  ReservationModal,
} from './components/dapur/DapurModals';
import {
  CAFE_INFO,
  DapurCartItem,
  Dish,
  DishCategory,
  LOCAL_IMAGES,
  ReservationRecord,
} from './data/dapurHijauData';
import ScrollFloat from './ScrollFloat';
import ScrollExpand from './ScrollExpand';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import PinCluster, { ClusterPin } from './PinCluster';
import AccordionGallery, { AccordionGalleryItem } from './AccordionGallery';

const GALLERY_ITEMS: AccordionGalleryItem[] = [
  {
    image: LOCAL_IMAGES.heroTable,
    label: 'Meja Cahaya Pagi',
    subtitle: 'Sudut tenang berpanel kayu dengan sinar matahari alami dari jendela taman.',
    alt: 'Meja kayu hangat NAUCAFE di bawah sinar matahari pagi',
  },
  {
    image: LOCAL_IMAGES.bentoTall,
    label: 'Velvet Matcha Krim',
    subtitle: 'Seduhan matcha Uji halus dengan lapisan krim susu dingin yang lembut.',
    alt: 'Velvet matcha krim di atas batu krem alami',
  },
  {
    image: LOCAL_IMAGES.bentoPlates,
    label: 'Panggang Pagi Hari',
    subtitle: 'Croissant mentega dan sajian ringan hangat langsung dari oven dapur.',
    alt: 'Croissant mentega hangat di atas piring keramik',
  },
  {
    image: LOCAL_IMAGES.coffeeArt,
    label: 'Cappuccino Toraja',
    subtitle: 'Espresso sangrai pekanan berpadu microfoam susu lembut di cangkir keramik.',
    alt: 'Cappuccino hangat dengan latte art di meja kayu',
  },
  {
    image: LOCAL_IMAGES.cinnamonWarm,
    label: 'Roti Kayu Manis',
    subtitle: 'Aroma kayu manis kapulaga hangat dengan glasir vanila tipis untuk sore Anda.',
    alt: 'Roti kayu manis hangat dengan glasir vanila',
  },
];

const NEARBY_PINS: ClusterPin[] = [
  {
    id: 'dapur-hijau',
    title: 'NAUCAFE (Utama)',
    detail: 'Jl. Taman Kemang Timur No. 24',
    color: '#1D382B',
    icon: <Utensils className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'taman-rimbun',
    title: 'Taman Rimbun',
    detail: '2 menit jalan kaki · Sejuk & teduh',
    color: '#315743',
    icon: <Trees className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'parkir-timur',
    title: 'Area Parkir Timur',
    detail: 'Mobil & motor · Bebas biaya jam pertama',
    color: '#2B4C3B',
    icon: <Car className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'halte',
    title: 'Halte Kemang Timur',
    detail: '5 menit jalan kaki dari pintu depan',
    color: '#466D58',
    icon: <Bus className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'teras-kopi',
    title: 'Teras Kopi Pagi',
    detail: 'Akses samping barat · Ruang merokok terbuka',
    color: '#5B4636',
    icon: <Coffee className="w-4 h-4" aria-hidden="true" />,
  },
];

const CART_STORAGE_KEY = 'dapur_hijau_cart_v1';
const RES_STORAGE_KEY = 'dapur_hijau_reservations_v1';

function loadCart(): DapurCartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadReservations(): ReservationRecord[] {
  try {
    const raw = localStorage.getItem(RES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<DapurCartItem[]>(() => loadCart());
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadReservations(),
  );
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'semua' | DishCategory>('semua');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(RES_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const navigateSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToMenu = () => {
    setIsFullMenuOpen(true);
    setTimeout(() => {
      document
        .getElementById('menu')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const addDishToCart = (
    dish: Dish,
    quantity: number,
    preference: string,
    notes?: string,
  ) => {
    const cartId = `${dish.id}::${preference}::${notes || ''}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartId,
          dishId: dish.id,
          name: dish.name,
          price: dish.price,
          quantity,
          preference,
          notes,
        },
      ];
    });
    showToast(`${dish.name} ditambahkan ke keranjang`);
  };

  const handleQuickAdd = (dish: Dish) => {
    addDishToCart(
      dish,
      1,
      dish.category === 'kopi-teh' ? 'Hangat' : 'Normal',
    );
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleConfirmReservation = (record: ReservationRecord) => {
    setReservations((prev) => [record, ...prev]);
    showToast(`Reservasi ${record.code} berhasil disimpan`);
  };

  const handleCheckoutComplete = () => {
    setCart([]);
  };

  return (
    <div id="top" className="min-h-screen w-full bg-[#F4F1EA] text-[#1A1A18]">
      {/* Global Sticky Header */}
      <DapurHeader
        cartCount={cartCount}
        onNavigateSection={navigateSection}
        onOpenReservation={() => setReservationOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {/* 1. Hero Section (Split Editorial Layout) */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <p className="micro-label text-[#315743]">Dapur · Makanan Hangat</p>

              <h1 className="font-editorial text-[44px] leading-[1.06] sm:text-[56px] lg:text-[64px] font-semibold tracking-tight text-[#1A1A18] text-balance">
                Sajian Hangat.
                <br />
                <span className="italic font-medium text-[#315743]">
                  Ruang Tenang.
                </span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#63635E] leading-relaxed max-w-md">
                Masakan Indonesia rumahan yang dimasak segar setiap hari, ditemani
                seduhan kopi dan teh hangat untuk dinikmati tanpa terburu-buru.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleJumpToMenu}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1D382B] text-[#F4F1EA] px-7 py-3 text-sm font-semibold hover:bg-[#315743] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
                >
                  <span>Lihat Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setReservationOpen(true)}
                  className="min-h-[46px] inline-flex items-center justify-center rounded-full border border-[#1D382B]/30 bg-transparent text-[#1D382B] px-7 py-3 text-sm font-semibold hover:bg-white hover:border-[#1D382B] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
                >
                  Reservasi Meja
                </button>
              </div>
            </div>

            {/* Right Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] lg:aspect-[5/4] rounded-[24px] overflow-hidden bg-[#EAE7DF] border border-[#1A1A18]/8">
                <img
                  src={LOCAL_IMAGES.heroTable}
                  alt="Meja kayu hangat NAUCAFE dengan cahaya matahari pagi, secangkir kopi hangat, dan roti segar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Horizontal Dark Forest Green Strip (4-Column Quick Info Bar) */}
        <section
          aria-label="Ringkasan sajian dan jam buka"
          className="max-w-6xl mx-auto px-5 sm:px-8 pb-12 lg:pb-16"
        >
          <div className="rounded-[20px] bg-[#1D382B] text-[#F4F1EA] px-6 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
            <div className="lg:pr-6 flex flex-col gap-1">
              <span className="font-editorial text-lg font-medium">Hidangan Utama</span>
              <span className="text-xs text-[#D5E1D9]">Dimasak segar setiap hari</span>
            </div>
            <div className="lg:px-6 flex flex-col gap-1">
              <span className="font-editorial text-lg font-medium">Kuah &amp; Rempah</span>
              <span className="text-xs text-[#D5E1D9]">Hangat &amp; kaya rasa</span>
            </div>
            <div className="lg:px-6 flex flex-col gap-1">
              <span className="font-editorial text-lg font-medium">Kopi &amp; Teh</span>
              <span className="text-xs text-[#D5E1D9]">Seduh manual &amp; tradisional</span>
            </div>
            <div className="lg:pl-6 flex flex-col gap-1">
              <span className="font-editorial text-lg font-medium tabular-nums">
                Sel–Min
              </span>
              <span className="text-xs text-[#D5E1D9] tabular-nums">
                10.00–22.00 WIB
              </span>
            </div>
          </div>
        </section>

        {/* 3. Asymmetric Bento Grid Section — "Yang Menanti Anda" */}
        <section
          id="ruang"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-16 scroll-mt-20"
        >
          <div className="flex flex-col gap-2 mb-10">
            <p className="micro-label text-[#315743]">Bento · Ringkasan</p>
            <ScrollFloat
              as="h2"
              effect="float"
              splitBy="chars"
              direction="up"
              order="start"
              fromColor="currentColor"
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
              distance={120}
              stretch={2.3}
              smoothing={0}
              containerClassName="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1A18] leading-tight"
            >
              Yang Menanti Anda
            </ScrollFloat>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {/* Tall Left Photo Card */}
            <article className="relative min-h-[380px] lg:min-h-[460px] rounded-[20px] overflow-hidden bg-[#1D382B] border border-[#1A1A18]/8">
              <img
                src={LOCAL_IMAGES.bentoTall}
                alt="Minuman hijau velvet matcha hangat di atas batu krem alami"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1D382B]/90 via-[#1D382B]/25 to-transparent"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 text-[#F4F1EA]">
                <h3 className="font-editorial text-2xl sm:text-[26px] font-medium leading-snug">
                  Makan dengan Tenang
                </h3>
                <p className="text-sm text-[#E2EBE5] mt-2 leading-relaxed max-w-xs">
                  Diracik hangat dari bahan lokal segar untuk mengembalikan jeda pada
                  hari Anda.
                </p>
              </div>
            </article>

            {/* Center Column: Top Solid Green Card (01) + Bottom Photo Card */}
            <div className="flex flex-col gap-5">
              <article className="flex-1 rounded-[20px] bg-[#1D382B] text-[#F4F1EA] p-6 sm:p-7 flex flex-col justify-between gap-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#B7CFC0] tabular-nums">
                  01
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-editorial text-2xl font-medium">Bumbu Segar</h3>
                  <p className="text-sm text-[#D5E1D9] leading-relaxed">
                    Rempah pilihan dan bahan harian dari petani lokal, diulek dan
                    dimasak perlahan setiap pagi.
                  </p>
                </div>
              </article>

              <article className="relative min-h-[220px] rounded-[20px] overflow-hidden bg-[#EAE7DF] border border-[#1A1A18]/8">
                <img
                  src={LOCAL_IMAGES.bentoPlates}
                  alt="Hidangan hangat dan camilan di atas piring keramik alami"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover min-h-[220px]"
                />
              </article>
            </div>

            {/* Right Column: Top White Card (02) + Bottom White Card (03) */}
            <div className="flex flex-col gap-5">
              <article className="flex-1 rounded-[20px] bg-white border border-[#1A1A18]/8 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#315743] tabular-nums">
                  02
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[#1A1A18]">
                    Ruang untuk Bertahan
                  </h3>
                  <p className="text-sm text-[#63635E] leading-relaxed">
                    Kayu hangat, tanaman hijau, cahaya alami — tanpa musik bising dan
                    tanpa terburu-buru.
                  </p>
                </div>
              </article>

              <article className="flex-1 rounded-[20px] bg-[#EAE7DF]/75 border border-[#1A1A18]/8 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#315743] tabular-nums">
                  03
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[#1A1A18]">
                    Bisa Dibawa Pulang
                  </h3>
                  <p className="text-sm text-[#63635E] leading-relaxed">
                    Kemasan rapi ramah lingkungan yang menjaga kehangatan hidangan untuk
                    dinikmati di rumah.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3a. AccordionGallery — Galeri Ruang & Sajian */}
        <section
          aria-label="Galeri suasana dan sajian"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-8 lg:py-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div className="flex flex-col gap-2">
              <p className="micro-label text-[#315743]">Galeri · Suasana</p>
              <ScrollFloat
                as="h2"
                effect="float"
                splitBy="chars"
                direction="up"
                order="start"
                fromColor="currentColor"
                animationDuration={1}
                ease="back.inOut(2)"
                scrollStart="center bottom+=50%"
                scrollEnd="bottom bottom-=40%"
                stagger={0.03}
                distance={120}
                stretch={2.3}
                smoothing={0}
                containerClassName="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1A18] leading-tight"
              >
                Sudut &amp; Sajian
              </ScrollFloat>
            </div>
            <p className="text-xs sm:text-sm text-[#63635E] max-w-xs">
              Arahkan kursor atau ketuk panel foto untuk memperbesar detail suasana dan
              menu kami.
            </p>
          </div>

          <AccordionGallery
            items={GALLERY_ITEMS}
            defaultIndex={0}
            expandRatio={0.5}
            trigger="hover"
            accentColor="#C8DDD0"
            overlayColor="#1D382B"
            textColor="#F4F1EA"
            grayscale
            showLabels
            duration={0.55}
            ease="power3.out"
            parallax={0.45}
            height={420}
            gap={10}
            radius={20}
            orientation="horizontal"
          />
        </section>

        {/* 3b. ScrollExpand Atmospheric Showcase */}
        <section aria-label="Suasana NAUCAFE" className="w-full py-6 lg:py-10">
          <ScrollExpand
            enabled
            mediaSrc={LOCAL_IMAGES.coffeeArt}
            mediaAlt="Cangkir cappuccino hangat di meja kayu NAUCAFE"
            initialWidth="82%"
            initialRadius={28}
          >
            <p className="micro-label text-[#C8DDD0] mb-2">
              Ruang · Cahaya &amp; Aroma
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl lg:text-[44px] font-medium text-[#F4F1EA] max-w-2xl leading-tight text-balance">
              Duduk tenang, biarkan aroma rempah dan kopi menyapa.
            </h2>
            <p className="text-sm sm:text-base text-[#E2EBE5] mt-3 max-w-lg leading-relaxed">
              Setiap meja kayu disiapkan untuk percakapan panjang, jeda siang, atau
              sekadar menikmati segelas wedang hangat.
            </p>
          </ScrollExpand>
        </section>

        {/* 4. Interactive Menu Preview & Full Menu Access */}
        <DapurMenuSection
          isFullOpen={isFullMenuOpen}
          onToggleFull={(open) =>
            setIsFullMenuOpen((prev) => (typeof open === 'boolean' ? open : !prev))
          }
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectDish={(dish) => setSelectedDish(dish)}
          onQuickAdd={handleQuickAdd}
        />

        {/* 4b. ScrollStack Editorial Story — "Ritme NAUCAFE" */}
        <section
          aria-label="Cerita dapur"
          className="max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-8 lg:pt-10 lg:pb-12"
        >
          <div className="flex flex-col gap-2 mb-10 text-center items-center">
            <p className="micro-label text-[#315743]">Proses · Keseharian</p>
            <ScrollFloat
              as="h2"
              effect="float"
              splitBy="chars"
              direction="up"
              order="start"
              fromColor="currentColor"
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
              distance={120}
              stretch={2.3}
              smoothing={0}
              containerClassName="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1A18] leading-tight"
            >
              Tiga Langkah Kehangatan
            </ScrollFloat>
          </div>

          <ScrollStack
            itemDistance={64}
            itemStackDistance={22}
            stackPosition="18%"
            itemScale={0.04}
            baseScale={0.9}
            dimAmount={0.08}
            holdDistance={80}
            useWindowScroll
          >
            <ScrollStackItem itemClassName="rounded-[24px] bg-[#1D382B] text-[#F4F1EA] p-8 sm:p-11 border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#B7CFC0] tabular-nums">
                    01 · PAGI HARI
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-snug">
                    Bumbu Segar Setiap Pagi
                  </h3>
                  <p className="text-sm sm:text-base text-[#D5E1D9] leading-relaxed">
                    Lengkuas, serai, daun jeruk, dan kluwek dipilih langsung dari
                    pemasok lokal lalu diulek halus sebelum kompor pertama dinyalakan.
                  </p>
                </div>
                <div className="md:col-span-5 aspect-[4/3] rounded-[18px] overflow-hidden bg-[#152A20]">
                  <img
                    src={LOCAL_IMAGES.bentoPlates}
                    alt="Roti dan hidangan pagi segar NAUCAFE"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollStackItem>

            <ScrollStackItem itemClassName="rounded-[24px] bg-white text-[#1A1A18] p-8 sm:p-11 border border-[#1A1A18]/10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#315743] tabular-nums">
                    02 · SIANG &amp; SORE
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug">
                    Ruang yang Mengajak Jeda
                  </h3>
                  <p className="text-sm sm:text-base text-[#63635E] leading-relaxed">
                    Meja kayu hangat, tanaman hijau yang rimbun, dan cahaya matahari
                    lembut dirancang agar Anda bisa makan tanpa tergesa-gesa.
                  </p>
                </div>
                <div className="md:col-span-5 aspect-[4/3] rounded-[18px] overflow-hidden bg-[#EAE7DF]">
                  <img
                    src={LOCAL_IMAGES.heroTable}
                    alt="Meja kayu hangat dengan cahaya pagi di NAUCAFE"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollStackItem>

            <ScrollStackItem itemClassName="rounded-[24px] bg-[#EAE7DF] text-[#1A1A18] p-8 sm:p-11 border border-[#1A1A18]/10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#315743] tabular-nums">
                    03 · SETIAP SAJIAN
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug">
                    Diseduh &amp; Disajikan Hangat
                  </h3>
                  <p className="text-sm sm:text-base text-[#63635E] leading-relaxed">
                    Dari rawon kluwek berkuah pekat hingga kopi susu gula aren dan
                    wedang jahe, semuanya diracik segar begitu pesanan Anda masuk.
                  </p>
                </div>
                <div className="md:col-span-5 aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F4F1EA]">
                  <img
                    src={LOCAL_IMAGES.icedLatte}
                    alt="Minuman kopi seduh hangat dan dingin NAUCAFE"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollStackItem>
          </ScrollStack>
        </section>

        {/* 5. Jam Buka, Lokasi & Kontak Section */}
        <section
          id="jam-buka"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-16 scroll-mt-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Hours & Atmosphere Notes Card */}
            <article className="lg:col-span-7 rounded-[24px] bg-white border border-[#1A1A18]/8 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-3">
                <p className="micro-label text-[#315743]">Jam Buka</p>
                <ScrollFloat
                  as="h2"
                  effect="float"
                  splitBy="chars"
                  direction="up"
                  order="start"
                  fromColor="currentColor"
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.03}
                  distance={120}
                  stretch={2.3}
                  smoothing={0}
                  containerClassName="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A1A18]"
                >
                  Datang Kapan Saja
                </ScrollFloat>
                <p className="text-sm sm:text-base text-[#63635E] leading-relaxed max-w-lg">
                  Pagi untuk kopi hangat, siang untuk makan bersama keluarga, atau sore
                  untuk duduk tenang di teras hijau kami.
                </p>
              </div>

              <div className="divide-y divide-[#1A1A18]/8 border-t border-b border-[#1A1A18]/8">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                  <span className="font-semibold text-[#1A1A18]">
                    Selasa – Jumat
                  </span>
                  <span className="text-[#63635E] tabular-nums">10.00 – 22.00 WIB</span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                  <span className="font-semibold text-[#1A1A18]">
                    Sabtu – Minggu
                  </span>
                  <span className="text-[#63635E] tabular-nums">09.00 – 22.30 WIB</span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                  <span className="font-semibold text-[#1A1A18]">Senin</span>
                  <span className="text-[#63635E]">Libur istirahat dapur</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#63635E]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#315743]" aria-hidden="true" />
                  <span>{CAFE_INFO.lastOrder}</span>
                </span>
                {reservations.length > 0 && (
                  <span className="font-semibold text-[#1D382B] tabular-nums">
                    {reservations.length} reservasi tersimpan di perangkat ini
                  </span>
                )}
              </div>
            </article>

            {/* Dark Green Location & Contact Card */}
            <article
              id="kontak"
              className="lg:col-span-5 rounded-[24px] bg-[#1D382B] text-[#F4F1EA] p-7 sm:p-9 flex flex-col justify-between gap-8 scroll-mt-24"
            >
              <div className="flex flex-col gap-3">
                <p className="micro-label text-[#B7CFC0]">Lokasi &amp; Kontak</p>
                <ScrollFloat
                  as="h2"
                  effect="float"
                  splitBy="chars"
                  direction="up"
                  order="start"
                  fromColor="currentColor"
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.03}
                  distance={120}
                  stretch={2.3}
                  smoothing={0}
                  containerClassName="font-editorial text-3xl font-medium leading-tight"
                >
                  Singgah ke NAUCAFE
                </ScrollFloat>
              </div>

              <div className="flex flex-col gap-4 text-sm text-[#E2EBE5]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#B7CFC0] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F4F1EA]">{CAFE_INFO.address}</p>
                    <p className="text-xs text-[#B7CFC0] mt-0.5">
                      {CAFE_INFO.neighborhood}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B7CFC0] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{CAFE_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B7CFC0] shrink-0" aria-hidden="true" />
                  <span>{CAFE_INFO.email}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${CAFE_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#F4F1EA] text-[#1D382B] px-5 py-2.5 text-xs font-semibold hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Kami</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReservationOpen(true)}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/30 text-[#F4F1EA] px-5 py-2.5 text-xs font-semibold hover:bg-white/10 transition-colors"
                >
                  Reservasi Meja
                </button>
              </div>
            </article>
          </div>

          {/* Interactive PinCluster Map — Sekitar NAUCAFE */}
          <div className="mt-5 rounded-[24px] bg-white border border-[#1A1A18]/8 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 flex flex-col gap-2">
              <p className="micro-label text-[#315743]">Peta Interaktif</p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1A18]">
                Titik Sekitar Gerai
              </h3>
              <p className="text-sm text-[#63635E] leading-relaxed">
                Ketuk angka pada peta untuk membuka sebaran titik terdekat di sekitar
                NAUCAFE — mulai dari area parkir, halte, hingga taman teduh.
              </p>
            </div>
            <div className="lg:col-span-7">
              <PinCluster
                pins={NEARBY_PINS}
                defaultValue="dapur-hijau"
                defaultOpen={false}
                surfaceColor="#1D382B"
                inkColor="#F4F1EA"
                radius={76}
                pinSize={40}
                showLines
                showDetails
                ariaLabel="Titik lokasi sekitar NAUCAFE"
              />
            </div>
          </div>
        </section>

        {/* 6. Bottom Footer CTA Banner */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16">
          <div className="rounded-[24px] bg-[#1D382B] text-[#F4F1EA] px-7 sm:px-12 py-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-xl">
              <p className="micro-label text-[#B7CFC0]">NAUCAFE · Jakarta</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium leading-tight">
                <ScrollFloat
                  as="span"
                  effect="float"
                  splitBy="chars"
                  direction="up"
                  order="start"
                  fromColor="currentColor"
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.03}
                  distance={120}
                  stretch={2.3}
                  smoothing={0}
                  containerClassName="inline-block align-bottom"
                >
                  Siapkan waktu untuk makan
                </ScrollFloat>{' '}
                <span className="italic text-[#C8DDD0]">yang tenang.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setReservationOpen(true)}
                className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#F4F1EA] text-[#1D382B] px-7 py-3 text-sm font-semibold hover:bg-white active:scale-[0.98] transition-all"
              >
                Reservasi Meja
              </button>
              <button
                type="button"
                onClick={handleJumpToMenu}
                className="min-h-[48px] inline-flex items-center justify-center rounded-full border border-white/30 text-[#F4F1EA] px-7 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Lihat Daftar Menu
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#1A1A18]/8 py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#63635E]">
          <p className="font-editorial text-base text-[#1A1A18]">
            <span className="font-bold">NAU</span>
            <span className="italic text-[#315743]">CAFE</span>
          </p>
          <p>© {new Date().getFullYear()} NAUCAFE. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateSection('menu')}
              className="hover:text-[#1D382B] transition-colors"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navigateSection('ruang')}
              className="hover:text-[#1D382B] transition-colors"
            >
              Ruang
            </button>
            <button
              type="button"
              onClick={() => navigateSection('kontak')}
              className="hover:text-[#1D382B] transition-colors"
            >
              Kontak
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
        onConfirm={handleConfirmReservation}
      />

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAdd={addDishToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onCheckoutComplete={handleCheckoutComplete}
      />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1D382B] text-[#F4F1EA] px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap animate-soft-enter"
        >
          <Check className="w-4 h-4 text-[#C8DDD0] shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
