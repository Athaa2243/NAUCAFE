import { useState } from 'react';
import { Coffee, Croissant, CupSoda } from 'lucide-react';
import { MenuItem } from '../types';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackVariant?: MenuItem['fallbackVariant'];
  className?: string;
}

const FALLBACK_STYLES: Record<
  NonNullable<MenuItem['fallbackVariant']>,
  { bg: string; accent: string; label: string }
> = {
  'cold-brew': {
    bg: 'from-[#F5E6D7] via-[#EAD4BC] to-[#C8A280]',
    accent: 'text-[#4B2710]',
    label: 'Slow Cold Brew',
  },
  'citrus-espresso': {
    bg: 'from-[#FFF1E5] via-[#FFE2C6] to-[#E9B583]',
    accent: 'text-[#7A5828]',
    label: 'Citrus Espresso',
  },
  latte: {
    bg: 'from-[#FFF1E5] via-[#F5E6D7] to-[#D9B99B]',
    accent: 'text-[#815439]',
    label: 'Costra Coffee',
  },
  pastry: {
    bg: 'from-[#FFF1E5] via-[#FDE6CE] to-[#E8C19A]',
    accent: 'text-[#7A5828]',
    label: 'Fresh Bakery',
  },
  matcha: {
    bg: 'from-[#EEF3E8] via-[#D8E5CD] to-[#B2C9A2]',
    accent: 'text-[#3B5230]',
    label: 'Uji Matcha',
  },
};

export function ProductImage({
  src,
  alt,
  fallbackVariant = 'latte',
  className = 'w-full h-full object-cover',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const style = FALLBACK_STYLES[fallbackVariant];
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br ${style.bg} flex flex-col items-center justify-center p-4 text-center select-none`}
      >
        <div
          className={`w-12 h-12 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center mb-2 shadow-sm ${style.accent}`}
        >
          {fallbackVariant === 'pastry' ? (
            <Croissant className="w-6 h-6" aria-hidden="true" />
          ) : fallbackVariant === 'cold-brew' || fallbackVariant === 'citrus-espresso' ? (
            <CupSoda className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Coffee className="w-6 h-6" aria-hidden="true" />
          )}
        </div>
        <span className={`font-tagline text-lg leading-tight ${style.accent}`}>costra</span>
        <span className={`text-xs font-semibold opacity-80 mt-0.5 ${style.accent}`}>
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
