'use client';

import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import * as React from 'react';
import { cn } from './cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const getLabelColorClass = (hasError: boolean, isFocused: boolean): string => {
  if (hasError) return 'text-status-error';
  return isFocused ? 'text-primary-signal' : 'text-text-muted';
};

const getDescribedBy = (
  errorId: string,
  helperId: string,
  error?: string,
  helperText?: string,
): string | undefined => {
  if (error) return errorId;
  return helperText ? helperId : undefined;
};

interface InputFeedbackProps {
  readonly errorId: string;
  readonly helperId: string;
  readonly error?: string;
  readonly helperText?: string;
}

const InputFeedback = ({ errorId, helperId, error, helperText }: InputFeedbackProps) => {
  if (error) {
    return (
      <p id={errorId} role="alert" className="text-xs font-medium tracking-tight text-status-error">
        {error}
      </p>
    );
  }
  if (helperText) {
    return (
      <p id={helperId} className="text-xs tracking-tight text-text-dim">
        {helperText}
      </p>
    );
  }
  return null;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, disabled, onFocus, onBlur, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const [isFocused, setIsFocused] = React.useState<boolean>(false);
    const shouldReduceMotion = Boolean(useReducedMotion());

    const errorShakeVariants = {
      idle: { x: 0 },
      error: { x: [-4, 4, -2, 2, 0] },
    };

    return (
      <div className="flex w-full flex-col gap-1.5 font-mono text-xs">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'flex items-center gap-1 font-medium tracking-wider transition-colors duration-150',
              getLabelColorClass(Boolean(error), isFocused),
            )}
          >
            <span>&gt; {label}:</span>
          </label>
        )}

        <m.div
          animate={error && !shouldReduceMotion ? 'error' : 'idle'}
          variants={errorShakeVariants}
          transition={{ duration: 0.3 }}
          className="relative flex items-center"
        >
          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={getDescribedBy(errorId, helperId, error, helperText)}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            className={cn(
              'h-11 w-full rounded-lg border bg-black px-3.5 text-sm text-text-high',
              'placeholder:text-text-dim selection:bg-primary-signal selection:text-white',
              'transition-all duration-150 ease-out',
              'focus-visible:outline-none focus-visible:ring-1',
              error
                ? 'focus-visible:border-status-error focus-visible:ring-status-error'
                : 'hover:border-text-dim focus-visible:border-primary-signal focus-visible:ring-primary-signal',
              disabled && 'cursor-not-allowed border-border-subtle opacity-40',
              className,
            )}
            {...props}
          />

          {!shouldReduceMotion && (
            <m.span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 bg-primary-signal"
              initial={{ width: 0 }}
              animate={{ width: isFocused ? '100%' : 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          )}
        </m.div>

        <InputFeedback
          errorId={errorId}
          helperId={helperId}
          {...(error !== undefined && { error })}
          {...(helperText !== undefined && { helperText })}
        />
      </div>
    );
  },
);

Input.displayName = 'Input';
