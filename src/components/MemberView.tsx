import {
  ArrowLeft,
  Award,
  ChevronRight,
  Heart,
  ReceiptText,
  Sparkles,
  Store,
} from 'lucide-react';
import { FULFILLMENT_META, MEMBER_STAMPS_GOAL, formatIDR } from '../data/catalog';
import { MenuItem, OrderRecord, Screen } from '../types';
import { ProductImage } from './ProductImage';

interface MemberViewProps {
  memberStamps: number;
  favoriteItems: MenuItem[];
  orders: OrderRecord[];
  onBack: () => void;
  onSelectProduct: (item: MenuItem) => void;
  onNavigate: (screen: Screen) => void;
}

export function MemberView({
  memberStamps,
  favoriteItems,
  orders,
  onBack,
  onSelectProduct,
  onNavigate,
}: MemberViewProps) {
  const remaining = Math.max(0, MEMBER_STAMPS_GOAL - memberStamps);

  return (
    <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 lg:px-8 pb-28 lg:pb-16 animate-view-enter">
      <header className="pt-5 pb-4 lg:pt-8 lg:pb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke beranda"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <h1 className="font-display text-xl font-bold text-light-on-surface">
          Costra Member Club
        </h1>

        <button
          type="button"
          onClick={() => onNavigate('admin')}
          aria-label="Buka Panel Admin & Kontak"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-secondary hover:bg-light-surface-container transition-colors"
        >
          <Store className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <main className="flex flex-col gap-6">
        {/* Loyalty Stamp Card */}
        <section className="rounded-3xl bg-light-primary text-light-on-primary p-6 lg:p-8 shadow-[var(--shadow-costra-lg)] flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-tagline text-2xl font-semibold text-light-secondary-container">
                costra regulars
              </p>
              <h2 className="text-xl lg:text-2xl font-extrabold">
                {remaining > 0
                  ? `${remaining} cap lagi untuk kopi gratis`
                  : 'Selamat! Kopi gratis siap dipakai'}
              </h2>
              <p className="text-sm opacity-85">
                Setiap transaksi selesai otomatis menambah +1 cap member.
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 px-4 py-2 text-center shrink-0">
              <span className="text-2xl font-extrabold tabular-nums leading-none block">
                {memberStamps}/{MEMBER_STAMPS_GOAL}
              </span>
              <span className="text-xs font-semibold opacity-90">Cap</span>
            </div>
          </div>

          <div className="grid grid-cols-8 gap-2">
            {Array.from({ length: MEMBER_STAMPS_GOAL }).map((_, i) => {
              const filled = i < memberStamps;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-full flex items-center justify-center transition-colors ${
                    filled
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-white/15 text-white/50'
                  }`}
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Favorites */}
          <section className="lg:col-span-6 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-light-secondary" aria-hidden="true" />
              <h2 className="text-lg font-bold text-light-on-surface">
                Favorit Tersimpan
              </h2>
            </div>

            {favoriteItems.length === 0 ? (
              <div className="rounded-3xl bg-light-surface-container-lowest p-6 text-center shadow-[var(--shadow-costra)] text-sm text-light-on-surface-variant">
                Belum ada menu favorit. Ketuk ikon hati pada detail menu untuk menyimpan.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {favoriteItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left rounded-3xl bg-light-surface-container-lowest p-3 shadow-[var(--shadow-costra)] flex items-center justify-between gap-3 hover:shadow-[var(--shadow-costra-lg)] transition-shadow"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-light-surface-container-low shrink-0">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          fallbackVariant={item.fallbackVariant}
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-light-on-surface truncate">
                          {item.name}
                        </span>
                        <span className="text-xs font-semibold text-light-primary tabular-nums">
                          {formatIDR(item.price)}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Order History */}
          <section className="lg:col-span-6 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ReceiptText className="w-4 h-4 text-light-secondary" aria-hidden="true" />
              <h2 className="text-lg font-bold text-light-on-surface">Riwayat Pesanan</h2>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-3xl bg-light-surface-container-lowest p-6 text-center shadow-[var(--shadow-costra)] text-sm text-light-on-surface-variant">
                Belum ada pesanan selesai. Pesanan pertamamu akan muncul di sini.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {orders.slice(0, 5).map((order) => (
                  <article
                    key={order.id}
                    className="rounded-3xl bg-light-surface-container-lowest p-4 shadow-[var(--shadow-costra)] flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-light-on-surface-variant">
                      <span className="tabular-nums font-bold text-light-on-surface">
                        {order.id}
                      </span>
                      <span>
                        {FULFILLMENT_META[order.fulfillment].shortLabel} · {order.status}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-light-on-surface-variant line-clamp-1">
                      {order.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                    </p>
                    <div className="flex items-center justify-between text-sm pt-1 border-t border-light-outline-variant/40">
                      <span className="text-xs font-medium text-light-on-surface-variant tabular-nums">
                        {order.createdAt}
                      </span>
                      <span className="font-bold text-light-primary tabular-nums">
                        {formatIDR(order.total)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Quick Links to Admin & Splash Onboarding */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="rounded-3xl bg-light-surface-container-lowest p-4 shadow-[var(--shadow-costra)] flex items-center justify-between gap-3 text-left hover:shadow-[var(--shadow-costra-lg)] transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-light-on-surface">
                  Panel Admin &amp; Kontak
                </span>
                <span className="text-xs font-medium text-light-on-surface-variant">
                  Status gerai, WhatsApp, kelola menu
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('onboarding')}
            className="rounded-3xl bg-light-surface-container-lowest p-4 shadow-[var(--shadow-costra)] flex items-center justify-between gap-3 text-left hover:shadow-[var(--shadow-costra-lg)] transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-light-on-surface">
                  Lihat Intro Costra
                </span>
                <span className="text-xs font-medium text-light-on-surface-variant">
                  Putar ulang halaman onboarding
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" />
          </button>
        </section>
      </main>
    </div>
  );
}
