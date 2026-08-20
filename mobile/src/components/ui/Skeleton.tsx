// ============================================================
// Skeleton Component
// Animated loading placeholder with shimmer effect
// ============================================================
import React, { useEffect, useRef } from 'react';
import { Animated, View, type ViewProps } from 'react-native';

interface SkeletonProps extends ViewProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  variant?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 8,
  variant = 'text',
  className,
  style,
  ...props
}: SkeletonProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const resolvedRadius =
    variant === 'circular'
      ? typeof height === 'number'
        ? height / 2
        : 50
      : borderRadius;

  return (
    <Animated.View
      className={`bg-zinc-800 ${className ?? ''}`}
      style={[
        {
          width,
          height,
          borderRadius: resolvedRadius,
          opacity,
        },
        style,
      ]}
      {...props}
    />
  );
}

/** Pre-composed skeleton for card-like content */
export function CardSkeleton() {
  return (
    <View className="rounded-2xl border border-zinc-800/60 bg-zinc-900/60 p-4">
      <View className="flex-row items-center mb-3">
        <Skeleton variant="circular" width={40} height={40} />
        <View className="ml-3 flex-1">
          <Skeleton width="60%" height={14} />
          <Skeleton width="40%" height={12} className="mt-2" />
        </View>
      </View>
      <Skeleton width="100%" height={12} className="mt-2" />
      <Skeleton width="80%" height={12} className="mt-2" />
      <View className="flex-row mt-3 gap-2">
        <Skeleton width={60} height={24} borderRadius={12} />
        <Skeleton width={80} height={24} borderRadius={12} />
        <Skeleton width={50} height={24} borderRadius={12} />
      </View>
    </View>
  );
}
