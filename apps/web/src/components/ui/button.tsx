'use client';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as m from 'motion/react-m';
import * as React from 'react';
import { cn } from './cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-mono text-sm font-medium select-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-signal focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-40 disabled:bg-border-default disabled:text-text-muted hover:scale-[1.02] active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary:
          'bg-primary-signal text-white shadow-[0_0_15px_rgba(46,91,255,0.25)] hover:bg-primary-hover hover:shadow-[0_0_24px_rgba(46,91,255,0.45)]',
        secondary:
          'border border-border-default bg-black text-white hover:border-primary-signal hover:shadow-[0_0_18px_rgba(46,91,255,0.2)]',
        ghost: 'bg-transparent text-text-muted hover:bg-white/5 hover:text-text-high',
        danger:
          'bg-status-error text-white shadow-[0_0_15px_rgba(239,68,68,0.25)] hover:bg-red-600 hover:shadow-[0_0_24px_rgba(239,68,68,0.4)]',
        terminal:
          'border border-border-default bg-black text-primary-signal hover:border-primary-signal hover:text-white',
        icon: 'size-10 rounded-xl border border-border-default bg-black text-primary-signal hover:border-primary-signal hover:shadow-[0_0_16px_rgba(46,91,255,0.25)]',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'size-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const LoadingSpinner = () => (
  <m.svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="size-4 shrink-0 stroke-current"
    fill="none"
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
  >
    <circle cx="12" cy="12" r="9" strokeWidth="2.5" opacity="0.25" />
    <path
      d="M12 3a9 9 0 0 1 9 9"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="stroke-current"
    />
  </m.svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, isLoading = false, disabled, children, ...props },
    ref,
  ) => {
    if (asChild) {
      return (
        <Slot ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {isLoading && <LoadingSpinner />}
        <span className={cn('inline-flex items-center gap-2', isLoading && 'opacity-80')}>
          {children}
        </span>
      </button>
    );
  },
);

Button.displayName = 'Button';
