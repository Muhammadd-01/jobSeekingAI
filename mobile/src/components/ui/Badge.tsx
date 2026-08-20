// ============================================================
// Badge Component
// Small label badges for status, skills, tags
// ============================================================
import React from 'react';
import { View, Text, type ViewProps } from 'react-native';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

interface BadgeProps extends ViewProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  label: string;
  icon?: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: 'bg-zinc-800 border-zinc-700', text: 'text-zinc-300' },
  primary: { bg: 'bg-indigo-500/15 border-indigo-500/30', text: 'text-indigo-300' },
  success: { bg: 'bg-emerald-500/15 border-emerald-500/30', text: 'text-emerald-300' },
  warning: { bg: 'bg-amber-500/15 border-amber-500/30', text: 'text-amber-300' },
  danger: { bg: 'bg-rose-500/15 border-rose-500/30', text: 'text-rose-300' },
  info: { bg: 'bg-sky-500/15 border-sky-500/30', text: 'text-sky-300' },
};

export function Badge({
  variant = 'default',
  size = 'sm',
  label,
  icon,
  className,
  ...props
}: BadgeProps) {
  const styles = variantStyles[variant];

  return (
    <View
      className={`
        flex-row items-center self-start rounded-full border
        ${styles.bg}
        ${size === 'sm' ? 'px-2.5 py-0.5' : 'px-3 py-1'}
        ${className ?? ''}
      `}
      {...props}
    >
      {icon && <View className="mr-1">{icon}</View>}
      <Text
        className={`
          font-medium
          ${styles.text}
          ${size === 'sm' ? 'text-xs' : 'text-sm'}
        `}
      >
        {label}
      </Text>
    </View>
  );
}
