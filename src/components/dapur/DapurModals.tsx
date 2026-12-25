import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CAFE_INFO,
  DapurCartItem,
  Dish,
  MENU_CATEGORY_META,
  ReservationRecord,
  formatRupiah,
} from '../../data/dapurHijauData';
import TimeWheel from '../../TimeWheel';
import SlideCommit from '../../SlideCommit';
import RubberSegment from '../../RubberSegment';

/* ------------------------- 1. Reservation Modal ------------------------- */

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (record: ReservationRecord) => void;
}

export function ReservationModal({ open, onClose, onConfirm }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('15:30');
  const [guests, setGuests] = useState(2);
  const [area, setArea] = useState<ReservationRecord['area']>('Teras Hijau');
  const [notes, setNotes] = useState('');
  const [receipt, setReceipt] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const record: ReservationRecord = {
      code: `DH-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      area,
      notes: notes.trim() || undefined,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    onConfirm(record);
    setReceipt(record);
  };

  const resetAndClose = () => {
    setReceipt(null);
    setName('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservasi-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A18]/45 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#F4F1EA] border border-[#1A1A18]/10 p-6 sm:p-8 animate-soft-enter">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="micro-label text-[#315743]">Reservasi Meja</p>
            <h2
              id="reservasi-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1A18] mt-1"
            >
              {receipt ? 'Meja Anda Tersimpan' : 'Pesan Ruang Tenang'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Tutup jendela reservasi"
            className="w-9 h-9 rounded-full bg-white border border-[#1A1A18]/10 inline-flex items-center justify-center text-[#1A1A18] hover:bg-[#EAE7DF] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {receipt ? (
          <div className="flex flex-col gap-5">
            <div className="rounded-[20px] bg-[#1D382B] text-[#F4F1EA] p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[#C8DDD0]">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Konfirmasi Reservasi
                </span>
              </div>
              <p className="font-editorial text-2xl font-medium">
                Sampai jumpa, {receipt.name}.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15 text-sm">
                <div>
                  <span className="text-xs opacity-70 block">Kode Booking</span>
                  <span className="font-bold tabular-nums">{receipt.code}</span>
                </div>
                <div>
                  <span className="text-xs opacity-70 block">Jumlah Tamu</span>
                  <span className="font-bold tabular-nums">{receipt.guests} orang</span>
                </div>
                <div>
                  <span className="text-xs opacity-70 block">Tanggal &amp; Jam</span>
                  <span className="font-bold tabular-nums">
                    {receipt.date} · {receipt.time}
                  </span>
                </div>
                <div>
                  <span className="text-xs opacity-70 block">Area Duduk</span>
                  <span className="font-bold">{receipt.area}</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#63635E] leading-relaxed">
              Tim kami di {CAFE_INFO.address} siap menyambut Anda. Harap tiba 10 menit
              sebelum jam reservasi.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full min-h-[46px] rounded-full bg-[#1D382B] text-[#F4F1EA] text-sm font-semibold hover:bg-[#315743] transition-colors"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="res-name"
                  className="text-xs font-semibold text-[#1A1A18]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Nadira Putri"
                  className="rounded-xl border border-[#1A1A18]/12 bg-white px-3.5 py-2.5 text-sm text-[#1A1A18] focus:border-[#315743] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="res-phone"
                  className="text-xs font-semibold text-[#1A1A18]"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="rounded-xl border border-[#1A1A18]/12 bg-white px-3.5 py-2.5 text-sm text-[#1A1A18] tabular-nums focus:border-[#315743] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="res-date"
                  className="text-xs font-semibold text-[#1A1A18]"
                >
                  Tanggal Kunjungan
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-xl border border-[#1A1A18]/12 bg-white px-3.5 py-2.5 text-sm text-[#1A1A18] tabular-nums focus:border-[#315743] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#1A1A18]">
                  Jumlah Tamu
                </span>
                <div className="flex items-center justify-between rounded-xl border border-[#1A1A18]/12 bg-white px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    aria-label="Kurangi jumlah tamu"
                    className="w-8 h-8 rounded-full bg-[#F4F1EA] text-[#1A1A18] inline-flex items-center justify-center hover:bg-[#EAE7DF]"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-semibold tabular-nums">
                    {guests} orang
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(12, g + 1))}
                    aria-label="Tambah jumlah tamu"
                    className="w-8 h-8 rounded-full bg-[#F4F1EA] text-[#1A1A18] inline-flex items-center justify-center hover:bg-[#EAE7DF]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1A1A18]">
                  Pilih Waktu Kunjungan
                </span>
                <span className="text-xs font-bold text-[#315743] tabular-nums">
                  {time} WIB
                </span>
              </div>
              <TimeWheel
                format="24h"
                minuteStep={15}
                visibleRows={5}
                rowHeight={36}
                fontSize={20}
                value={time}
                defaultValue="15:30"
                onChange={setTime}
                surfaceColor="#FFFFFF"
                selectionColor="#EAE7DF"
                inkColor="#1D382B"
                ariaLabel="Pilih waktu reservasi"
              />
              <p className="text-[11px] text-[#63635E]">
                Geser atau gulir roda jam dan menit (jam buka 10.00–22.00 WIB).
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#1A1A18]">Preferensi Area</span>
              <RubberSegment<ReservationRecord['area']>
                options={['Dalam Ruang', 'Teras Hijau', 'Meja Tenang']}
                value={area}
                onChange={setArea}
                fullWidth
                role="radiogroup"
                ariaLabel="Preferensi Area"
                trackColor="#FFFFFF"
                borderColor="rgba(26, 26, 24, 0.1)"
                thumbColor="#315743"
                activeTextColor="#FFFFFF"
                inactiveTextColor="#63635E"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="res-notes"
                className="text-xs font-semibold text-[#1A1A18]"
              >
                Catatan Tambahan (opsional)
              </label>
              <textarea
                id="res-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Kursi bayi, meja dekat jendela..."
                className="rounded-xl border border-[#1A1A18]/12 bg-white px-3.5 py-2 text-sm text-[#1A1A18] focus:border-[#315743] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full min-h-[48px] rounded-full bg-[#1D382B] text-[#F4F1EA] text-sm font-semibold hover:bg-[#315743] active:scale-[0.99] transition-all"
            >
              Konfirmasi Reservasi
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ------------------------- 2. Dish Detail Modal ------------------------- */

interface DishDetailModalProps {
  dish: Dish | null;
  onClose: () => void;
  onAdd: (dish: Dish, quantity: number, preference: string, notes?: string) => void;
}

export function DishDetailModal({ dish, onClose, onAdd }: DishDetailModalProps) {
  const isDrink = dish?.category === 'kopi-teh';
  const options = isDrink
    ? ['Hangat', 'Dingin (Es)', 'Kurang Manis']
    : ['Normal', 'Pedas Ringan', 'Sambal Dipisah'];

  const [preference, setPreference] = useState(options[0]);
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (dish) {
      setPreference(
        dish.category === 'kopi-teh' ? 'Hangat' : 'Normal',
      );
      setNotes('');
      setQty(1);
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A18]/45 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#F4F1EA] border border-[#1A1A18]/10 animate-soft-enter">
        {dish.image && (
          <div className="relative w-full aspect-[16/10] bg-[#EAE7DF] overflow-hidden rounded-t-[24px]">
            <img
              src={dish.image}
              alt={dish.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail hidangan"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#F4F1EA]/95 text-[#1A1A18] inline-flex items-center justify-center hover:bg-white transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="p-6 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#315743]">
                <span>{MENU_CATEGORY_META[dish.category].label}</span>
                {dish.isVegetarian && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Vegetarian</span>
                  </>
                )}
              </div>
              <h2
                id="dish-modal-title"
                className="font-editorial text-2xl font-semibold text-[#1A1A18]"
              >
                {dish.name}
              </h2>
            </div>

            {!dish.image && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail hidangan"
                className="w-9 h-9 rounded-full bg-white border border-[#1A1A18]/10 inline-flex items-center justify-center text-[#1A1A18] shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-sm text-[#63635E] leading-relaxed">{dish.description}</p>
          <p className="text-xs font-medium text-[#315743]">{dish.servingNote}</p>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#1A1A18]">
              {isDrink ? 'Preferensi Sajian' : 'Catatan Rasa'}
            </span>
            <div className="flex flex-wrap gap-2">
              {options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPreference(opt)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    preference === opt
                      ? 'bg-[#1D382B] text-[#F4F1EA]'
                      : 'bg-white border border-[#1A1A18]/10 text-[#63635E] hover:text-[#1A1A18]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catatan dapur (opsional)..."
            aria-label="Catatan untuk dapur"
            className="rounded-xl border border-[#1A1A18]/12 bg-white px-3.5 py-2.5 text-sm text-[#1A1A18] focus:border-[#315743] focus:outline-none"
          />

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#1A1A18]/8">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#1A1A18]/10 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Kurangi jumlah"
                className="w-8 h-8 rounded-full bg-[#F4F1EA] text-[#1A1A18] inline-flex items-center justify-center hover:bg-[#EAE7DF]"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="text-sm font-bold px-1.5 tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Tambah jumlah"
                className="w-8 h-8 rounded-full bg-[#F4F1EA] text-[#1A1A18] inline-flex items-center justify-center hover:bg-[#EAE7DF]"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAdd(dish, qty, preference, notes.trim() || undefined);
                onClose();
              }}
              className="flex-1 min-h-[44px] rounded-full bg-[#1D382B] text-[#F4F1EA] px-5 py-2.5 text-sm font-semibold tabular-nums hover:bg-[#315743] transition-colors"
            >
              Tambah · {formatRupiah(dish.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- 3. Slide-Over Cart Drawer ------------------------- */

interface CartDrawerProps {
  open: boolean;
  items: DapurCartItem[];
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemove: (cartId: string) => void;
  onCheckoutComplete: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckoutComplete,
}: CartDrawerProps) {
  const [diningMode, setDiningMode] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = diningMode === 'dine-in' ? 0 : 3000;
  const total = subtotal + (items.length > 0 ? serviceFee : 0);

  const handleCheckout = () => {
    setOrderDone(true);
    onCheckoutComplete();
  };

  const handleClose = () => {
    setOrderDone(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang pesanan"
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1A18]/40 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <aside className="w-full max-w-md h-full bg-[#F4F1EA] border-l border-[#1A1A18]/10 flex flex-col animate-drawer-enter">
        <div className="px-6 py-5 border-b border-[#1A1A18]/8 flex items-center justify-between gap-4">
          <div>
            <p className="micro-label text-[#315743]">Pesanan</p>
            <h2 className="font-editorial text-2xl font-semibold text-[#1A1A18]">
              Keranjang Anda
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup keranjang"
            className="w-9 h-9 rounded-full bg-white border border-[#1A1A18]/10 inline-flex items-center justify-center text-[#1A1A18] hover:bg-[#EAE7DF] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderDone ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <div className="w-14 h-14 rounded-full bg-[#1D382B] text-[#F4F1EA] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#1A1A18]">
                Pesanan Diterima Dapur
              </h3>
              <p className="text-sm text-[#63635E] max-w-xs leading-relaxed">
                Sajian Anda sedang dimasak hangat. Perkiraan siap dalam 12–18 menit.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#1D382B] text-[#F4F1EA] px-6 py-2.5 text-sm font-semibold mt-2"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <div className="w-12 h-12 rounded-full bg-[#EAE7DF] text-[#315743] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-editorial text-xl font-medium text-[#1A1A18]">
                Keranjang masih kosong
              </p>
              <p className="text-sm text-[#63635E] max-w-xs">
                Pilih hidangan hangat atau minuman favorit Anda dari Daftar Menu.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {/* Dining Mode Toggle */}
              <div className="grid grid-cols-2 gap-1 rounded-full bg-[#EAE7DF] p-1">
                <button
                  type="button"
                  onClick={() => setDiningMode('dine-in')}
                  className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                    diningMode === 'dine-in'
                      ? 'bg-white text-[#1D382B]'
                      : 'text-[#63635E]'
                  }`}
                >
                  Makan di Tempat
                </button>
                <button
                  type="button"
                  onClick={() => setDiningMode('takeaway')}
                  className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                    diningMode === 'takeaway'
                      ? 'bg-white text-[#1D382B]'
                      : 'text-[#63635E]'
                  }`}
                >
                  Bawa Pulang
                </button>
              </div>

              <div className="flex flex-col divide-y divide-[#1A1A18]/8">
                {items.map((item) => (
                  <article key={item.cartId} className="py-4 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-editorial text-base font-semibold text-[#1A1A18]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#63635E]">
                          {item.preference}
                          {item.notes ? ` · ${item.notes}` : ''}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-[#1D382B] tabular-nums shrink-0">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#1A1A18]/10 px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          aria-label={`Kurangi ${item.name}`}
                          className="w-7 h-7 rounded-full hover:bg-[#EAE7DF] inline-flex items-center justify-center text-[#1A1A18]"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="text-xs font-bold px-1 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          aria-label={`Tambah ${item.name}`}
                          className="w-7 h-7 rounded-full hover:bg-[#EAE7DF] inline-flex items-center justify-center text-[#1A1A18]"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.cartId)}
                        aria-label={`Hapus ${item.name}`}
                        className="text-xs font-medium text-[#63635E] hover:text-[#1A1A18] inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {!orderDone && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#1A1A18]/8 bg-white flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm text-[#63635E]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#1A1A18] tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>
            {diningMode === 'takeaway' && (
              <div className="flex items-center justify-between text-sm text-[#63635E]">
                <span>Kemasan Ramah Lingkungan</span>
                <span className="font-semibold text-[#1A1A18] tabular-nums">
                  {formatRupiah(serviceFee)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between pt-2 border-t border-[#1A1A18]/8">
              <span className="text-sm font-bold text-[#1A1A18]">Total</span>
              <span className="text-lg font-bold text-[#1D382B] tabular-nums">
                {formatRupiah(total)}
              </span>
            </div>
            <div className="mt-1">
              <SlideCommit
                label="Geser untuk kirim pesanan"
                doneLabel="Pesanan diterima"
                errorLabel="Gagal mengirim pesanan"
                trackColor="#1D382B"
                handleColor="#F4F1EA"
                successColor="#315743"
                height={52}
                onConfirm={() =>
                  new Promise<void>((resolve) => {
                    window.setTimeout(resolve, 650);
                  })
                }
                onDone={handleCheckout}
              />
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
