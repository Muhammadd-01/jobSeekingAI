import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 bg-zinc-950 items-center justify-center p-6">
      <Text className="text-6xl mb-4">😕</Text>
      <Text className="text-2xl font-bold text-zinc-100 mb-2">Page Not Found</Text>
      <Text className="text-zinc-400 text-center mb-8">
        The screen you are looking for doesn't exist or has been moved.
      </Text>
      
      <Button 
        title="Go Home" 
        onPress={() => router.replace('/')} 
        className="w-full max-w-[200px]"
      />
    </SafeAreaView>
  );
}
