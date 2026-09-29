import * as React from 'react';
import { cn } from '../utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-mono text-xs text-[#888888] tracking-wider uppercase"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? 'true' : undefined}
          className={cn(
            'h-10 w-full rounded-md bg-[#0F0F12] border border-[#27272A] px-3 py-2 font-mono text-sm text-white placeholder:text-[#52525B] transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5BFF] focus-visible:border-[#2E5BFF]',
            'disabled:cursor-not-allowed disabled:opacity-40',
            error && 'border-[#EF4444] focus-visible:ring-[#EF4444]',
            className,
          )}
          {...props}
        />

        {error && <p className="font-mono text-xs text-[#EF4444]">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';

export { Input };
