import { useEffect, useState } from 'react';
import { View, Text, Animated } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useUIStore } from '@/stores/ui.store';

export default function Splash() {
  const { isAuthenticated, isInitialized } = useAuth();
  const { hasSeenOnboarding } = useUIStore();
  const [pulse] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, [pulse]);

  useEffect(() => {
    if (isInitialized) {
      setTimeout(() => {
        if (isAuthenticated) {
          router.replace('/(app)/(tabs)/dashboard');
        } else if (!hasSeenOnboarding) {
          router.replace('/(auth)/onboarding');
        } else {
          router.replace('/(auth)/login');
        }
      }, 1500);
    }
  }, [isInitialized, isAuthenticated, hasSeenOnboarding]);

  return (
    <View className="flex-1 items-center justify-center bg-zinc-950">
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <Text className="text-4xl font-bold text-indigo-500">JobSeeking AI</Text>
      </Animated.View>
    </View>
  );
}
