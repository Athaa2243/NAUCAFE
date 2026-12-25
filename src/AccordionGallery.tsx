import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export interface AccordionGalleryItem {
  image: string;
  label?: string;
  subtitle?: string;
  link?: string;
  alt?: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  height?: number | string;
  gap?: number;
  radius?: number;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const AccordionGallery: React.FC<AccordionGalleryProps> = ({
  items = [],
  defaultIndex = 0,
  expandRatio = 0.52,
  trigger = 'hover',
  accentColor = '#C8DDD0',
  overlayColor = '#1D382B',
  textColor = '#F4F1EA',
  grayscale = false,
  showLabels = true,
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.4,
  tilt = 0,
  height = 440,
  gap = 12,
  radius = 20,
  orientation = 'horizontal',
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(0, defaultIndex), Math.max(0, items.length - 1)),
  );
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const labelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = items.length;
    if (count === 0) return;

    const clampedRatio = Math.min(0.88, Math.max(0.2, expandRatio));
    const collapsedFlex = count > 1 ? (1 - clampedRatio) / (count - 1) : 1;

    items.forEach((_, idx) => {
      const panel = panelRefs.current[idx];
      const img = imgRefs.current[idx];
      const label = labelRefs.current[idx];
      const isActive = idx === activeIndex;
      const flexVal = isActive ? clampedRatio : collapsedFlex;

      if (panel) {
        gsap.to(panel, {
          flexGrow: flexVal * count,
          duration: prefersReduced ? 0 : duration,
          ease,
        });
      }

      if (img) {
        const offset = isActive ? 0 : (idx < activeIndex ? -1 : 1) * parallax * 10;
        gsap.to(img, {
          scale: isActive ? 1.02 : 1.12,
          xPercent: orientation === 'horizontal' ? offset : 0,
          yPercent: orientation === 'vertical' ? offset : 0,
          rotationY:
            prefersReduced || !tilt
              ? 0
              : isActive
                ? 0
                : idx < activeIndex
                  ? tilt * 0.6
                  : -tilt * 0.6,
          duration: prefersReduced ? 0 : duration * 1.1,
          ease,
        });
      }

      if (label) {
        gsap.to(label, {
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 14,
          duration: prefersReduced ? 0 : duration * 0.65,
          delay: prefersReduced ? 0 : isActive ? 0.14 : 0,
          ease: 'power2.out',
        });
      }
    });
  }, [activeIndex, items, expandRatio, duration, ease, parallax, tilt, orientation]);

  const handleActivate = (index: number) => {
    setActiveIndex(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((index + 1) % items.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((index - 1 + items.length) % items.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveIndex(index);
    }
  };

  const heightStyle = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`accordion-gallery accordion-gallery--${orientation} ${className}`}
      style={{
        height: heightStyle,
        gap: `${gap}px`,
      }}
      role="region"
      aria-label="Galeri interaktif"
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        const inner = (
          <>
            <img
              ref={(el) => {
                imgRefs.current[index] = el;
              }}
              src={item.image}
              alt={item.alt || item.label || `Galeri ${index + 1}`}
              referrerPolicy="no-referrer"
              className="accordion-gallery-img"
              style={{
                filter:
                  grayscale && !isActive ? 'grayscale(100%) saturate(0.2)' : 'none',
              }}
            />

            <div
              aria-hidden="true"
              className="accordion-gallery-overlay"
              style={{
                background: isActive
                  ? `linear-gradient(to top, ${overlayColor}E6 0%, ${overlayColor}44 45%, transparent 100%)`
                  : `${overlayColor}55`,
              }}
            />

            {showLabels && item.label && (
              <div
                ref={(el) => {
                  labelRefs.current[index] = el;
                }}
                className="accordion-gallery-caption"
                style={{ color: textColor }}
              >
                <span
                  aria-hidden="true"
                  className="accordion-gallery-bar"
                  style={{ backgroundColor: accentColor }}
                />
                <div className="min-w-0">
                  <p className="font-editorial text-xl sm:text-2xl font-medium leading-tight truncate">
                    {item.label}
                  </p>
                  {item.subtitle && (
                    <p className="text-xs sm:text-sm opacity-85 mt-1 line-clamp-2 max-w-sm">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
            )}
          </>
        );

        return (
          <div
            key={`${item.label || 'panel'}-${index}`}
            ref={(el) => {
              panelRefs.current[index] = el;
            }}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            aria-label={item.label || `Panel galeri ${index + 1}`}
            onMouseEnter={() => {
              if (trigger === 'hover') handleActivate(index);
            }}
            onClick={() => handleActivate(index)}
            onFocus={() => handleActivate(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              borderRadius: `${radius}px`,
              outlineColor: accentColor,
            }}
            className={`accordion-gallery-panel ${isActive ? 'is-active' : ''}`}
          >
            {item.link && isActive ? (
              <a
                href={item.link}
                className="block w-full h-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                {inner}
              </a>
            ) : (
              inner
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
