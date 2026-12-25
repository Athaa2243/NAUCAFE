import { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  MapPin,
  MessageCircle,
  PlusCircle,
  Store,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_NAME_MAP,
  FULFILLMENT_META,
  formatIDR,
  getDefaultImageForCategory,
  getFallbackVariantForCategory,
} from '../data/catalog';
import { MenuCategory, MenuItem, OrderRecord, OrderStatus, StoreSettings } from '../types';

interface AdminViewProps {
  storeSettings: StoreSettings;
  onToggleStoreOpen: () => void;
  menuItems: MenuItem[];
  onAddMenuItem: (item: MenuItem) => void;
  onToggleMenuAvailable: (id: string) => void;
  onDeleteMenuItem: (id: string) => void;
  orders: OrderRecord[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onBack: () => void;
}

export function AdminView({
  storeSettings,
  onToggleStoreOpen,
  menuItems,
  onAddMenuItem,
  onToggleMenuAvailable,
  onDeleteMenuItem,
  orders,
  onUpdateOrderStatus,
  onBack,
}: AdminViewProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MenuCategory>('coffee');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [origin, setOrigin] = useState('');
  const [savedLabel, setSavedLabel] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim() || !description.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      return;
    }

    const newItem: MenuItem = {
      id: `custom-${Date.now()}`,
      name: title.trim(),
      shortName: title.trim(),
      tagline: description.trim().slice(0, 32),
      description: description.trim(),
      category,
      price: numericPrice,
      image: getDefaultImageForCategory(category),
      fallbackVariant: getFallbackVariantForCategory(category),
      origin: category === 'coffee' ? origin.trim() || 'House Blend' : undefined,
      roast: category === 'coffee' ? 'Medium' : undefined,
      featuredCoffee: false,
      featuredFavorite: true,
      available: true,
      isCustom: true,
    };

