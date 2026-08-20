import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export default function Jobs() {
  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <View className="flex-1 p-6 justify-center">
        <EmptyState 
          title="No jobs yet" 
          description="Upload your CV and set job preferences to discover matching jobs"
          icon="💼"
        />
        <Button 
          title="Upload CV" 
          onPress={() => router.push('/(app)/cv/upload')} 
          className="mt-6"
        />
      </View>
    </SafeAreaView>
  );
}
