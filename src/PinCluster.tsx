import React, { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { MapPin, X } from 'lucide-react';

export interface ClusterPin {
  id: string;
  title: string;
  detail?: string;
  color?: string;
  icon?: ReactNode;
}

export interface PinClusterProps {
  pins: ClusterPin[];
  surfaceColor?: string;
  inkColor?: string;
  radius?: number;
  pinSize?: number;
  rotation?: number;
  stagger?: number;
  bounce?: number;
  showLines?: boolean;
  showDetails?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  ariaLabel?: string;
  className?: string;
}

function DefaultStreetMap() {
  return (
    <svg
      className="pin-cluster-map"
      viewBox="0 0 420 280"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="420" height="280" fill="#EAE7DF" />
      {/* Soft park block */}
      <rect x="24" y="28" width="120" height="90" rx="18" fill="#DCE5DC" />
      <rect x="280" y="156" width="118" height="96" rx="18" fill="#DCE5DC" />
      {/* Quiet building blocks */}
      <rect x="176" y="20" width="96" height="58" rx="10" fill="#F4F1EA" />
      <rect x="296" y="26" width="94" height="84" rx="10" fill="#F4F1EA" />
      <rect x="30" y="154" width="106" height="98" rx="10" fill="#F4F1EA" />
      <rect x="170" y="188" width="88" height="68" rx="10" fill="#F4F1EA" />
      {/* Streets */}
      <path
        d="M -10 136 Q 110 128 210 140 T 430 134"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="16"
      />
      <path
        d="M 156 -10 L 154 290"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="12"
      />
      <path
        d="M 272 -10 Q 268 120 276 290"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="11"
      />
      <path
        d="M -10 210 L 154 210"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="7"
      />
      <path
        d="M 154 88 L 430 88"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="7"
      />
      {/* Subtle centerline */}
      <path
        d="M -10 136 Q 110 128 210 140 T 430 134"
        fill="none"
        stroke="#315743"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
    </svg>
  );
}

const PinCluster: React.FC<PinClusterProps> = ({
  pins = [],
  surfaceColor = '#1D382B',
  inkColor = '#F4F1EA',
  radius = 78,
  pinSize = 40,
  rotation = -90,
  stagger = 0.028,
  bounce = 0.25,
  showLines = true,
  showDetails = true,
  disabled = false,
  children,
  value,
  defaultValue,
  onChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = 'Lokasi sekitar',
  className = '',
}) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue ?? pins[0]?.id,
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const selectedId = value !== undefined ? value : internalValue;

  const pinRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);

  const positions = useMemo(() => {
    const count = Math.max(1, pins.length);
    return pins.map((_, idx) => {
      const angleDeg = rotation + (360 / count) * idx;
      const rad = (angleDeg * Math.PI) / 180;
      return {
        x: Math.cos(rad) * radius,
        y: Math.sin(rad) * radius,
      };
    });
  }, [pins, radius, rotation]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const easeOut = prefersReduced
      ? 'none'
      : `back.out(${(1.2 + bounce * 3.5).toFixed(2)})`;
    const duration = prefersReduced ? 0 : isOpen ? 0.42 : 0.26;

    pins.forEach((_, idx) => {
      const btn = pinRefs.current[idx];
      const line = lineRefs.current[idx];
      const pos = positions[idx];
      if (!btn) return;

      gsap.to(btn, {
        x: isOpen ? pos.x : 0,
        y: isOpen ? pos.y : 0,
        scale: isOpen ? 1 : 0.35,
        opacity: isOpen ? 1 : 0,
        duration,
        delay: prefersReduced ? 0 : isOpen ? idx * stagger : (pins.length - idx) * (stagger * 0.5),
        ease: isOpen ? easeOut : 'power2.in',
        pointerEvents: isOpen ? 'auto' : 'none',
      });

      if (line) {
        gsap.to(line, {
          attr: {
            x2: isOpen ? pos.x : 0,
            y2: isOpen ? pos.y : 0,
          },
          opacity: isOpen ? 0.45 : 0,
          duration,
          delay: prefersReduced ? 0 : isOpen ? idx * stagger : 0,
          ease: isOpen ? 'power2.out' : 'power2.in',
        });
      }
    });
  }, [isOpen, positions, pins, stagger, bounce]);

  const toggleOpen = () => {
    if (disabled) return;
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  const handleSelectPin = (id: string) => {
    if (disabled) return;
    if (value === undefined) {
      setInternalValue(id);
    }
    onChange?.(id);
  };

  const activePin =
    pins.find((p) => p.id === (hoveredId ?? selectedId)) ?? pins[0];

  const svgExtent = radius + pinSize + 12;

  return (
    <div
      className={`pin-cluster ${disabled ? 'opacity-60 pointer-events-none' : ''} ${className}`}
      aria-label={ariaLabel}
    >
      <div className="pin-cluster-stage">
        {children ?? <DefaultStreetMap />}

        {/* Interactive Radial Hub */}
        <div className="pin-cluster-hub">
          {showLines && (
            <svg
              className="pin-cluster-lines"
              width={svgExtent * 2}
              height={svgExtent * 2}
              viewBox={`${-svgExtent} ${-svgExtent} ${svgExtent * 2} ${svgExtent * 2}`}
              aria-hidden="true"
            >
              {pins.map((pin, idx) => (
                <line
                  key={pin.id}
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={0}
                  stroke={surfaceColor}
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                  opacity={0}
                />
              ))}
            </svg>
          )}

          {/* Fan-out Pins */}
          {pins.map((pin, idx) => {
            const isSelected = pin.id === selectedId;
            return (
              <button
                key={pin.id}
                ref={(el) => {
                  pinRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectPin(pin.id)}
                onMouseEnter={() => setHoveredId(pin.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(pin.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={pin.title}
                aria-pressed={isSelected}
                style={{
                  width: pinSize,
                  height: pinSize,
                  marginLeft: -pinSize / 2,
                  marginTop: -pinSize / 2,
                  backgroundColor: isSelected
                    ? pin.color || surfaceColor
                    : '#FFFFFF',
                  color: isSelected ? inkColor : surfaceColor,
                  borderColor: surfaceColor,
                }}
                className="pin-cluster-pin focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743]"
              >
                {pin.icon ?? <MapPin className="w-4 h-4" aria-hidden="true" />}
              </button>
            );
          })}

          {/* Central Trigger Button */}
          <button
            type="button"
            onClick={toggleOpen}
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? 'Tutup sebaran titik lokasi'
                : `Tampilkan ${pins.length} titik lokasi sekitar`
            }
            style={{
              backgroundColor: surfaceColor,
              color: inkColor,
            }}
            className="pin-cluster-trigger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#315743]"
          >
            {isOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <span className="text-sm font-bold tabular-nums">{pins.length}</span>
            )}
          </button>
        </div>

        {/* Details Panel */}
        {showDetails && activePin && (
          <div
            style={{
              backgroundColor: surfaceColor,
              color: inkColor,
            }}
            className="pin-cluster-detail"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold leading-snug truncate">
                  {activePin.title}
                </p>
                {activePin.detail && (
                  <p className="text-[11px] opacity-80 leading-snug truncate">
                    {activePin.detail}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={toggleOpen}
                className="text-[11px] font-semibold opacity-90 hover:opacity-100 underline whitespace-nowrap shrink-0"
              >
                {isOpen ? 'Tutup' : 'Lihat Titik'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PinCluster;