    onAddMenuItem(newItem);
    setSavedLabel(`Tersimpan: ${newItem.name}`);
    setTitle('');
    setPrice('');
    setDescription('');
    setOrigin('');
    setTimeout(() => setSavedLabel(null), 4000);
  };

  return (
    <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 lg:px-8 pb-24 lg:pb-16 animate-view-enter">
      {/* Contextual Header */}
      <header className="pt-5 pb-4 lg:pt-8 lg:pb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke beranda"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-[var(--shadow-costra)] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <h1 className="font-display text-xl font-bold text-light-on-surface">
          Panel Admin &amp; Kontak
        </h1>

        <div
          className="w-11 h-11 rounded-full bg-light-surface-container-low text-light-secondary flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Store className="w-5 h-5" />
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Status Toko + Info Kontak */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* 1. Store Status Toggle Card */}
          <section aria-label="Status toko">
            <article className="rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-light-on-surface">Status Toko</h2>
                  <span
                    className={`text-xs font-bold ${
                      storeSettings.isOpen
                        ? 'text-light-secondary'
                        : 'text-light-error'
                    }`}
                  >
                    · {storeSettings.isOpen ? 'Buka' : 'Tutup'}
                  </span>
                </div>
                <p className="text-sm font-medium text-light-on-surface-variant">
                  {storeSettings.isOpen
                    ? 'Menerima pesanan pickup, delivery, dan meja'
                    : 'Gerai sedang tutup sementara'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={storeSettings.isOpen}
                aria-label="Ubah status toko buka atau tutup"
                onClick={onToggleStoreOpen}
                className={`relative inline-flex items-center w-14 h-8 rounded-full p-1 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  storeSettings.isOpen
                    ? 'bg-light-primary'
                    : 'bg-light-surface-container-highest'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full bg-light-on-primary shadow-sm transition-transform duration-150 ${
                    storeSettings.isOpen ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </article>
          </section>

          {/* 2. Info Kontak Gerai Card */}
          <section aria-label="Informasi kontak gerai">
            <article className="rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-light-on-surface">
                  Info Kontak Gerai
                </h2>
                <span className="font-tagline text-xl font-semibold text-light-secondary">
                  costra
                </span>
              </header>

              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-light-on-surface">
                      Alamat Gerai
                    </span>
                    <p className="text-sm font-medium text-light-on-surface-variant">
                      {storeSettings.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-light-on-surface">
                      Jam Operasional
                    </span>
                    <p className="text-sm font-medium text-light-on-surface-variant tabular-nums">
                      {storeSettings.hours}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${storeSettings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-3 text-sm font-bold shadow-sm hover:opacity-95 active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Hubungi via WhatsApp</span>
              </a>
            </article>
          </section>
        </div>

        {/* Right Column: Form Tambah Menu Baru */}
        <section aria-label="Form tambah menu baru" className="lg:col-span-7">
          <article className="rounded-3xl bg-light-surface-container-lowest p-5 lg:p-6 shadow-[var(--shadow-costra)] flex flex-col gap-4">
            <header className="flex flex-col gap-1">
              <h2 className="text-lg font-bold text-light-on-surface">
                Tambah Menu Baru
              </h2>
              <p className="text-sm font-medium text-light-on-surface-variant">
                Tambahkan sajian kopi atau roti terbaru ke katalog Costra.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="menu-title"
                  className="text-xs font-bold text-light-on-surface"
                >
                  Judul Menu
                </label>
                <input
                  id="menu-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Iced Klepon Latte"
                  className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm font-medium text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="menu-category"
                    className="text-xs font-bold text-light-on-surface"
                  >
                    Kategori
                  </label>
                  <select
                    id="menu-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MenuCategory)}
                    className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm font-medium text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="coffee">Coffee</option>
                    <option value="pastry">Pastry</option>
                    <option value="matcha">Matcha</option>
                    <option value="non-coffee">Non-Coffee</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="menu-price"
                    className="text-xs font-bold text-light-on-surface"
                  >
                    Harga (Rp)
                  </label>
                  <input
                    id="menu-price"
                    type="number"
                    min="1000"
                    step="500"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="38000"
                    className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm font-medium text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              {category === 'coffee' && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="menu-origin"
                    className="text-xs font-bold text-light-on-surface"
                  >
                    Asal Biji (opsional)
                  </label>
                  <input
                    id="menu-origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Contoh: Kerinci"
                    className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm font-medium text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="menu-desc"
                  className="text-xs font-bold text-light-on-surface"
                >
                  Deskripsi
                </label>
                <textarea
                  id="menu-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Espresso house blend dengan gula aren dan aroma pandan lembut."
                  className="w-full rounded-2xl border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm font-medium text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all"
              >
                <PlusCircle className="w-4 h-4" aria-hidden="true" />
                <span>{savedLabel ?? 'Simpan Menu Baru'}</span>
              </button>
            </form>
          </article>
        </section>

        {/* Bottom Management Row: Katalog Aktif & Pesanan Masuk */}
        <section className="lg:col-span-6 rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex flex-col gap-3">
          <h2 className="text-lg font-bold text-light-on-surface">
            Katalog Aktif ({menuItems.length})
          </h2>
          <div className="divide-y divide-light-outline-variant/50">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-light-on-surface truncate">
                    {item.shortName || item.name}
                  </span>
                  <span className="text-xs font-medium text-light-on-surface-variant tabular-nums">
                    {CATEGORY_NAME_MAP[item.category]} · {formatIDR(item.price)}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleMenuAvailable(item.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      item.available
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-surface-container-high text-light-on-surface-variant'
                    }`}
                  >
                    {item.available ? 'Tersedia' : 'Habis'}
                  </button>
                  {item.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteMenuItem(item.id)}
                      aria-label={`Hapus ${item.name}`}
                      className="w-8 h-8 rounded-full bg-light-error-container text-light-on-error-container inline-flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-3xl bg-light-surface-container-lowest p-5 shadow-[var(--shadow-costra)] flex flex-col gap-3">
          <h2 className="text-lg font-bold text-light-on-surface">
            Pesanan Masuk ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm font-medium text-light-on-surface-variant py-4">
              Belum ada pesanan baru masuk. Coba buat pesanan dari halaman Keranjang.
            </p>
          ) : (
            <div className="divide-y divide-light-outline-variant/50">
              {orders.slice(0, 6).map((order) => (
                <div key={order.id} className="py-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-light-on-surface tabular-nums">
                      {order.id}
                    </span>
                    <span className="text-xs font-bold text-light-primary tabular-nums">
                      {formatIDR(order.total)}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-light-on-surface-variant">
                    {FULFILLMENT_META[order.fulfillment].shortLabel} ·{' '}
                    {order.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                  </p>
                  <div className="flex items-center gap-1.5">
                    {(['Diproses', 'Siap', 'Selesai'] as OrderStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, st)}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                          order.status === st
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
