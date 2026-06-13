import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  glass?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  hover = false,
  glass = false,
  gradient = false,
  onClick,
}) => {
  return (
    <div
      className={clsx(
        'rounded-2xl transition-all duration-300',
        glass
          ? 'glass-card'
          : 'bg-white border border-surface-200 shadow-sm',
        hover && 'hover:shadow-glass hover:-translate-y-0.5 cursor-pointer',
        gradient && 'bg-gradient-primary text-white border-0',
        paddingClasses[padding],
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

// KPI Stat Card
interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'accent';
}

const colorMap = {
  primary: {
    bg: 'bg-primary-100',
    text: 'text-primary-600',
    icon: 'bg-primary-500',
  },
  success: {
    bg: 'bg-success-100',
    text: 'text-success-600',
    icon: 'bg-success-500',
  },
  warning: {
    bg: 'bg-warning-100',
    text: 'text-warning-600',
    icon: 'bg-warning-500',
  },
  danger: {
    bg: 'bg-danger-100',
    text: 'text-danger-600',
    icon: 'bg-danger-500',
  },
  accent: {
    bg: 'bg-accent-100',
    text: 'text-accent-600',
    icon: 'bg-accent-500',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  color = 'primary',
}) => {
  const colors = colorMap[color];

  return (
    <Card hover className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-surface-500">{title}</p>
          <p className="text-3xl font-bold font-display text-surface-900">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <span
                className={clsx(
                  'text-sm font-semibold',
                  change >= 0 ? 'text-success-600' : 'text-danger-600'
                )}
              >
                {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
              </span>
              {changeLabel && (
                <span className="text-xs text-surface-400">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        <div
          className={clsx(
            'p-3 rounded-xl text-white shadow-lg',
            colors.icon
          )}
        >
          {icon}
        </div>
      </div>
      {/* Decorative gradient blob */}
      <div
        className={clsx(
          'absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10',
          colors.icon
        )}
      />
    </Card>
  );
};
