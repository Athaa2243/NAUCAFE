import { CSSProperties, ReactNode, useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface ScrollExpandProps {
  enabled?: boolean;
  mediaSrc?: string;
  mediaAlt?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  initialWidth?: string;
  initialRadius?: number;
  start?: string;
  end?: string;
}

const ScrollExpand = ({
  enabled = true,
  mediaSrc,
  mediaAlt = 'NAUCAFE suasana ruang',
  children,
  className = '',
  style,
  initialWidth = '78%',
  initialRadius = 28,
  start = 'top 88%',
  end = 'center 42%',
}: ScrollExpandProps) => {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLImageElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const trigger = triggerRef.current;
    const frame = frameRef.current;
    if (!trigger || !frame) return;

    const mm = gsap.matchMedia();

    if (enabled) {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          frame,
          {
            width: initialWidth,
            borderRadius: initialRadius,
          },
          {
            width: '100%',
            borderRadius: 0,
            ease: 'power2.out',
          },
          0,
        );

        if (mediaRef.current) {
          tl.fromTo(
            mediaRef.current,
            { scale: 1.08 },
            { scale: 1, ease: 'power2.out' },
            0,
          );
        }

        if (overlayRef.current) {
          tl.fromTo(
            overlayRef.current,
            { opacity: 0.25, y: 18 },
            { opacity: 1, y: 0, ease: 'power2.out' },
            0.18,
          );
        }
      });
    }

    return () => mm.revert();
  }, [enabled, initialWidth, initialRadius, start, end]);

  return (
    <div
      ref={triggerRef}
      style={style}
      className={`scroll-expand ${className}`}
    >
      <div
        ref={frameRef}
        className="scroll-expand-frame"
        style={
          !enabled
            ? { width: '100%', borderRadius: 0 }
            : { width: initialWidth, borderRadius: `${initialRadius}px` }
        }
      >
        {mediaSrc && (
          <img
            ref={mediaRef}
            src={mediaSrc}
            alt={mediaAlt}
            referrerPolicy="no-referrer"
            className="scroll-expand-media"
          />
        )}
        <div className="scroll-expand-scrim" aria-hidden="true" />
        {children && (
          <div ref={overlayRef} className="scroll-expand-overlay">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScrollExpand;
