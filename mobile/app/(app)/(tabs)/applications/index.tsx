import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export default function Applications() {
  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <View className="flex-1 p-6 justify-center">
        <EmptyState 
          title="No applications yet" 
          description="Start applying to matched jobs and track your applications here"
          icon="📋"
        />
        <Button 
          title="Find Jobs" 
          onPress={() => router.push('/(app)/(tabs)/jobs')} 
          variant="outline"
          className="mt-6"
        />
      </View>
    </SafeAreaView>
  );
}
