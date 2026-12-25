import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  FULFILLMENT_META,
  HERO_ONBOARDING_IMAGE,
  MEMBER_STAMPS_GOAL,
  formatIDR,
} from '../data/catalog';
import { FulfillmentMode, MenuCategory, MenuItem, Screen, StoreSettings } from '../types';
import { CroissantMark, SmallCroissantBadge } from './Icons';
import { ProductImage } from './ProductImage';

interface HomeMenuViewProps {
  menuItems: MenuItem[];
  fulfillment: FulfillmentMode;
  onFulfillmentChange: (mode: FulfillmentMode) => void;
  memberStamps: number;
  cartCount: number;
  storeSettings: StoreSettings;
  onSelectProduct: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  onNavigate: (screen: Screen) => void;
  catalogRef: React.RefObject<HTMLElement | null>;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function HomeMenuView({
  menuItems,
  fulfillment,
  onFulfillmentChange,
  memberStamps,
  cartCount,
  storeSettings,
  onSelectProduct,
  onQuickAdd,
  onNavigate,
  catalogRef,
}: HomeMenuViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategory>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const featuredCoffees = useMemo(
    () => menuItems.filter((item) => item.featuredCoffee).slice(0, 4),
    [menuItems],
  );

  const filteredCatalog = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = menuItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.origin && item.origin.toLowerCase().includes(query));
      const matchesAvailability = !onlyAvailable || item.available;
      return matchesCat && matchesQuery && matchesAvailability;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort(
        (a, b) => Number(Boolean(b.featuredFavorite)) - Number(Boolean(a.featuredFavorite)),
      );
    }

    return list;
  }, [menuItems, searchQuery, selectedCategory, sortBy, onlyAvailable]);

  const stampsRemaining = Math.max(0, MEMBER_STAMPS_GOAL - memberStamps);

  const handleFocusSearch = () => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => searchInputRef.current?.focus(), 200);
  };

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full max-w-md lg:max-w-6xl mx-auto px-5 lg:px-8 pb-28 lg:pb-16 animate-view-enter">
      {/* Mobile Header (mirrors Stitch Home & Menu exactly) */}
      <header className="lg:hidden pt-5 pb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-secondary flex items-center justify-center shrink-0">
            <CroissantMark className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-lg font-extrabold text-light-on-surface leading-none">
              costra
            </span>
            <span className="text-[11px] font-bold text-light-secondary tracking-wider mt-0.5">
              BAKERY &amp; CAFE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleFocusSearch}
            aria-label="Cari menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('cart')}
            aria-label="Buka keranjang belanja"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center text-[11px] font-bold tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-7 lg:gap-10 lg:pt-8">
        {/* Store Closed Alert (synced with Panel Admin toggle) */}
        {!storeSettings.isOpen && (
          <div
            role="status"
            className="rounded-2xl bg-light-error-container text-light-on-error-container px-4 py-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Store className="w-5 h-5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold">Gerai Sedang Tutup Sementara</span>
                <span className="text-xs font-medium opacity-90">
                  Kamu tetap dapat melihat menu. Buka kembali dari Panel Admin.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-xs font-bold underline whitespace-nowrap shrink-0"
            >
              Panel Admin
            </button>
          </div>
        )}

        {/* Hero Section with Soft Decorative Circles */}
        <section className="relative overflow-hidden rounded-3xl bg-light-surface-container-lowest p-6 lg:p-10 shadow-[var(--shadow-costra)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 lg:w-72 lg:h-72 rounded-full bg-light-secondary-container opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -bottom-12 w-36 h-36 rounded-full bg-light-surface-container-low opacity-90"
          />

          <div className="relative z-10 lg:col-span-7 flex flex-col items-start gap-3">
            <p className="font-tagline text-[28px] lg:text-[34px] font-semibold text-light-secondary leading-tight">
              awake your senses
            </p>
            <h1 className="font-display text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] font-extrabold tracking-tight text-light-on-surface text-balance">
              Freshly Baked,
              <br />
              Brewed Daily
            </h1>
            <p className="text-sm lg:text-base font-medium text-light-on-surface-variant max-w-md leading-relaxed">
              Roti panggang hangat dan kopi pilihan setiap pagi untuk menemani harimu di{' '}
              {storeSettings.branchName}.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleScrollToCatalog}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="hidden lg:inline-flex min-h-[44px] items-center justify-center rounded-full bg-light-surface-container-low text-light-secondary px-5 py-3 text-sm font-bold hover:bg-light-surface-container transition-colors duration-150"
              >
                Info Gerai &amp; Kontak
              </button>
            </div>
          </div>

          {/* Desktop Hero Photo (keeps desktop balanced and airy) */}
          <div className="hidden lg:block relative z-10 lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-[var(--shadow-costra)] bg-light-surface-container-low">
              <ProductImage
                src={HERO_ONBOARDING_IMAGE}
                alt="Latte hangat dan butter croissant di Costra Kemang"
                fallbackVariant="latte"
              />
            </div>
          </div>
        </section>

        {/* Coffee Single Origin Grid (2-col mobile / 4-col desktop) */}
        <section aria-label="Kategori Coffee" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-headline text-xl lg:text-2xl font-bold text-light-on-surface">
              Coffee
            </h2>
            <span className="text-xs lg:text-sm font-semibold text-light-secondary">
              Single Origin &amp; Blend
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
            {featuredCoffees.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="text-left h-full rounded-3xl bg-light-surface-container-lowest p-2.5 shadow-[var(--shadow-costra)] flex flex-col gap-2.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-costra-lg)] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-light-surface-container-low">
                  <ProductImage
                    src={item.image}
                    alt={item.shortName || item.name}
                    fallbackVariant={item.fallbackVariant}
                  />
                </div>
                <div className="flex flex-col gap-1 px-1 pb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center shrink-0">
                      <SmallCroissantBadge className="w-3 h-3" />
                    </span>
                    <span className="text-xs font-semibold text-light-secondary">
                      costra
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-light-on-surface leading-snug">
                    {item.shortName || item.name}
                  </h3>
                  <ul className="flex flex-col gap-0.5 text-xs font-semibold text-light-on-surface-variant">
                    <li>Asal: {item.origin || 'House Blend'}</li>
                    <li>Roast: {item.roast || 'Medium'}</li>
                  </ul>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Fulfillment Mode Selector + Costra Member Club (side-by-side on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          <section
            aria-label="Metode pemesanan"
            className="lg:col-span-5 grid grid-cols-3 gap-1.5 rounded-full bg-light-surface-container-low p-1.5"
          >
            {(['pickup', 'delivery', 'table'] as FulfillmentMode[]).map((mode) => {
              const active = fulfillment === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFulfillmentChange(mode)}
                  className={`min-h-[42px] rounded-full py-2 px-2 text-xs font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    active
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {FULFILLMENT_META[mode].shortLabel}
                </button>
              );
            })}
          </section>

          <button
            type="button"
            onClick={() => onNavigate('member')}
            className="lg:col-span-7 text-left rounded-3xl bg-light-surface-container-lowest p-4 shadow-[var(--shadow-costra)] flex items-center justify-between gap-4 hover:shadow-[var(--shadow-costra-lg)] active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <h2 className="text-base font-bold text-light-on-surface">
                  Costra Member Club
                </h2>
              </div>
              <p className="text-sm font-medium text-light-on-surface-variant">
                {stampsRemaining > 0
                  ? `${stampsRemaining} cap lagi untuk kopi gratis`
                  : 'Kopi gratis siap ditukarkan sekarang'}
              </p>
              <div
                className="flex items-center gap-1 pt-1"
                aria-label={`${memberStamps} dari ${MEMBER_STAMPS_GOAL} cap terkumpul`}
              >
                {Array.from({ length: MEMBER_STAMPS_GOAL }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-5 h-2 rounded-full transition-colors ${
                      i < memberStamps
                        ? 'bg-light-secondary'
                        : 'bg-light-surface-container-high'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-light-secondary-container text-light-on-secondary-container px-4 py-2 flex flex-col items-center shrink-0">
              <span className="text-xl font-bold tabular-nums leading-tight">
                {memberStamps}/{MEMBER_STAMPS_GOAL}
              </span>
              <span className="text-xs font-semibold">Cap</span>
            </div>
          </button>
        </div>

        {/* Search + Filter & Category Chips */}
        <section ref={catalogRef} id="menu-catalog" className="flex flex-col gap-4 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex-1 flex items-center gap-2.5 rounded-full bg-light-surface-container-lowest pl-4 pr-2 py-1.5 shadow-[var(--shadow-costra)]"
            >
              <Search
                className="w-[18px] h-[18px] text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari kopi atau roti"
                placeholder="Cari croissant, latte, atau matcha..."
                className="w-full min-h-[36px] border-0 bg-transparent p-0 text-sm font-medium text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                aria-label="Filter menu"
                aria-expanded={showFilters}
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  showFilters
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-secondary hover:bg-light-surface-container'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Category Filter Chips */}
            <div
              role="group"
              aria-label="Kategori menu"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
            >
              {CATEGORY_LABELS.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 min-h-[40px] inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-bold shadow-[var(--shadow-costra)] whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Filter Panel */}
          {showFilters && (
            <div className="rounded-2xl bg-light-surface-container-low p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-light-on-surface-variant mr-1">
                  Urutkan:
                </span>
                {(
                  [
                    { id: 'featured', label: 'Favorit' },
                    { id: 'price-asc', label: 'Termurah' },
                    { id: 'price-desc', label: 'Tertinggi' },
                  ] as Array<{ id: SortOption; label: string }>
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                      sortBy === opt.id
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-light-on-surface cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span>Hanya yang tersedia</span>
              </label>
            </div>
          )}

          {/* Menu Grid */}
          <div className="flex items-baseline justify-between gap-4 pt-1">
            <h2 className="font-headline text-xl lg:text-2xl font-bold text-light-on-surface">
              Favorit Hari Ini
            </h2>
            <span className="text-xs lg:text-sm font-semibold text-light-secondary">
              Costra Kemang ·{' '}
              <span className="tabular-nums">{filteredCatalog.length} menu</span>
            </span>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="rounded-3xl bg-light-surface-container-lowest p-10 text-center shadow-[var(--shadow-costra)] flex flex-col items-center gap-3">
              <p className="text-base font-bold text-light-on-surface">
                Menu tidak ditemukan
              </p>
              <p className="text-sm font-medium text-light-on-surface-variant max-w-xs">
                Coba gunakan kata kunci lain atau tampilkan semua kategori Costra.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setOnlyAvailable(false);
                }}
                className="mt-1 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 text-xs font-bold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
              {filteredCatalog.map((item) => (
                <article
                  key={item.id}
                  className={`h-full rounded-3xl bg-light-surface-container-lowest p-2.5 shadow-[var(--shadow-costra)] flex flex-col justify-between gap-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[var(--shadow-costra-lg)] ${
                    !item.available ? 'opacity-60' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left flex flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-2xl"
                  >
                    <div className="w-full aspect-square rounded-2xl overflow-hidden bg-light-surface-container-low">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        fallbackVariant={item.fallbackVariant}
                      />
                    </div>
                    <div className="flex flex-col gap-0.5 px-1">
                      <h3 className="text-base font-bold text-light-on-surface leading-snug">
                        {item.shortName || item.name}
                      </h3>
                      <p className="text-xs lg:text-sm font-medium text-light-on-surface-variant line-clamp-1">
                        {item.tagline}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-1">
                    <span className="text-sm lg:text-base font-bold text-light-primary tabular-nums whitespace-nowrap">
                      {formatIDR(item.price)}
                    </span>
                    <button
                      type="button"
                      disabled={!item.available}
                      onClick={() => onQuickAdd(item)}
                      aria-label={`Tambah ${item.name} ke keranjang`}
                      className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0 hover:opacity-95 active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
