import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface TimeWheelProps {
  format?: '12h' | '24h';
  minuteStep?: number;
  visibleRows?: number;
  rowHeight?: number;
  fontSize?: number;
  inertia?: number;
  settle?: number;
  surfaceColor?: string;
  selectionColor?: string;
  inkColor?: string;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (time: string) => void;
  ariaLabel?: string;
  className?: string;
}

function parseTime(str: string | undefined, fallback = '15:30'): { h: number; m: number } {
  const raw = str && /^\d{1,2}:\d{2}$/.test(str.trim()) ? str.trim() : fallback;
  const [hs, ms] = raw.split(':');
  const h = Math.min(23, Math.max(0, parseInt(hs, 10) || 0));
  const m = Math.min(59, Math.max(0, parseInt(ms, 10) || 0));
  return { h, m };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface WheelColumnProps {
  items: string[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  visibleRows: number;
  rowHeight: number;
  fontSize: number;
  inertia: number;
  settle: number;
  inkColor: string;
  disabled: boolean;
  ariaLabel: string;
}

function WheelColumn({
  items,
  selectedIndex,
  onSelectIndex,
  visibleRows,
  rowHeight,
  fontSize,
  inertia,
  settle,
  inkColor,
  disabled,
  ariaLabel,
}: WheelColumnProps) {
  const [offset, setOffset] = useState(selectedIndex);
  const offsetRef = useRef(selectedIndex);
  const dragRef = useRef<{
    active: boolean;
    startY: number;
    startOffset: number;
    lastY: number;
    lastTime: number;
    velocity: number;
  }>({
    active: false,
    startY: 0,
    startOffset: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
  });
  const animRef = useRef<number | null>(null);
  const wheelTimerRef = useRef<number | null>(null);

  const maxIndex = Math.max(0, items.length - 1);
  const halfRows = Math.floor(visibleRows / 2);
  const height = visibleRows * rowHeight;

  const stopAnim = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const animateTo = useCallback(
    (targetIdx: number, durationSec: number) => {
      stopAnim();
      const clamped = Math.max(0, Math.min(maxIndex, targetIdx));
      const startVal = offsetRef.current;
      const delta = clamped - startVal;

      if (Math.abs(delta) < 0.001 || durationSec <= 0) {
        offsetRef.current = clamped;
        setOffset(clamped);
        return;
      }

      const startTime = performance.now();
      const durationMs = durationSec * 1000;

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        // Smooth cubic settle easing
        const eased = 1 - Math.pow(1 - t, 3);
        const next = startVal + delta * eased;
        offsetRef.current = next;
        setOffset(next);

        if (t < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(step);
    },
    [maxIndex, stopAnim],
  );

  // Sync when controlled value changes externally
  useEffect(() => {
    if (!dragRef.current.active && Math.abs(offsetRef.current - selectedIndex) > 0.01) {
      animateTo(selectedIndex, settle * 0.85);
    }
  }, [selectedIndex, animateTo, settle]);

  useEffect(() => {
    return () => {
      stopAnim();
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
    };
  }, [stopAnim]);

  const commitNearest = useCallback(
    (rawOffset: number) => {
      const snapped = Math.max(0, Math.min(maxIndex, Math.round(rawOffset)));
      animateTo(snapped, settle);
      if (snapped !== selectedIndex) {
        onSelectIndex(snapped);
      }
    },
    [maxIndex, animateTo, settle, selectedIndex, onSelectIndex],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    stopAnim();
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragRef.current = {
      active: true,
      startY: e.clientY,
      startOffset: offsetRef.current,
      lastY: e.clientY,
      lastTime: now,
      velocity: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || disabled) return;
    const now = performance.now();
    const dt = Math.max(8, now - dragRef.current.lastTime);
    const dyFromLast = dragRef.current.lastY - e.clientY;
    dragRef.current.velocity = dyFromLast / rowHeight / (dt / 1000); // rows per second
    dragRef.current.lastY = e.clientY;
    dragRef.current.lastTime = now;

    const totalDy = dragRef.current.startY - e.clientY;
    const raw = dragRef.current.startOffset + totalDy / rowHeight;
    // Slight rubber-band resistance past bounds
    let clamped = raw;
    if (raw < 0) clamped = raw * 0.25;
    if (raw > maxIndex) clamped = maxIndex + (raw - maxIndex) * 0.25;

    offsetRef.current = clamped;
    setOffset(clamped);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const totalMove = Math.abs(dragRef.current.startY - e.clientY);
    dragRef.current.active = false;

    if (totalMove < 6) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relY = e.clientY - rect.top;
      const tappedOffset = relY / rowHeight - halfRows;
      commitNearest(offsetRef.current + tappedOffset);
      return;
    }

    const projected = offsetRef.current + dragRef.current.velocity * inertia;
    commitNearest(projected);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    stopAnim();
    const stepDelta = e.deltaY / (rowHeight * 2.2);
    const next = Math.max(0, Math.min(maxIndex, offsetRef.current + stepDelta));
    offsetRef.current = next;
    setOffset(next);

    if (wheelTimerRef.current !== null) {
      window.clearTimeout(wheelTimerRef.current);
    }
    wheelTimerRef.current = window.setTimeout(() => {
      commitNearest(offsetRef.current);
    }, 90);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      commitNearest(selectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      commitNearest(selectedIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitNearest(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitNearest(maxIndex);
    }
  };

  return (
    <div
      role="listbox"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
      onKeyDown={onKeyDown}
      style={{ height }}
      className="time-wheel-column focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315743] rounded-xl"
    >
      <div
        className="time-wheel-track"
        style={{
          transform: `translate3d(0, ${(halfRows - offset) * rowHeight}px, 0)`,
        }}
      >
        {items.map((label, idx) => {
          const distance = Math.abs(idx - offset);
          const opacity = Math.max(0.18, 1 - distance * 0.34);
          const scale = Math.max(0.82, 1 - distance * 0.08);
          const isSelected = Math.round(offset) === idx;

          return (
            <button
              key={label}
              type="button"
              tabIndex={-1}
              role="option"
              aria-selected={idx === selectedIndex}
              onClick={() => {
                if (!disabled) commitNearest(idx);
              }}
              style={{
                height: rowHeight,
                color: inkColor,
                opacity,
                fontSize: isSelected ? fontSize : Math.max(14, fontSize - 3),
                fontWeight: isSelected ? 700 : 500,
                transform: `scale(${scale.toFixed(3)})`,
              }}
              className="time-wheel-row tabular-nums"
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const TimeWheel: React.FC<TimeWheelProps> = ({
  format = '24h',
  minuteStep = 15,
  visibleRows = 5,
  rowHeight = 38,
  fontSize = 20,
  inertia = 0.15,
  settle = 0.32,
  surfaceColor = '#FFFFFF',
  selectionColor = '#EAE7DF',
  inkColor = '#1D382B',
  disabled = false,
  value,
  defaultValue = '15:30',
  onChange,
  ariaLabel = 'Pilih waktu',
  className = '',
}) => {
  const step = Math.max(1, Math.min(30, minuteStep));

  const minutes = useMemo(() => {
    const arr: number[] = [];
    for (let m = 0; m < 60; m += step) arr.push(m);
    return arr;
  }, [step]);

  const hours24 = useMemo(
    () => Array.from({ length: 24 }, (_, i) => i),
    [],
  );

  const hours12 = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i === 0 ? 12 : i)),
    [],
  );

  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = parseTime(value ?? internalValue, defaultValue);

  const minuteIndex = useMemo(() => {
    let best = 0;
    let bestDiff = Infinity;
    minutes.forEach((m, idx) => {
      const diff = Math.abs(m - current.m);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = idx;
      }
    });
    return best;
  }, [minutes, current.m]);

  const isPM = current.h >= 12;
  const hour12Idx = current.h % 12;

  const emitTime = (nextHour24: number, nextMinute: number) => {
    const formatted = `${pad2(nextHour24)}:${pad2(nextMinute)}`;
    if (value === undefined) {
      setInternalValue(formatted);
    }
    onChange?.(formatted);
  };

  return (
    <div
      aria-label={ariaLabel}
      style={{
        backgroundColor: surfaceColor,
        height: visibleRows * rowHeight + 16,
      }}
      className={`time-wheel ${disabled ? 'opacity-60 pointer-events-none' : ''} ${className}`}
    >
      {/* Center Selection Highlight Band */}
      <div
        aria-hidden="true"
        style={{
          backgroundColor: selectionColor,
          height: rowHeight,
        }}
        className="time-wheel-band"
      />

      {/* Top & Bottom Soft Fade Masks */}
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(to bottom, ${surfaceColor} 0%, transparent 100%)`,
        }}
        className="time-wheel-fade time-wheel-fade--top"
      />
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(to top, ${surfaceColor} 0%, transparent 100%)`,
        }}
        className="time-wheel-fade time-wheel-fade--bottom"
      />

      {/* Columns */}
      <div className="time-wheel-columns">
        {format === '24h' ? (
          <WheelColumn
            items={hours24.map(pad2)}
            selectedIndex={current.h}
            onSelectIndex={(idx) => emitTime(hours24[idx], minutes[minuteIndex])}
            visibleRows={visibleRows}
            rowHeight={rowHeight}
            fontSize={fontSize}
            inertia={inertia}
            settle={settle}
            inkColor={inkColor}
            disabled={disabled}
            ariaLabel="Jam"
          />
        ) : (
          <WheelColumn
            items={hours12.map(pad2)}
            selectedIndex={hour12Idx}
            onSelectIndex={(idx) => {
              const nextH = (isPM ? 12 : 0) + idx;
              emitTime(nextH, minutes[minuteIndex]);
            }}
            visibleRows={visibleRows}
            rowHeight={rowHeight}
            fontSize={fontSize}
            inertia={inertia}
            settle={settle}
            inkColor={inkColor}
            disabled={disabled}
            ariaLabel="Jam"
          />
        )}

        <span
          aria-hidden="true"
          style={{ color: inkColor, fontSize }}
          className="time-wheel-separator"
        >
          :
        </span>

        <WheelColumn
          items={minutes.map(pad2)}
          selectedIndex={minuteIndex}
          onSelectIndex={(idx) => emitTime(current.h, minutes[idx])}
          visibleRows={visibleRows}
          rowHeight={rowHeight}
          fontSize={fontSize}
          inertia={inertia}
          settle={settle}
          inkColor={inkColor}
          disabled={disabled}
          ariaLabel="Menit"
        />

        {format === '12h' && (
          <WheelColumn
            items={['AM', 'PM']}
            selectedIndex={isPM ? 1 : 0}
            onSelectIndex={(idx) => {
              const base = current.h % 12;
              emitTime(idx === 1 ? base + 12 : base, minutes[minuteIndex]);
            }}
            visibleRows={visibleRows}
            rowHeight={rowHeight}
            fontSize={Math.max(15, fontSize - 3)}
            inertia={inertia}
            settle={settle}
            inkColor={inkColor}
            disabled={disabled}
            ariaLabel="AM atau PM"
          />
        )}
      </div>
    </div>
  );
};

export default TimeWheel;
