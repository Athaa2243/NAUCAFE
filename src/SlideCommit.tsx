import React, { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

export interface SlideCommitProps {
  label?: ReactNode;
  doneLabel?: ReactNode;
  errorLabel?: ReactNode;
  onConfirm?: () => void | Promise<unknown>;
  onDone?: () => void;
  onError?: (reason: unknown) => void;
  trackColor?: string;
  handleColor?: string;
  successColor?: string;
  dangerColor?: string;
  width?: number | string;
  height?: number;
  disabled?: boolean;
  className?: string;
}

type CommitState = 'idle' | 'loading' | 'done' | 'error';

const SlideCommit: React.FC<SlideCommitProps> = ({
  label = 'Geser untuk konfirmasi',
  doneLabel = 'Terkonfirmasi',
  errorLabel = 'Gagal memproses',
  onConfirm,
  onDone,
  onError,
  trackColor = '#1D382B',
  handleColor = '#F4F1EA',
  successColor = '#315743',
  dangerColor = '#B42318',
  width = '100%',
  height = 54,
  disabled = false,
  className = '',
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [measuredWidth, setMeasuredWidth] = useState(
    typeof width === 'number' ? width : 320,
  );
  const [state, setState] = useState<CommitState>('idle');
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ pointerX: number; startOffset: number }>({
    pointerX: 0,
    startOffset: 0,
  });

  const handleSize = Math.max(36, height - 8);
  const pad = 4;
  const maxTravel = Math.max(0, measuredWidth - handleSize - pad * 2);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setMeasuredWidth(el.clientWidth);
      }
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerConfirm = useCallback(async () => {
    setDragX(maxTravel);
    setState('loading');

    try {
      const result = onConfirm?.();
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        await result;
      }
      setState('done');
      window.setTimeout(() => {
        onDone?.();
      }, 650);
    } catch (err) {
      setState('error');
      onError?.(err);
      window.setTimeout(() => {
        setDragX(0);
        setState('idle');
      }, 1500);
    }
  }, [maxTravel, onConfirm, onDone, onError]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || state === 'loading' || state === 'done') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    if (state === 'error') setState('idle');
    dragStartRef.current = {
      pointerX: e.clientX,
      startOffset: dragX,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartRef.current.pointerX;
    const next = Math.max(0, Math.min(maxTravel, dragStartRef.current.startOffset + delta));
    setDragX(next);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = maxTravel * 0.78;
    if (dragX >= threshold && maxTravel > 0) {
      void triggerConfirm();
    } else {
      setDragX(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || state === 'loading' || state === 'done') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      void triggerConfirm();
    }
  };

  const progress = maxTravel > 0 ? Math.min(1, dragX / maxTravel) : 0;
  const fillBg = state === 'done' ? successColor : trackColor;
  const activeHandleBg = state === 'error' ? dangerColor : handleColor;
  const activeHandleInk = state === 'error' ? '#FFFFFF' : trackColor;

  return (
    <div
      ref={trackRef}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: `${height}px`,
        backgroundColor: fillBg,
      }}
      className={`slide-commit ${state === 'done' ? 'is-done' : ''} ${
        disabled ? 'opacity-55 pointer-events-none' : ''
      } ${className}`}
    >
      {/* Progress capsule wipe */}
      <div
        aria-hidden="true"
        style={{
          width:
            state === 'done'
              ? '100%'
              : `${pad + dragX + handleSize / 2}px`,
          backgroundColor: state === 'done' ? successColor : handleColor,
          opacity: state === 'done' ? 1 : 0.14 + progress * 0.16,
          transition: isDragging ? 'none' : 'width 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease',
        }}
        className="slide-commit-wipe"
      />

      {/* Centered Label */}
      <div
        style={{
          color:
            state === 'error'
              ? '#FFDAD6'
              : '#F4F1EA',
          opacity: state === 'loading' ? 0.55 : Math.max(0.2, 1 - progress * 0.85),
        }}
        className="slide-commit-label"
      >
        {state === 'done' ? (
          <span className="inline-flex items-center gap-2 font-bold">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{doneLabel}</span>
          </span>
        ) : state === 'error' ? (
          <span className="font-semibold">{errorLabel}</span>
        ) : (
          <span className="font-semibold">{label}</span>
        )}
      </div>

      {/* Draggable Handle */}
      {state !== 'done' && (
        <button
          type="button"
          disabled={disabled || state === 'loading'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          aria-label={typeof label === 'string' ? label : 'Geser untuk konfirmasi'}
          style={{
            width: `${handleSize}px`,
            height: `${handleSize}px`,
            backgroundColor: activeHandleBg,
            color: activeHandleInk,
            transform: `translate3d(${dragX}px, 0, 0)`,
            transition: isDragging
              ? 'none'
              : 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease',
          }}
          className="slide-commit-handle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8DDD0]"
        >
          {state === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
};

export default SlideCommit;
