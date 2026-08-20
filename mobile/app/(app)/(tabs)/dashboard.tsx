import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';

export default function Dashboard() {
  const { user } = useAuth();
  
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="mb-8 mt-4">
          <Text className="text-zinc-400 text-sm mb-1">{today}</Text>
          <Text className="text-3xl font-bold text-zinc-100">
            Hello, {user?.user_metadata?.full_name?.split(' ')[0] || 'User'} 👋
          </Text>
        </View>

        <Text className="text-xl font-semibold text-zinc-100 mb-4">Overview</Text>
        <View className="flex-row flex-wrap justify-between mb-8">
          <GlassCard className="w-[48%] mb-4 p-4 items-center">
            <Text className="text-3xl mb-2">🎯</Text>
            <Text className="text-2xl font-bold text-zinc-100">12</Text>
            <Text className="text-zinc-400 text-xs">Jobs Found</Text>
          </GlassCard>
          
          <GlassCard variant="accent" className="w-[48%] mb-4 p-4 items-center">
            <Text className="text-3xl mb-2">✨</Text>
            <Text className="text-2xl font-bold text-white">5</Text>
            <Text className="text-indigo-200 text-xs">High Match</Text>
          </GlassCard>

          <GlassCard className="w-[48%] mb-4 p-4 items-center">
            <Text className="text-3xl mb-2">📋</Text>
            <Text className="text-2xl font-bold text-zinc-100">3</Text>
            <Text className="text-zinc-400 text-xs">Applications</Text>
          </GlassCard>

          <GlassCard className="w-[48%] mb-4 p-4 items-center">
            <Text className="text-3xl mb-2">🎙️</Text>
            <Text className="text-2xl font-bold text-zinc-100">1</Text>
            <Text className="text-zinc-400 text-xs">Interviews</Text>
          </GlassCard>
        </View>

        <Text className="text-xl font-semibold text-zinc-100 mb-4">Quick Actions</Text>
        <View className="gap-3 mb-8">
          <Button 
            title="Upload New CV" 
            variant="outline" 
            onPress={() => router.push('/(app)/cv/upload')} 
          />
          <Button 
            title="Search Jobs" 
            onPress={() => router.push('/(app)/(tabs)/jobs')} 
          />
        </View>
        
        <Text className="text-xl font-semibold text-zinc-100 mb-4">Recent Activity</Text>
        <GlassCard className="p-5 items-center justify-center h-32">
          <Text className="text-zinc-500">No recent activity</Text>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
