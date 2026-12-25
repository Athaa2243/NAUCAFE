import { useState } from 'react';
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CATEGORY_NAME_MAP, formatIDR } from '../data/catalog';
import { CartCustomization, MenuItem } from '../types';
import { ProductImage } from './ProductImage';

interface ProductDetailViewProps {
  item: MenuItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onAddToCart: (item: MenuItem, quantity: number, customization: CartCustomization) => void;
}

export function ProductDetailView({
  item,
  isFavorite,
  onToggleFavorite,
  onBack,
  onAddToCart,
}: ProductDetailViewProps) {
  const isPastry = item.category === 'pastry';
  const [size, setSize] = useState<'Regular (12 oz)' | 'Large'>('Regular (12 oz)');
  const [temp, setTemp] = useState<'Dingin (Es)' | 'Hangat'>('Dingin (Es)');
  const [sugar, setSugar] = useState<'Normal' | 'Less' | 'Tanpa Gula'>('Normal');
  const [serving, setServing] = useState<'Hangatkan' | 'Suhu Ruang'>('Hangatkan');
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(1);

  const sizeExtra = !isPastry && size === 'Large' ? 6000 : 0;
  const total = (item.price + sizeExtra) * qty;

  const handleAdd = () => {
    onAddToCart(item, qty, {
      size,
      sizeExtra,
      temp,
      sugar,
      serving: isPastry ? serving : undefined,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 lg:px-8 pb-32 lg:pb-16 animate-view-enter">
      {/* Contextual Header */}
      <header className="pt-5 pb-4 lg:pt-8 lg:pb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <span className="font-display text-lg font-bold text-light-on-surface">
          Detail Menu
        </span>

        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          aria-pressed={isFavorite}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-secondary shadow-[var(--shadow-costra)] active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Heart
            className="w-5 h-5"
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </header>

      {/* Main Layout: stacked mobile, 2-col sticky desktop */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Product Hero Image Card */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-3xl bg-light-surface-container-lowest p-2.5 shadow-[var(--shadow-costra)]">
          <div className="w-full aspect-square rounded-2xl overflow-hidden bg-light-surface-container-low">
            <ProductImage
              src={item.image}
              alt={item.name}
              fallbackVariant={item.fallbackVariant}
            />
          </div>
        </div>

        {/* Title, Description & Customization Module */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-light-secondary">
              <span>{CATEGORY_NAME_MAP[item.category]}</span>
              {item.origin && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Asal {item.origin}</span>
                </>
              )}
              {item.roast && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Roast {item.roast}</span>
                </>
              )}
            </div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-2xl lg:text-3xl font-extrabold text-light-on-surface text-balance">
                {item.name}
              </h1>
              <span className="font-headline text-xl font-bold text-light-primary tabular-nums shrink-0 pt-0.5">
                {formatIDR(item.price)}
              </span>
            </div>
            <p className="text-sm lg:text-base font-medium text-light-on-surface-variant leading-relaxed">
              {item.description}
            </p>
          </section>

          {/* Customization Options Card */}
          <section className="rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex flex-col gap-5">
            {isPastry ? (
              <div className="flex flex-col gap-2.5">
                <h2 className="text-base font-bold text-light-on-surface">Penyajian</h2>
                <div
                  className="grid grid-cols-2 gap-2.5"
                  role="radiogroup"
                  aria-label="Pilih penyajian"
                >
                  {(['Hangatkan', 'Suhu Ruang'] as const).map((opt) => {
                    const active = serving === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setServing(opt)}
                        className={`min-h-[44px] rounded-full py-2.5 px-4 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          active
                            ? 'bg-light-primary text-light-on-primary shadow-sm'
                            : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                {/* Size */}
                <div className="flex flex-col gap-2.5">
                  <h2 className="text-base font-bold text-light-on-surface">
                    Ukuran Gelas
                  </h2>
                  <div
                    className="grid grid-cols-2 gap-2.5"
                    role="radiogroup"
                    aria-label="Pilih ukuran gelas"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={size === 'Regular (12 oz)'}
                      onClick={() => setSize('Regular (12 oz)')}
                      className={`min-h-[44px] rounded-full py-2.5 px-3 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        size === 'Regular (12 oz)'
                          ? 'bg-light-primary text-light-on-primary shadow-sm'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      Regular (12 oz)
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={size === 'Large'}
                      onClick={() => setSize('Large')}
                      className={`min-h-[44px] rounded-full py-2.5 px-3 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        size === 'Large'
                          ? 'bg-light-primary text-light-on-primary shadow-sm'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      Large (+Rp 6.000)
                    </button>
                  </div>
                </div>

                {/* Temperature */}
                <div className="flex flex-col gap-2.5">
                  <h2 className="text-base font-bold text-light-on-surface">Suhu</h2>
                  <div
                    className="grid grid-cols-2 gap-2.5"
                    role="radiogroup"
                    aria-label="Pilih suhu"
                  >
                    {(['Dingin (Es)', 'Hangat'] as const).map((opt) => {
                      const active = temp === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setTemp(opt)}
                          className={`min-h-[44px] rounded-full py-2.5 px-3 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'bg-light-primary text-light-on-primary shadow-sm'
                              : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sugar Level */}
                <div className="flex flex-col gap-2.5">
                  <h2 className="text-base font-bold text-light-on-surface">
                    Tingkat Manis
                  </h2>
                  <div
                    className="grid grid-cols-3 gap-2"
                    role="radiogroup"
                    aria-label="Pilih tingkat manis"
                  >
                    {(['Normal', 'Less', 'Tanpa Gula'] as const).map((opt) => {
                      const active = sugar === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSugar(opt)}
                          className={`min-h-[44px] rounded-full py-2 px-2 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Notes */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="item-notes"
                className="text-sm font-bold text-light-on-surface"
              >
                Catatan (opsional)
              </label>
              <input
                id="item-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isPastry
                    ? 'Contoh: Potong dua, pisahkan saus'
                    : 'Contoh: Sedikit es, ekstra shot'
                }
                className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm font-medium text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>

            {/* Desktop inline CTA */}
            <div className="hidden lg:flex items-center justify-between gap-4 pt-2 border-t border-light-outline-variant/50">
              <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-base font-bold text-light-on-surface px-2 tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                disabled={!item.available}
                onClick={handleAdd}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">
                  {item.available ? `Tambah • ${formatIDR(total)}` : 'Sedang Habis'}
                </span>
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Sticky Bottom Action Dock */}
      <footer className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-light-surface-container-lowest px-5 py-3.5 shadow-[var(--shadow-costra-lg)] rounded-t-3xl flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low px-2 py-1.5">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Kurangi jumlah"
            className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-base font-bold text-light-on-surface px-1.5 tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Tambah jumlah"
            className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          disabled={!item.available}
          onClick={handleAdd}
          className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-3 text-sm font-bold shadow-[var(--shadow-costra)] active:scale-[0.98] transition-transform disabled:opacity-40 whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums truncate">
            {item.available ? `Tambah • ${formatIDR(total)}` : 'Sedang Habis'}
          </span>
        </button>
      </footer>
    </div>
  );
}
