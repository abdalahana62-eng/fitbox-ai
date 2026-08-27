'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface RadioOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  className?: string;
  direction?: 'horizontal' | 'vertical';
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, value, onChange, options, className, direction = 'horizontal', ...props }, ref) => {
    return (
      <div ref={ref} className={cn('w-full', className)} role="radiogroup" aria-label={name} {...props}>
        <div className={cn('flex gap-3', direction === 'vertical' ? 'flex-col' : 'flex-wrap')}>
          {options.map((option) => (
            <label
              key={option.value}
              className={cn(
                'relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                'bg-dark-100 border-border',
                'hover:border-neon/50 hover:bg-neon/5',
                value === option.value 
                  ? 'border-neon bg-neon/10 shadow-neon-sm' 
                  : '',
                'focus-within:ring-2 focus-within:ring-neon focus-within:ring-offset-2 focus-within:ring-offset-dark-300'
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="sr-only"
                aria-label={option.label}
              />
              {option.icon && <div className="text-2xl">{option.icon}</div>}
              <span className="font-medium text-sm text-white">{option.label}</span>
              {value === option.value && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-neon text-dark-500 rounded-full flex items-center justify-center text-xs font-bold">
                  ✓
                </div>
              )}
            </label>
          ))}
        </div>
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';