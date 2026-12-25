import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface DapurHeaderProps {
  cartCount: number;
  onNavigateSection: (sectionId: string) => void;
  onOpenReservation: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'ruang', label: 'Ruang' },
  { id: 'jam-buka', label: 'Jam Buka' },
  { id: 'kontak', label: 'Kontak' },
];

export function DapurHeader({
  cartCount,
  onNavigateSection,
  onOpenReservation,
  onOpenCart,
}: DapurHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#1A1A18]/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Editorial Serif Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="font-editorial text-[24px] leading-none tracking-tight text-[#1A1A18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] rounded-md px-1"
        >
          <span className="font-bold">NAU</span>
          <span className="italic font-medium text-[#315743]">CAFE</span>
        </button>

        {/* Zone 2: Center single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#63635E] hover:text-[#1D382B] whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#315743] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] rounded-sm"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Reservation pill + Cart button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang pesanan (${cartCount} item)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1A1A18]/12 bg-white/80 text-[#1A1A18] hover:border-[#315743]/40 hover:text-[#1D382B] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743]"
          >
            <ShoppingBag className="w-[17px] h-[17px]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#1D382B] text-[#F4F1EA] text-[10px] font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1D382B] text-[#F4F1EA] px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#315743] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
          >
            Reservasi Meja
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1A1A18]/12 bg-white/80 text-[#1A1A18] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743]"
          >
            {mobileOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1A1A18]/8 bg-[#F4F1EA] px-5 py-4 flex flex-col gap-3 animate-soft-enter">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="text-left py-2.5 px-2 text-sm font-semibold text-[#1A1A18] hover:text-[#315743] rounded-lg hover:bg-[#EAE7DF]/70 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenReservation();
            }}
            className="w-full min-h-[44px] rounded-full bg-[#1D382B] text-[#F4F1EA] px-5 py-2.5 text-sm font-semibold hover:bg-[#315743] transition-colors"
          >
            Reservasi Meja
          </button>
        </div>
      )}
    </header>
  );
}
