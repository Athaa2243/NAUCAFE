import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface RubberSegmentOption<T extends string = string> {
  value: T;
  label: string;
}

export interface RubberSegmentProps<T extends string = string> {
  options: Array<RubberSegmentOption<T> | T>;
  value: T;
  onChange: (value: T) => void;
  fullWidth?: boolean;
  trackColor?: string;
  thumbColor?: string;
  activeTextColor?: string;
  inactiveTextColor?: string;
  borderColor?: string;
  className?: string;
  ariaLabel?: string;
  role?: 'tablist' | 'radiogroup';
  /** Leading edge spring stiffness (higher = snappier jump) */
  leadStiffness?: number;
  /** Trailing edge spring stiffness (lower = more rubber stretch) */
  trailStiffness?: number;
  /** Damping ratio feel (higher = less bounce) */
  damping?: number;
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface SpringEdge {
  pos: number;
  vel: number;
}

interface SegmentRect {
  left: number;
  right: number;
  width: number;
}

function normalizeOptions<T extends string>(
  options: Array<RubberSegmentOption<T> | T>,
): Array<RubberSegmentOption<T>> {
  return options.map((opt) =>
    typeof opt === 'string' ? { value: opt as T, label: opt } : opt,
  );
}

export function RubberSegment<T extends string = string>({
  options,
  value,
  onChange,
  fullWidth = false,
  trackColor = '#F4F1EA',
  thumbColor = '#1D382B',
  activeTextColor = '#F4F1EA',
  inactiveTextColor = '#63635E',
  borderColor = 'transparent',
  className = '',
  ariaLabel,
  role = 'tablist',
  leadStiffness = 380,
  trailStiffness = 155,
  damping = 24,
}: RubberSegmentProps<T>) {
  const items = normalizeOptions(options);
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rectsRef = useRef<SegmentRect[]>([]);

  const leftEdge = useRef<SpringEdge>({ pos: 0, vel: 0 });
  const rightEdge = useRef<SpringEdge>({ pos: 0, vel: 0 });
  const targetLeft = useRef(0);
  const targetRight = useRef(0);
  const directionRef = useRef<1 | -1>(1);
  const initializedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    moved: boolean;
    offsetFromLeft: number;
    thumbWidth: number;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    moved: false,
    offsetFromLeft: 0,
    thumbWidth: 0,
  });

  const [isDragging, setIsDragging] = useState(false);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const applyThumbStyle = useCallback((l: number, r: number, targetW: number) => {
    const thumb = thumbRef.current;
    if (!thumb) return;
    const width = Math.max(12, r - l);
    // Subtle vertical squash proportional to horizontal stretch
    const stretchRatio = targetW > 0 ? width / targetW : 1;
    const squashY = Math.max(0.86, Math.min(1.06, 1 / Math.sqrt(Math.max(0.8, stretchRatio))));
    thumb.style.transform = `translate3d(${l.toFixed(2)}px, 0, 0) scaleY(${squashY.toFixed(4)})`;
    thumb.style.width = `${width.toFixed(2)}px`;
    thumb.style.opacity = '1';
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const stepSpring = useCallback(
    (now: number) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const dir = directionRef.current;
      // Leading edge springs faster so the thumb stretches toward the destination
      const kLeft = dir === -1 ? leadStiffness : trailStiffness;
      const kRight = dir === 1 ? leadStiffness : trailStiffness;
      const dLeft = dir === -1 ? damping * 1.1 : damping * 0.92;
      const dRight = dir === 1 ? damping * 1.1 : damping * 0.92;

      const le = leftEdge.current;
      const re = rightEdge.current;
      const tl = targetLeft.current;
      const tr = targetRight.current;

      const accL = (tl - le.pos) * kLeft - le.vel * dLeft;
      const accR = (tr - re.pos) * kRight - re.vel * dRight;

      le.vel += accL * dt;
      le.pos += le.vel * dt;

      re.vel += accR * dt;
      re.pos += re.vel * dt;

      // Prevent the left edge from ever crossing past the right edge
      if (re.pos - le.pos < 16) {
        const mid = (le.pos + re.pos) / 2;
        le.pos = mid - 8;
        re.pos = mid + 8;
      }

      applyThumbStyle(le.pos, re.pos, Math.max(12, tr - tl));

      const settled =
        Math.abs(tl - le.pos) < 0.2 &&
        Math.abs(tr - re.pos) < 0.2 &&
        Math.abs(le.vel) < 0.6 &&
        Math.abs(re.vel) < 0.6;

      if (settled) {
        le.pos = tl;
        re.pos = tr;
        le.vel = 0;
        re.vel = 0;
        applyThumbStyle(tl, tr, Math.max(12, tr - tl));
        rafRef.current = null;
        lastTimeRef.current = 0;
        return;
      }

      rafRef.current = requestAnimationFrame(stepSpring);
    },
    [applyThumbStyle, damping, leadStiffness, trailStiffness],
  );

  const startLoop = useCallback(() => {
    if (rafRef.current === null) {
      lastTimeRef.current = 0;
      rafRef.current = requestAnimationFrame(stepSpring);
    }
  }, [stepSpring]);

  const measureRects = useCallback(() => {
    const rects: SegmentRect[] = [];
    for (let i = 0; i < items.length; i++) {
      const btn = buttonRefs.current[i];
      if (!btn) {
        rects.push({ left: 0, right: 0, width: 0 });
      } else {
        rects.push({
          left: btn.offsetLeft,
          right: btn.offsetLeft + btn.offsetWidth,
          width: btn.offsetWidth,
        });
      }
    }
    rectsRef.current = rects;
    return rects;
  }, [items.length]);

  const moveToIndex = useCallback(
    (index: number, instant = false) => {
      const rects = measureRects();
      const target = rects[index];
      if (!target || target.width === 0) return;

      if (instant || !initializedRef.current || prefersReducedMotion()) {
        stopLoop();
        leftEdge.current = { pos: target.left, vel: 0 };
        rightEdge.current = { pos: target.right, vel: 0 };
        targetLeft.current = target.left;
        targetRight.current = target.right;
        initializedRef.current = true;
        applyThumbStyle(target.left, target.right, target.width);
        return;
      }

      const prevMid = (targetLeft.current + targetRight.current) / 2;
      const nextMid = (target.left + target.right) / 2;
      directionRef.current = nextMid >= prevMid ? 1 : -1;

      targetLeft.current = target.left;
      targetRight.current = target.right;
      startLoop();
    },
    [applyThumbStyle, measureRects, startLoop, stopLoop],
  );

  useIsomorphicLayoutEffect(() => {
    moveToIndex(activeIndex, !initializedRef.current);

    // Gently keep the active tab in view when scrollable on narrow screens
    const track = trackRef.current;
    const activeBtn = buttonRefs.current[activeIndex];
    if (track && activeBtn && track.scrollWidth > track.clientWidth) {
      const targetScrollLeft =
        activeBtn.offsetLeft - track.clientWidth / 2 + activeBtn.offsetWidth / 2;
      track.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }, [activeIndex, items.length, moveToIndex]);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      if (!dragStateRef.current.active) {
        moveToIndex(activeIndex, true);
      }
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, [activeIndex, moveToIndex]);

  useEffect(() => stopLoop, [stopLoop]);

  const findNearestIndex = (centerX: number) => {
    const rects = rectsRef.current;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < rects.length; i++) {
      const mid = (rects[i].left + rects[i].right) / 2;
      const dist = Math.abs(centerX - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const inner = innerRef.current;
    if (!inner) return;
    const rects = measureRects();
    const currentRect = rects[activeIndex];
    if (!currentRect) return;

    const innerBox = inner.getBoundingClientRect();
    const localX = e.clientX - innerBox.left;

    // Only initiate drag scrub when pressing inside the active thumb or along the track
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      moved: false,
      offsetFromLeft: localX - currentRect.left,
      thumbWidth: currentRect.width,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    if (!state.moved && Math.abs(dx) < 6) return;

    if (!state.moved) {
      state.moved = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
      stopLoop();
    }

    const inner = innerRef.current;
    const rects = rectsRef.current;
    if (!inner || rects.length === 0) return;

    const innerBox = inner.getBoundingClientRect();
    const localX = e.clientX - innerBox.left;
    const maxRight = rects[rects.length - 1].right;
    const minLeft = rects[0].left;

    // Raw thumb edges with soft rubber-band resistance past track ends
    let rawL = localX - state.offsetFromLeft;
    let rawR = rawL + state.thumbWidth;

    if (rawL < minLeft) {
      const over = minLeft - rawL;
      const damp = over * 0.25;
      rawL = minLeft - damp;
      rawR = minLeft + state.thumbWidth - damp * 0.4;
    } else if (rawR > maxRight) {
      const over = rawR - maxRight;
      const damp = over * 0.25;
      rawR = maxRight + damp;
      rawL = maxRight - state.thumbWidth + damp * 0.4;
    } else {
      // Subtle velocity stretch while scrubbing
      const nearestIdx = findNearestIndex((rawL + rawR) / 2);
      const nearestW = rects[nearestIdx]?.width ?? state.thumbWidth;
      const center = (rawL + rawR) / 2;
      const blendedW = state.thumbWidth + (nearestW - state.thumbWidth) * 0.35;
      rawL = center - blendedW / 2;
      rawR = center + blendedW / 2;
    }

    leftEdge.current = { pos: rawL, vel: 0 };
    rightEdge.current = { pos: rawR, vel: 0 };
    applyThumbStyle(rawL, rawR, state.thumbWidth);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const wasDragged = state.moved;
    state.active = false;
    state.moved = false;
    setIsDragging(false);

    if (wasDragged) {
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      const center = (leftEdge.current.pos + rightEdge.current.pos) / 2;
      const nearestIdx = findNearestIndex(center);
      const nextItem = items[nearestIdx];
      if (nextItem && nextItem.value !== value) {
        onChange(nextItem.value);
      } else {
        moveToIndex(nearestIdx, false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % items.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = items.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const targetItem = items[nextIdx];
      onChange(targetItem.value);
      buttonRefs.current[nextIdx]?.focus();
    }
  };

  const optionRole = role === 'tablist' ? 'tab' : 'radio';

  return (
    <div
      ref={trackRef}
      role={role}
      aria-label={ariaLabel}
      className={`rubber-segment ${fullWidth ? 'rubber-segment--full' : ''} ${className}`}
      style={{
        backgroundColor: trackColor,
        border: borderColor !== 'transparent' ? `1px solid ${borderColor}` : undefined,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div ref={innerRef} className="rubber-segment-inner">
        <div
          ref={thumbRef}
          aria-hidden="true"
          className="rubber-segment-thumb"
          style={{
            backgroundColor: thumbColor,
            opacity: 0,
            cursor: isDragging ? 'grabbing' : undefined,
          }}
        />
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.value}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role={optionRole}
              aria-selected={optionRole === 'tab' ? isActive : undefined}
              aria-checked={optionRole === 'radio' ? isActive : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => {
                if (!isDragging) onChange(item.value);
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="rubber-segment-option"
              style={{
                color: isActive ? activeTextColor : inactiveTextColor,
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default RubberSegment;
