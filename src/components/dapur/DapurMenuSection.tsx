import { useMemo, useState } from 'react';
import { ArrowRight, ChevronUp, Plus, Search, X } from 'lucide-react';
import {
  DAPUR_MENU,
  DietaryTag,
  Dish,
  DishCategory,
  MENU_CATEGORY_META,
  PREVIEW_CATEGORIES,
  formatRupiah,
} from '../../data/dapurHijauData';
import ScrollFloat from '../../ScrollFloat';
import RubberSegment from '../../RubberSegment';

interface DapurMenuSectionProps {
  isFullOpen: boolean;
  onToggleFull: (open?: boolean) => void;
  activeCategory: 'semua' | DishCategory;
  onCategoryChange: (cat: 'semua' | DishCategory) => void;
  onSelectDish: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

const CATEGORY_TABS: Array<{ value: 'semua' | DishCategory; label: string }> = [
  { value: 'semua', label: 'Semua' },
  { value: 'hidangan-utama', label: 'Hidangan Utama' },
  { value: 'nasi-mie', label: 'Nasi & Mie' },
  { value: 'kuah-rempah', label: 'Kuah & Rempah' },
  { value: 'kopi-teh', label: 'Kopi & Teh' },
  { value: 'camilan', label: 'Camilan & Roti' },
];

const DIETARY_FILTERS: Array<{ id: DietaryTag; label: string }> = [
  { id: 'semua', label: 'Semua' },
  { id: 'favorit', label: 'Pilihan Dapur' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'pedas', label: 'Bercita Rasa Pedas' },
];

export function DapurMenuSection({
  isFullOpen,
  onToggleFull,
  activeCategory,
  onCategoryChange,
  onSelectDish,
  onQuickAdd,
}: DapurMenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietary, setDietary] = useState<DietaryTag>('semua');

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DAPUR_MENU.filter((dish) => {
      const matchesCat =
        activeCategory === 'semua' || dish.category === activeCategory;
      const matchesDietary =
        dietary === 'semua' ||
        (dietary === 'favorit' && Boolean(dish.isSignature)) ||
        (dietary === 'vegetarian' && Boolean(dish.isVegetarian)) ||
        (dietary === 'pedas' &&
          (dish.spiceLevel === 'Pedas' || dish.spiceLevel === 'Sedang'));
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.shortDesc.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q);
      return matchesCat && matchesDietary && matchesSearch;
    });
  }, [activeCategory, dietary, searchQuery]);

  const handleOpenCategory = (category: DishCategory) => {
    onCategoryChange(category);
    onToggleFull(true);
    setTimeout(() => {
      document
        .getElementById('daftar-menu-lengkap')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <section
      id="menu"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20 scroll-mt-20"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-2">
          <p className="micro-label text-[#315743]">Pilihan</p>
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
            Menu Pilihan
          </ScrollFloat>
          <p className="text-sm sm:text-base text-[#63635E] max-w-xl leading-relaxed">
            Dimasak dari resep rumahan dengan bumbu segar harian. Pilih kategori untuk
            menjelajahi daftar lengkap atau pesan langsung dari meja Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !isFullOpen;
            onToggleFull(next);
            if (next) {
              setTimeout(() => {
                document
                  .getElementById('daftar-menu-lengkap')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 80);
            }
          }}
          className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#1D382B]/25 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1D382B] hover:bg-[#1D382B] hover:text-[#F4F1EA] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743]"
        >
          <span>
            {isFullOpen ? 'Tutup Daftar Lengkap' : 'Buka Daftar Menu Lengkap'}
          </span>
          {isFullOpen ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* 3-Column White Rounded Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {PREVIEW_CATEGORIES.map((card, index) => (
          <article
            key={card.category}
            className="rounded-[20px] bg-white border border-[#1A1A18]/8 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#315743]/35 transition-colors duration-150"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[#63635E]">
                <span className="tabular-nums text-[#315743]">0{index + 1}</span>
                <span className="tabular-nums text-[#1D382B]">{card.priceLabel}</span>
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#1A1A18]">
                {card.title}
              </h3>
              <p className="text-sm text-[#63635E] leading-relaxed">{card.description}</p>
            </div>

            <div className="flex flex-col gap-4 pt-4 border-t border-[#1A1A18]/8">
              <ul className="flex flex-col gap-1.5 text-sm text-[#1A1A18]">
                {card.highlights.map((name) => (
                  <li key={name} className="flex items-center justify-between gap-2">
                    <span className="truncate">{name}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleOpenCategory(card.category)}
                className="self-start inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#315743] hover:text-[#1D382B] transition-colors group"
              >
                <span>Lihat {card.title}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Expandable Full Interactive Menu */}
      {isFullOpen && (
        <div
          id="daftar-menu-lengkap"
          className="mt-10 rounded-[24px] bg-white border border-[#1A1A18]/8 p-5 sm:p-8 lg:p-10 scroll-mt-24 animate-soft-enter"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#1A1A18]/8">
            <div>
              <p className="micro-label text-[#315743]">Daftar Lengkap</p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1A18] mt-1">
                Semua Sajian NAUCAFE
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#63635E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari soto, nasi liwet, kopi..."
                aria-label="Cari menu NAUCAFE"
                className="w-full rounded-full border border-[#1A1A18]/12 bg-[#F4F1EA]/65 pl-10 pr-9 py-2.5 text-sm text-[#1A1A18] placeholder:text-[#63635E] focus:border-[#315743] focus:bg-white focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-[#EAE7DF] inline-flex items-center justify-center text-[#63635E]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs & Dietary Filter */}
          <div className="flex flex-col gap-4 py-6 border-b border-[#1A1A18]/8">
            <div>
              <RubberSegment
                options={CATEGORY_TABS}
                value={activeCategory}
                onChange={onCategoryChange}
                ariaLabel="Kategori menu"
                role="tablist"
                trackColor="#F4F1EA"
                thumbColor="#1D382B"
                activeTextColor="#F4F1EA"
                inactiveTextColor="#63635E"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {DIETARY_FILTERS.map((flt) => {
                  const active = dietary === flt.id;
                  return (
                    <button
                      key={flt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDietary(flt.id)}
                      className={`text-xs font-semibold py-1 border-b transition-colors whitespace-nowrap ${
                        active
                          ? 'text-[#1D382B] border-[#1D382B]'
                          : 'text-[#63635E] border-transparent hover:text-[#1A1A18]'
                      }`}
                    >
                      {flt.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-medium text-[#63635E] tabular-nums">
                {filteredDishes.length} sajian tersedia
              </span>
            </div>
          </div>

          {/* Menu Items Grid */}
          {filteredDishes.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <p className="font-editorial text-xl font-medium text-[#1A1A18]">
                Tidak ada sajian yang cocok
              </p>
              <p className="text-sm text-[#63635E]">
                Coba ubah kata kunci pencarian atau pilih kategori lain.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDietary('semua');
                  onCategoryChange('semua');
                }}
                className="rounded-full bg-[#1D382B] text-[#F4F1EA] px-5 py-2 text-xs font-semibold"
              >
                Tampilkan Semua Menu
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 pt-4">
              {filteredDishes.map((dish) => (
                <article
                  key={dish.id}
                  className="py-5 border-b border-[#1A1A18]/8 flex items-start justify-between gap-4 group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="text-left flex-1 min-w-0 flex items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] rounded-xl"
                  >
                    {dish.image && (
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#EAE7DF] shrink-0 hidden sm:block">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-[#63635E]">
                        <span className="text-[#315743]">
                          {MENU_CATEGORY_META[dish.category].label}
                        </span>
                        {dish.isSignature && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Pilihan Dapur</span>
                          </>
                        )}
                        {dish.isVegetarian && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Vegetarian</span>
                          </>
                        )}
                        {dish.spiceLevel && dish.spiceLevel !== 'Tidak Pedas' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{dish.spiceLevel}</span>
                          </>
                        )}
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#1A1A18] group-hover:text-[#315743] transition-colors">
                        {dish.name}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#63635E] leading-relaxed line-clamp-2">
                        {dish.shortDesc}
                      </p>
                    </div>
                  </button>

                  <div className="flex flex-col items-end gap-2.5 shrink-0 pt-1">
                    <span className="text-sm font-bold text-[#1D382B] tabular-nums whitespace-nowrap">
                      {formatRupiah(dish.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(dish)}
                      aria-label={`Tambah ${dish.name} ke keranjang`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F4F1EA] hover:bg-[#1D382B] hover:text-[#F4F1EA] text-[#1D382B] px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743]"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tambah</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
