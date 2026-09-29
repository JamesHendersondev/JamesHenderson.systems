import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-mono text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:pointer-events-none disabled:opacity-40 disabled:bg-[#27272A] disabled:text-[#888888] active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-[#2E5BFF] text-white hover:bg-[#4D73FF] hover:shadow-[0_0_20px_rgba(46,91,255,0.25)]',
        secondary:
          'bg-[#0F0F12] border border-[#27272A] text-white hover:border-[#2E5BFF] hover:shadow-[0_0_15px_rgba(46,91,255,0.15)]',
        ghost: 'bg-transparent text-[#2E5BFF] hover:text-white',
        danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626]',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
