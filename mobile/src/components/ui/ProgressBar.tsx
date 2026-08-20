// ============================================================
// ProgressBar Component
// Animated progress/match score bar
// ============================================================
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { getMatchColor } from '@/theme/colors';

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
  height?: number;
  animated?: boolean;
  colorByScore?: boolean;
  color?: string;
}

export function ProgressBar({
  value,
  label,
  showValue = true,
  height = 8,
  animated = true,
  colorByScore = true,
  color,
}: ProgressBarProps) {
  const widthAnim = useRef(new Animated.Value(0)).current;
  const clampedValue = Math.min(100, Math.max(0, value));

  useEffect(() => {
    if (animated) {
      Animated.spring(widthAnim, {
        toValue: clampedValue,
        tension: 40,
        friction: 8,
        useNativeDriver: false,
      }).start();
    } else {
      widthAnim.setValue(clampedValue);
    }
  }, [clampedValue, animated, widthAnim]);

  const barColor = color ?? (colorByScore ? getMatchColor(clampedValue) : '#6366f1');

  const widthInterpolated = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View>
      {(label || showValue) && (
        <View className="flex-row items-center justify-between mb-1.5">
          {label && (
            <Text className="text-sm text-zinc-400">{label}</Text>
          )}
          {showValue && (
            <Text
              className="text-sm font-semibold"
              style={{ color: barColor }}
            >
              {Math.round(clampedValue)}%
            </Text>
          )}
        </View>
      )}
      <View
        className="w-full rounded-full bg-zinc-800 overflow-hidden"
        style={{ height }}
      >
        <Animated.View
          className="h-full rounded-full"
          style={{
            width: widthInterpolated,
            backgroundColor: barColor,
          }}
        />
      </View>
    </View>
  );
}
