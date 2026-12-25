import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  FULFILLMENT_META,
  MEMBER_STAMPS_GOAL,
  TAX_RATE,
  formatIDR,
} from '../data/catalog';
import { CartItem, FulfillmentMode, OrderRecord, StoreSettings } from '../types';
import { ProductImage } from './ProductImage';

interface CartCheckoutViewProps {
  items: CartItem[];
  fulfillment: FulfillmentMode;
  onFulfillmentChange: (mode: FulfillmentMode) => void;
  storeSettings: StoreSettings;
  onUpdateStoreSettings: (patch: Partial<StoreSettings>) => void;
  memberStamps: number;
  freeCoffeeAvailable: boolean;
  onToggleUseFreeCoffee: () => void;
  useFreeCoffee: boolean;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onBack: () => void;
  onAddMore: () => void;
  onPlaceOrder: (summary: {
    subtotal: number;
    tax: number;
    shipping: number;
    discount: number;
    total: number;
    fulfillmentLabel: string;
    fulfillmentSub: string;
  }) => OrderRecord;
  onViewMember: () => void;
}

export function CartCheckoutView({
  items,
  fulfillment,
  onFulfillmentChange,
  storeSettings,
  onUpdateStoreSettings,
  memberStamps,
  freeCoffeeAvailable,
  onToggleUseFreeCoffee,
  useFreeCoffee,
  onUpdateQuantity,
  onRemoveItem,
  onBack,
  onAddMore,
  onPlaceOrder,
  onViewMember,
}: CartCheckoutViewProps) {
  const [editingLocation, setEditingLocation] = useState(false);
  const [addressDraft, setAddressDraft] = useState(storeSettings.deliveryAddress);
  const [tableDraft, setTableDraft] = useState(storeSettings.tableNumber);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cheapestDrink = items
    .filter((it) => it.category === 'coffee' || it.category === 'matcha')
    .reduce<number | null>((min, it) => (min === null || it.price < min ? it.price : min), null);
  const discount =
    useFreeCoffee && freeCoffeeAvailable && cheapestDrink !== null ? cheapestDrink : 0;
  const taxableSubtotal = Math.max(0, subtotal - discount);
  const tax = Math.round(taxableSubtotal * TAX_RATE);
  const shipping =
    fulfillment === 'delivery' && subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD
      ? DELIVERY_FEE
      : 0;
  const total = taxableSubtotal + tax + shipping;

  const fulfillmentTitle =
    fulfillment === 'pickup'
      ? storeSettings.branchName
      : fulfillment === 'delivery'
        ? storeSettings.deliveryAddress
        : storeSettings.tableNumber;

  const fulfillmentSub = FULFILLMENT_META[fulfillment].estimate;
  const nextStampPreview = Math.min(MEMBER_STAMPS_GOAL, memberStamps + 1);

  const handleSaveLocation = () => {
    if (fulfillment === 'delivery' && addressDraft.trim()) {
      onUpdateStoreSettings({ deliveryAddress: addressDraft.trim() });
    } else if (fulfillment === 'table' && tableDraft.trim()) {
      onUpdateStoreSettings({ tableNumber: tableDraft.trim() });
    }
    setEditingLocation(false);
  };

  const handleCheckout = () => {
    if (items.length === 0 || !storeSettings.isOpen) return;
    const order = onPlaceOrder({
      subtotal,
      tax,
      shipping,
      discount,
      total,
      fulfillmentLabel: fulfillmentTitle,
      fulfillmentSub,
    });
    setConfirmedOrder(order);
  };

  // Post-order confirmation receipt view
  if (confirmedOrder) {
    return (
      <div className="w-full max-w-md lg:max-w-2xl mx-auto px-5 lg:px-8 py-8 lg:py-14 animate-view-enter">
        <div className="rounded-3xl bg-light-surface-container-lowest p-6 lg:p-8 shadow-[var(--shadow-costra)] flex flex-col items-center text-center gap-5">
          <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="font-tagline text-2xl font-semibold text-light-secondary">
              terima kasih
            </p>
            <h1 className="font-display text-2xl lg:text-3xl font-extrabold text-light-on-surface">
              Pesanan Berhasil Dibuat
            </h1>
            <p className="text-sm font-medium text-light-on-surface-variant">
              Pesanan <span className="font-bold tabular-nums">{confirmedOrder.id}</span>{' '}
              sedang disiapkan oleh barista kami.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-light-surface-container-low p-4 text-left flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-semibold text-light-on-surface-variant">
              <span>{FULFILLMENT_META[confirmedOrder.fulfillment].longLabel}</span>
              <span>{confirmedOrder.status}</span>
            </div>
            <p className="text-sm font-bold text-light-on-surface">
              {confirmedOrder.fulfillmentLabel}
            </p>
            <div className="border-t border-light-outline-variant/60 pt-3 flex flex-col gap-1.5">
              {confirmedOrder.items.map((line, i) => (
                <div
                  key={`${line.name}-${i}`}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-light-on-surface">
                    {line.quantity}x {line.name}
                  </span>
                  <span className="font-semibold text-light-on-surface tabular-nums">
                    {formatIDR(line.price * line.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-light-outline-variant/60 pt-3 flex items-center justify-between">
              <span className="text-sm font-bold text-light-on-surface">Total Dibayar</span>
              <span className="text-lg font-extrabold text-light-primary tabular-nums">
                {formatIDR(confirmedOrder.total)}
              </span>
            </div>
          </div>

          {confirmedOrder.earnedStamp && (
            <p className="text-xs font-bold text-light-secondary">
              +1 Cap Member Costra berhasil ditambahkan ke akunmu.
            </p>
          )}

          <div className="w-full flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onViewMember}
              className="flex-1 min-h-[46px] rounded-full bg-light-surface-container-low text-light-secondary px-5 py-3 text-sm font-bold hover:bg-light-surface-container transition-colors"
            >
              Lihat Riwayat &amp; Cap
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 min-h-[46px] rounded-full bg-light-primary text-light-on-primary px-5 py-3 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 transition-opacity"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 lg:px-8 pb-32 lg:pb-16 animate-view-enter">
      {/* Contextual Header */}
      <header className="pt-5 pb-4 lg:pt-8 lg:pb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke beranda"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <h1 className="font-display text-xl font-bold text-light-on-surface">
          Keranjang
        </h1>

        <button
          type="button"
          onClick={onAddMore}
          className="min-h-[40px] rounded-full bg-light-surface-container-low hover:bg-light-surface-container px-4 py-2 text-xs font-bold text-light-secondary transition-colors whitespace-nowrap"
        >
          + Menu
        </button>
      </header>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-light-surface-container-lowest p-10 text-center shadow-[var(--shadow-costra)] flex flex-col items-center gap-4 mt-4">
          <div className="w-16 h-16 rounded-full bg-light-surface-container-low text-light-secondary flex items-center justify-center">
            <ShoppingBag className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold text-light-on-surface">
              Keranjang Masih Kosong
            </h2>
            <p className="text-sm font-medium text-light-on-surface-variant max-w-xs">
              Pilih kopi hangat atau croissant favoritmu untuk mulai memesan di Costra.
            </p>
          </div>
          <button
            type="button"
            onClick={onAddMore}
            className="min-h-[46px] rounded-full bg-light-primary text-light-on-primary px-7 py-3 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 transition-opacity"
          >
            Jelajahi Menu
          </button>
        </div>
      ) : (
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Fulfillment + Cart Items */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Fulfillment Selector Card */}
            <section className="rounded-3xl bg-light-surface-container-lowest p-4 shadow-[var(--shadow-costra)] flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-1 rounded-full bg-light-surface-container-low p-1">
                {(['pickup', 'delivery', 'table'] as FulfillmentMode[]).map((mode) => {
                  const active = fulfillment === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        onFulfillmentChange(mode);
                        setEditingLocation(false);
                      }}
                      className={`min-h-[40px] rounded-full py-2 px-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        active
                          ? 'bg-light-primary text-light-on-primary shadow-sm'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {FULFILLMENT_META[mode].longLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (fulfillment !== 'pickup') setEditingLocation((v) => !v);
                }}
                className={`text-left flex items-center justify-between gap-3 rounded-2xl p-1 -m-1 transition-colors ${
                  fulfillment !== 'pickup' ? 'hover:bg-light-surface-container-low' : 'cursor-default'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    {fulfillment === 'pickup' ? (
                      <Store className="w-5 h-5" aria-hidden="true" />
                    ) : fulfillment === 'delivery' ? (
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-light-on-surface truncate">
                      {fulfillmentTitle}
                    </span>
                    <span className="text-xs font-medium text-light-on-surface-variant">
                      {fulfillmentSub}
                    </span>
                  </div>
                </div>
                {fulfillment !== 'pickup' && (
                  <ChevronRight
                    className={`w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform ${
                      editingLocation ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>

              {editingLocation && fulfillment === 'delivery' && (
                <div className="flex gap-2 pt-1 border-t border-light-outline-variant/40">
                  <input
                    type="text"
                    value={addressDraft}
                    onChange={(e) => setAddressDraft(e.target.value)}
                    placeholder="Masukkan alamat pengantaran"
                    className="flex-1 rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveLocation}
                    className="rounded-xl bg-light-primary text-light-on-primary px-4 py-2 text-xs font-bold"
                  >
                    Simpan
                  </button>
                </div>
              )}

              {editingLocation && fulfillment === 'table' && (
                <div className="flex gap-2 pt-1 border-t border-light-outline-variant/40">
                  <input
                    type="text"
                    value={tableDraft}
                    onChange={(e) => setTableDraft(e.target.value)}
                    placeholder="Contoh: Meja 07 • Lantai 1"
                    className="flex-1 rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveLocation}
                    className="rounded-xl bg-light-primary text-light-on-primary px-4 py-2 text-xs font-bold"
                  >
                    Simpan
                  </button>
                </div>
              )}
            </section>

            {/* Cart Items List */}
            <section className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-bold text-light-on-surface">Pesanan Kamu</h2>
                <span className="text-xs font-semibold text-light-secondary tabular-nums">
                  {totalItems} Item
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <article
                    key={item.cartId}
                    className="rounded-3xl bg-light-surface-container-lowest p-3 shadow-[var(--shadow-costra)] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-light-surface-container-low shrink-0">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          fallbackVariant={item.fallbackVariant}
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <h3 className="text-sm lg:text-base font-bold text-light-on-surface truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-light-on-surface-variant truncate">
                          {item.customizationSummary}
                        </p>
                        <span className="text-sm font-bold text-light-primary tabular-nums mt-0.5">
                          {formatIDR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          item.quantity === 1
                            ? onRemoveItem(item.cartId)
                            : onUpdateQuantity(item.cartId, -1)
                        }
                        aria-label={
                          item.quantity === 1
                            ? `Hapus ${item.name}`
                            : `Kurangi jumlah ${item.name}`
                        }
                        className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                      >
                        {item.quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5 text-light-error" aria-hidden="true" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <span className="text-sm font-bold text-light-on-surface px-1.5 tabular-nums min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        aria-label={`Tambah jumlah ${item.name}`}
                        className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Member Promo + Order Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4">
            {/* Member Promo Card */}
            <section className="rounded-3xl bg-light-surface-container-low p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Award
                  className="w-5 h-5 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-light-on-surface">
                    {freeCoffeeAvailable && cheapestDrink !== null
                      ? 'Reward Kopi Gratis Tersedia'
                      : '+1 Cap Member Otomatis'}
                  </span>
                  <span className="text-xs font-medium text-light-on-surface-variant">
                    {freeCoffeeAvailable && cheapestDrink !== null
                      ? `Hemat ${formatIDR(cheapestDrink)} untuk 1 minuman`
                      : 'Setelah pesanan selesai'}
                  </span>
                </div>
              </div>

              {freeCoffeeAvailable && cheapestDrink !== null ? (
                <button
                  type="button"
                  onClick={onToggleUseFreeCoffee}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    useFreeCoffee
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-secondary-container text-light-on-secondary-container'
                  }`}
                >
                  {useFreeCoffee ? 'Dipakai' : 'Pakai'}
                </button>
              ) : (
                <span className="rounded-full bg-light-secondary-container text-light-on-secondary-container px-2.5 py-1 text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
                  {nextStampPreview} / {MEMBER_STAMPS_GOAL}
                </span>
              )}
            </section>

            {/* Order Summary Card */}
            <section className="rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-light-on-surface-variant tabular-nums">
                  Subtotal ({totalItems} item)
                </span>
                <span className="font-bold text-light-on-surface tabular-nums">
                  {formatIDR(subtotal)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-light-secondary">
                    Reward Member (Kopi Gratis)
                  </span>
                  <span className="font-bold text-light-secondary tabular-nums">
                    -{formatIDR(discount)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-light-on-surface-variant">
                  Biaya Kemasan
                </span>
                <span className="font-semibold text-light-secondary">Gratis</span>
              </div>

              {fulfillment === 'delivery' && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-light-on-surface-variant">
                    Ongkir Delivery
                  </span>
                  <span className="font-semibold text-light-on-surface tabular-nums">
                    {shipping === 0 ? 'Gratis' : formatIDR(shipping)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-light-on-surface-variant">
                  Pajak (10%)
                </span>
                <span className="font-bold text-light-on-surface tabular-nums">
                  {formatIDR(tax)}
                </span>
              </div>

              <div className="border-t border-light-outline-variant pt-3 flex items-center justify-between">
                <span className="text-base font-bold text-light-on-surface">
                  Total Pembayaran
                </span>
                <span className="text-xl font-extrabold text-light-primary tabular-nums">
                  {formatIDR(total)}
                </span>
              </div>

              {!storeSettings.isOpen && (
                <p className="text-xs font-bold text-light-error pt-1">
                  Gerai sedang tutup sementara. Pesanan baru tidak dapat dikirim saat ini.
                </p>
              )}

              <button
                type="button"
                disabled={!storeSettings.isOpen}
                onClick={handleCheckout}
                className="hidden lg:inline-flex mt-2 w-full min-h-[50px] items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3.5 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">
                  Pesan Sekarang • {formatIDR(total)}
                </span>
              </button>
            </section>
          </div>
        </main>
      )}

      {/* Mobile Sticky Bottom Checkout Bar */}
      {items.length > 0 && (
        <footer className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-light-surface-container-lowest px-5 py-3.5 shadow-[var(--shadow-costra-lg)] rounded-t-3xl">
          <button
            type="button"
            disabled={!storeSettings.isOpen}
            onClick={handleCheckout}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 text-sm font-bold shadow-[var(--shadow-costra)] active:scale-[0.98] transition-transform disabled:opacity-40"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Pesan Sekarang • {formatIDR(total)}</span>
          </button>
        </footer>
      )}
    </div>
  );
}
