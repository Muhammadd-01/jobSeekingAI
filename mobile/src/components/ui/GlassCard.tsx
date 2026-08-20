// ============================================================
// GlassCard Component
// Frosted glass effect card with subtle border glow
// ============================================================
import React from 'react';
import { View, type ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'accent';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

const variantStyles = {
  default: 'bg-zinc-900/60 border-zinc-800/60',
  elevated: 'bg-zinc-800/40 border-zinc-700/50',
  accent: 'bg-indigo-950/30 border-indigo-500/20',
};

export function GlassCard({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <View
      className={`
        rounded-2xl border
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${className ?? ''}
      `}
      {...props}
    >
      {children}
    </View>
  );
}
