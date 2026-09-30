import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-mono text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-primary-signal,#2E5BFF) focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:pointer-events-none disabled:opacity-40 disabled:bg-(--color-border-default,#27272A) disabled:text-(--color-text-muted,#888888) active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-(--color-primary-signal,#2E5BFF) text-white hover:bg-(--color-primary-hover,#4D73FF) hover:shadow-[0_0_20px_rgba(46,91,255,0.35)]',
        secondary:
          'bg-(--color-bg-elevated,#0F0F12) border border-(--color-border-default,#27272A) text-white hover:border-(--color-primary-signal,#2E5BFF) hover:shadow-[0_0_15px_rgba(46,91,255,0.15)]',
        ghost:
          'bg-transparent text-(--color-text-muted,#888888) hover:bg-(--color-bg-surface-hover,#18181B) hover:text-(--color-text-high,#FFFFFF)',
        danger:
          'bg-(--color-status-error,#EF4444) text-white hover:bg-red-600 hover:shadow-[0_0_15px_rgba(239,68,68,0.25)]',
        terminal:
          'bg-[#0A0A0C] border border-(--color-border-default,#27272A) text-(--color-primary-signal,#2E5BFF) hover:border-(--color-primary-signal,#2E5BFF) hover:text-white',
        icon: 'h-10 w-10 p-0 rounded-xl bg-[#0A0A0C] border border-(--color-border-default,#27272A) text-(--color-primary-signal,#2E5BFF) hover:border-(--color-primary-signal,#2E5BFF) hover:shadow-[0_0_15px_rgba(46,91,255,0.2)]',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10 p-0',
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
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    );
  },
);

Button.displayName = 'Button';
