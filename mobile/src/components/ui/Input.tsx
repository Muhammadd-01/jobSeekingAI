// ============================================================
// Input Component
// Styled text input with label, error state, and icon support
// ============================================================
import React, { forwardRef } from 'react';
import { View, Text, TextInput, type TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, hint, icon, rightIcon, className, ...props }, ref) => {
    return (
      <View className="mb-4 w-full">
        {label && (
          <Text className="mb-1.5 text-sm font-medium text-zinc-300">
            {label}
          </Text>
        )}
        <View
          className={`
            flex-row items-center
            rounded-xl border bg-zinc-900/80 px-4
            ${error ? 'border-rose-500/60' : 'border-zinc-700/60'}
          `}
        >
          {icon && <View className="mr-3">{icon}</View>}
          <TextInput
            ref={ref}
            className={`
              flex-1 py-3.5 text-base text-zinc-100
              ${className ?? ''}
            `}
            placeholderTextColor="#71717a"
            selectionColor="#818cf8"
            {...props}
          />
          {rightIcon && <View className="ml-3">{rightIcon}</View>}
        </View>
        {error && (
          <Text className="mt-1.5 text-xs text-rose-400">{error}</Text>
        )}
        {hint && !error && (
          <Text className="mt-1.5 text-xs text-zinc-500">{hint}</Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
