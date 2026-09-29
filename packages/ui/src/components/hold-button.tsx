import * as React from 'react';
import { cn } from '../utils/cn';

export interface HoldButtonProps {
  onComplete: () => void;
  disabled?: boolean;
  holdDurationMs?: number;
  className?: string;
  primaryLabel?: string;
  subLabel?: string;
}

export function HoldButton({
  onComplete,
  disabled = false,
  holdDurationMs = 1500,
  className,
  primaryLabel = '[ EXECUTE_HANDSHAKE ]',
  subLabel = '// HOLD TO EXECUTE (1.5S)',
}: HoldButtonProps) {
  const [progress, setProgress] = React.useState<number>(0);
  const [isCompleted, setIsCompleted] = React.useState<boolean>(false);
  const [isHolding, setIsHolding] = React.useState<boolean>(false);

  const startTimeRef = React.useRef<number | null>(null);
  const animationFrameRef = React.useRef<number | null>(null);
  const isHoldingRef = React.useRef<boolean>(false);
  const isCompletedRef = React.useRef<boolean>(false);

  const cancelHold = React.useCallback(() => {
    isHoldingRef.current = false;
    setIsHolding(false);
    startTimeRef.current = null;

    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (!isCompletedRef.current) {
      setProgress(0);
    }
  }, []);

  const step = React.useCallback(
    (timestamp: number) => {
      if (!isHoldingRef.current || isCompletedRef.current) return;

      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const currentProgress = Math.min((elapsed / holdDurationMs) * 100, 100);

      setProgress(currentProgress);

      if (elapsed >= holdDurationMs) {
        isCompletedRef.current = true;
        setIsCompleted(true);
        isHoldingRef.current = false;
        setIsHolding(false);
        setProgress(100);

        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate(50);
        }

        onComplete();
      } else {
        animationFrameRef.current = requestAnimationFrame(step);
      }
    },
    [holdDurationMs, onComplete],
  );

  const startHold = React.useCallback(() => {
    if (disabled || isCompletedRef.current || isHoldingRef.current) return;

    isHoldingRef.current = true;
    setIsHolding(true);
    startTimeRef.current = null;
    animationFrameRef.current = requestAnimationFrame(step);
  }, [disabled, step]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      if (!e.repeat) {
        e.preventDefault();
        startHold();
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      cancelHold();
    }
  };

  React.useEffect(() => {
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const calculatedSubLabel = React.useMemo(() => {
    if (disabled) return '// COMPLETE REQUIRED FIELDS';
    if (isCompleted) return '// HANDSHAKE SECURED';
    if (isHolding) return `// EXECUTING: ${Math.round(progress)}%`;
    return subLabel;
  }, [disabled, isCompleted, isHolding, progress, subLabel]);

  const calculatedPrimaryLabel = React.useMemo(() => {
    if (isCompleted) return '[ SECURED ] HANDSHAKE MUTUAL CONNECTION TERMINATED';
    if (isHolding) return 'TRANSMITTING_PAYLOAD...';
    return primaryLabel;
  }, [isCompleted, isHolding, primaryLabel]);

  return (
    <button
      type="button"
      id="hold-execute-btn"
      disabled={disabled || isCompleted}
      aria-label="Hold button for 1.5 seconds to execute handshake contact payload transmission"
      aria-disabled={disabled || isCompleted}
      aria-busy={isHolding}
      onMouseDown={startHold}
      onMouseUp={cancelHold}
      onMouseLeave={cancelHold}
      onTouchStart={startHold}
      onTouchEnd={cancelHold}
      onTouchCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={cn(
        'group relative flex h-14 w-full select-none flex-col items-center justify-center overflow-hidden rounded-md border font-mono transition-all duration-150',
        'touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-base,#050505)]',
        isCompleted
          ? 'border-[var(--color-status-success,#10B981)] bg-[var(--color-status-success,#10B981)] text-[var(--color-bg-base,#050505)]'
          : disabled
            ? 'cursor-not-allowed border-[var(--color-border-default,#27272A)] bg-[var(--color-bg-elevated,#0F0F12)] opacity-40'
            : 'cursor-pointer border-[var(--color-primary-signal,#2E5BFF)] bg-[var(--color-bg-elevated,#0F0F12)] hover:border-[var(--color-primary-hover,#4D73FF)] hover:shadow-[0_0_25px_rgba(46,91,255,0.2)]',
        className,
      )}
    >
      <div
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'pointer-events-none absolute inset-y-0 start-0 bg-[var(--color-primary-signal,#2E5BFF)] transition-all',
          isHolding ? 'duration-75 ease-linear' : 'duration-150 ease-out',
        )}
        style={{ width: `${progress}%` }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <span
          className={cn(
            'text-sm font-medium tracking-wider',
            isCompleted
              ? 'text-[var(--color-bg-base,#050505)] font-bold'
              : 'text-[var(--color-text-high,#FFFFFF)]',
          )}
        >
          {calculatedPrimaryLabel}
        </span>
        <span
          aria-live="polite"
          className={cn(
            'text-[11px] tracking-tight',
            isCompleted
              ? 'text-[var(--color-bg-base,#050505)] font-semibold'
              : disabled
                ? 'text-[var(--color-text-dim,#52525B)]'
                : 'text-[var(--color-primary-signal,#2E5BFF)]',
          )}
        >
          {calculatedSubLabel}
        </span>
      </div>
    </button>
  );
}
