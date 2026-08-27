'use client';

import { cn } from '@/lib/utils';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  children?: React.ReactNode;
  showPercentage?: boolean;
  color?: 'neon' | 'blue' | 'red' | 'yellow';
}

const colors = {
  neon: 'stroke-neon',
  blue: 'stroke-blue-400',
  red: 'stroke-red-400',
  yellow: 'stroke-yellow-400',
};

const bgColors = {
  neon: 'stroke-neon/10',
  blue: 'stroke-blue-400/10',
  red: 'stroke-red-400/10',
  yellow: 'stroke-yellow-400/10',
};

export function ProgressRing({ 
  progress, 
  size = 120, 
  strokeWidth = 8, 
  className, 
  children, 
  showPercentage = true,
  color = 'neon'
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          className={cn('fill-none', bgColors[color])}
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={cn(
            'fill-none transition-all duration-1000 ease-out',
            colors[color]
          )}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ 
            filter: color === 'neon' ? 'drop-shadow(0 0 4px #00FF88)' : 'none',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children || (showPercentage && (
          <span className="font-display font-bold text-2xl text-white">
            {Math.round(progress)}%
          </span>
        ))}
      </div>
    </div>
  );
}