import * as React from 'react';
import { cn } from '../utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className="flex w-full flex-col gap-1.5 font-mono text-xs">
        {label && (
          <label
            htmlFor={inputId}
            className="flex items-center gap-1 font-medium tracking-wider text-[var(--color-text-muted,#888888)]"
          >
            <span>{label}</span>
          </label>
        )}

        <div className="relative flex items-center">
          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : helperText ? helperId : undefined}
            className={cn(
              'h-11 w-full rounded border bg-[var(--color-bg-elevated,#0F0F12)] px-3 text-sm text-[var(--color-text-high,#FFFFFF)]',
              'placeholder:text-[var(--color-text-dim,#52525B)] selection:bg-[var(--color-primary-signal,#2E5BFF)] selection:text-white',
              'transition-all duration-150 ease-out',
              'focus-visible:outline-none focus-visible:ring-1',
              error
                ? 'border-[var(--color-status-error,#EF4444)] focus-visible:border-[var(--color-status-error,#EF4444)] focus-visible:ring-[var(--color-status-error,#EF4444)]'
                : 'border-[var(--color-border-default,#27272A)] hover:border-[var(--color-text-dim,#52525B)] focus-visible:border-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-[var(--color-primary-signal,#2E5BFF)]',
              disabled &&
                'cursor-not-allowed border-[var(--color-border-subtle,#1E1E22)] opacity-40',
              className,
            )}
            {...props}
          />
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-[11px] font-medium tracking-tight text-[var(--color-status-error,#EF4444)]"
          >
            [ ERROR: {error.toUpperCase()} ]
          </p>
        ) : helperText ? (
          <p
            id={helperId}
            className="text-[11px] tracking-tight text-[var(--color-text-dim,#52525B)]"
          >
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
