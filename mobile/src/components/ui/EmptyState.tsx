// ============================================================
// EmptyState Component
// Displayed when lists or sections have no data
// ============================================================
import React from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      {icon && (
        <View className="mb-4 rounded-full bg-zinc-800/60 p-5">{icon}</View>
      )}
      <Text className="text-lg font-semibold text-zinc-200 text-center">
        {title}
      </Text>
      {description && (
        <Text className="mt-2 text-sm text-zinc-500 text-center leading-5">
          {description}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button
          variant="primary"
          size="md"
          onPress={onAction}
          className="mt-6"
        >
          {actionLabel}
        </Button>
      )}
    </View>
  );
}
