import React, {
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface ScrollStackItemProps {
  children: ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = '',
}) => {
  return (
    <div className={`scroll-stack-card ${itemClassName}`}>
      {children}
    </div>
  );
};

export interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: number | string;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  tiltAmount?: number;
  rotationAmount?: number;
  holdDistance?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

function parseStackPosition(pos: number | string, viewportHeight: number): number {
  if (typeof pos === 'number') return pos;
  const trimmed = pos.trim();
  if (trimmed.endsWith('%')) {
    return (parseFloat(trimmed) / 100) * viewportHeight;
  }
  return parseFloat(trimmed) || 0;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = '',
  itemDistance = 72,
  itemScale = 0.04,
  itemStackDistance = 24,
  stackPosition = '18%',
  baseScale = 0.86,
  dimAmount = 0.08,
  blurAmount = 0,
  tiltAmount = 0,
  rotationAmount = 0,
  holdDistance = 120,
  useWindowScroll = true,
  onStackComplete,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const updateTransforms = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = Array.from(
      wrapper.querySelectorAll<HTMLElement>('.scroll-stack-card'),
    );
    if (!cards.length) return;

    const vh = useWindowScroll
      ? window.innerHeight
      : wrapper.clientHeight || window.innerHeight;
    const baseTop = parseStackPosition(stackPosition, vh);

    // Apply sticky top offset per card so each pins neatly beneath the previous one
    cards.forEach((card, i) => {
      card.style.top = `${baseTop + i * itemStackDistance}px`;
      card.style.zIndex = String(i + 1);
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      } else {
        card.style.marginBottom = '0px';
      }
    });

    // Compute how buried each card is by cards arriving below it
    let allStacked = true;
    const rects = cards.map((c) => c.getBoundingClientRect());

    cards.forEach((card, i) => {
      let buryProgress = 0;

      for (let j = i + 1; j < cards.length; j++) {
        const targetTop = baseTop + j * itemStackDistance;
        const dist = rects[j].top - targetTop;
        // As card j approaches its pinned slot, progress goes 0 -> 1
        const range = Math.max(220, vh * 0.45);
        const progress = Math.min(1, Math.max(0, 1 - dist / range));
        buryProgress += progress;
      }

      if (i === cards.length - 1) {
        allStacked = rects[i].top <= baseTop + i * itemStackDistance + 8;
      }

      const scale = Math.max(baseScale, 1 - buryProgress * itemScale);
      const opacity = Math.max(0.55, 1 - buryProgress * dimAmount);
      const blur = blurAmount > 0 ? Math.min(8, buryProgress * blurAmount) : 0;
      const rotate =
        rotationAmount !== 0
          ? buryProgress * rotationAmount * (i % 2 === 0 ? -1 : 1)
          : 0;
      const tilt = tiltAmount !== 0 ? buryProgress * tiltAmount : 0;

      const transforms = [`scale(${scale.toFixed(4)})`];
      if (rotate !== 0) transforms.push(`rotate(${rotate.toFixed(2)}deg)`);
      if (tilt !== 0)
        transforms.push(`perspective(1000px) rotateX(${tilt.toFixed(2)}deg)`);

      card.style.transform = transforms.join(' ');
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
    });

    if (allStacked && !completedRef.current) {
      completedRef.current = true;
      onStackComplete?.();
    } else if (!allStacked && completedRef.current) {
      completedRef.current = false;
    }
  }, [
    useWindowScroll,
    stackPosition,
    itemStackDistance,
    itemDistance,
    itemScale,
    baseScale,
    dimAmount,
    blurAmount,
    tiltAmount,
    rotationAmount,
    onStackComplete,
  ]);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateTransforms();
    });
  }, [updateTransforms]);

  useIsomorphicLayoutEffect(() => {
    updateTransforms();
    const target: EventTarget = useWindowScroll
      ? window
      : wrapperRef.current || window;

    target.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      target.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [useWindowScroll, scheduleUpdate, updateTransforms]);

  return (
    <div
      ref={wrapperRef}
      className={`scroll-stack ${useWindowScroll ? '' : 'scroll-stack--contained'} ${className}`}
      style={{ paddingBottom: `${holdDistance}px` }}
    >
      <div className="scroll-stack-inner">{children}</div>
    </div>
  );
};

export default ScrollStack;
