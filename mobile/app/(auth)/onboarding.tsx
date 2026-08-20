import { useState, useRef } from 'react';
import { View, Text, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { useUIStore } from '@/stores/ui.store';

const { width } = Dimensions.get('window');

const pages = [
  {
    title: 'Smart Job Discovery',
    description: 'Find jobs that perfectly match your skills and experience using our advanced AI algorithms.',
    icon: '🔍',
  },
  {
    title: 'AI-Powered Matching',
    description: 'Get match scores for every job and see exactly why you are a great fit.',
    icon: '🤖',
  },
  {
    title: 'Effortless Applications',
    description: 'Apply with a single tap using your AI-optimized resume and generated cover letters.',
    icon: '📝',
  },
];

export default function Onboarding() {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const setHasSeenOnboarding = useUIStore((state) => state.setHasSeenOnboarding);

  const handleScroll = (e: any) => {
    const x = e.nativeEvent.contentOffset.x;
    setCurrentPage(Math.round(x / width));
  };

  const handleFinish = () => {
    if (setHasSeenOnboarding) setHasSeenOnboarding(true);
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <View className="flex-row justify-end p-4">
        <TouchableOpacity onPress={handleFinish}>
          <Text className="text-zinc-400 font-medium text-lg">Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        className="flex-1"
      >
        {pages.map((page, index) => (
          <View key={index} style={{ width }} className="items-center justify-center px-8 pb-10">
            <Text className="text-8xl mb-8">{page.icon}</Text>
            <Text className="text-3xl font-bold text-zinc-100 mb-4 text-center">{page.title}</Text>
            <Text className="text-base text-zinc-400 text-center leading-6">{page.description}</Text>
          </View>
        ))}
      </ScrollView>

      <View className="p-8 items-center">
        <View className="flex-row gap-3 mb-10">
          {pages.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${currentPage === index ? 'w-8 bg-indigo-500' : 'w-2 bg-zinc-700'}`}
            />
          ))}
        </View>

        {currentPage === pages.length - 1 ? (
          <Button title="Get Started" onPress={handleFinish} className="w-full" />
        ) : (
          <Button 
            title="Next" 
            onPress={() => scrollRef.current?.scrollTo({ x: (currentPage + 1) * width, animated: true })} 
            className="w-full" 
          />
        )}
      </View>
    </SafeAreaView>
  );
}
