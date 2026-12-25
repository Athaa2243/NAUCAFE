import { Award, Coffee, Home, ShoppingBag } from 'lucide-react';
import { Screen } from '../types';

interface DesktopTopBarProps {
  currentScreen: Screen;
  cartCount: number;
  onNavigate: (screen: Screen, options?: { scrollToMenu?: boolean }) => void;
}

export function DesktopTopBar({
  currentScreen,
  cartCount,
  onNavigate,
}: DesktopTopBarProps) {
  const navItems: Array<{ label: string; screen: Screen; scrollToMenu?: boolean }> = [
    { label: 'Beranda', screen: 'home' },
    { label: 'Menu', screen: 'home', scrollToMenu: true },
    { label: 'Member', screen: 'member' },
    { label: 'Admin & Kontak', screen: 'admin' },
  ];

  return (
    <header className="hidden lg:block sticky top-0 z-40 bg-light-surface/90 backdrop-blur-md border-b border-light-outline-variant/50">
      <div className="max-w-6xl mx-auto px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark element */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-2xl font-extrabold tracking-tight text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg px-1"
        >
          costra
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Navigasi utama" className="flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              currentScreen === item.screen &&
              !(item.scrollToMenu && currentScreen === 'home');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() =>
                  onNavigate(item.screen, { scrollToMenu: item.scrollToMenu })
                }
                className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  isActive
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">Keranjang ({cartCount})</span>
        </button>
      </div>
    </header>
  );
}

interface MobileBottomNavProps {
  currentScreen: Screen;
  cartCount: number;
  onNavigate: (screen: Screen, options?: { scrollToMenu?: boolean }) => void;
}

export function MobileBottomNav({
  currentScreen,
  cartCount,
  onNavigate,
}: MobileBottomNavProps) {
  const tabs: Array<{
    id: string;
    label: string;
    screen: Screen;
    scrollToMenu?: boolean;
    icon: typeof Home;
    badge?: number;
  }> = [
    { id: 'home', label: 'Beranda', screen: 'home', icon: Home },
    { id: 'menu', label: 'Menu', screen: 'home', scrollToMenu: true, icon: Coffee },
    {
      id: 'cart',
      label: 'Keranjang',
      screen: 'cart',
      icon: ShoppingBag,
      badge: cartCount,
    },
    { id: 'member', label: 'Member', screen: 'member', icon: Award },
  ];

  return (
    <nav
      aria-label="Navigasi utama"
      className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 px-5 pb-3 pt-1 pointer-events-none"
    >
      <div className="pointer-events-auto rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md shadow-[var(--shadow-costra-lg)] border border-light-outline-variant/30 px-4 py-1.5 grid grid-cols-4 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            (tab.id === 'home' && currentScreen === 'home') ||
            (tab.id === 'cart' && currentScreen === 'cart') ||
            (tab.id === 'member' &&
              (currentScreen === 'member' || currentScreen === 'admin')) ||
            (tab.id === 'menu' && currentScreen === 'detail');

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.screen, { scrollToMenu: tab.scrollToMenu })}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isActive
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="relative inline-flex items-center justify-center">
                <Icon
                  className="w-5 h-5"
                  strokeWidth={isActive ? 2.4 : 1.9}
                  aria-hidden="true"
                />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary text-light-on-primary text-[11px] font-bold flex items-center justify-center tabular-nums leading-none">
                    {tab.badge}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold leading-tight whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
