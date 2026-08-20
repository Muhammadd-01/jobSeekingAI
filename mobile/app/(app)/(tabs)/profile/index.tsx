import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/auth.service';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';

export default function Profile() {
  const { user } = useAuth();
  
  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
    : 'U';

  const handleSignOut = async () => {
    await authService.signOut();
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="items-center mb-8 mt-4">
          <View className="w-24 h-24 rounded-full bg-indigo-500/20 border-2 border-indigo-500 items-center justify-center mb-4">
            <Text className="text-3xl font-bold text-indigo-400">{initials}</Text>
          </View>
          <Text className="text-2xl font-bold text-zinc-100">
            {user?.user_metadata?.full_name || 'User Profile'}
          </Text>
          <Text className="text-zinc-400 mt-1">{user?.email}</Text>
        </View>

        <View className="gap-3 mb-8">
          <GlassCard className="p-0 overflow-hidden">
            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-zinc-800/50">
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">✏️</Text>
                <Text className="text-zinc-100 font-medium">Edit Profile</Text>
              </View>
              <Text className="text-zinc-500">›</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 border-b border-zinc-800/50"
              onPress={() => router.push('/(app)/cv/upload')}
            >
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">📄</Text>
                <Text className="text-zinc-100 font-medium">Upload CV</Text>
              </View>
              <Text className="text-zinc-500">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-zinc-800/50">
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">🎯</Text>
                <Text className="text-zinc-100 font-medium">Job Preferences</Text>
              </View>
              <Text className="text-zinc-500">›</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center justify-between p-4"
              onPress={() => router.push('/(app)/settings')}
            >
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">⚙️</Text>
                <Text className="text-zinc-100 font-medium">Settings</Text>
              </View>
              <Text className="text-zinc-500">›</Text>
            </TouchableOpacity>
          </GlassCard>
        </View>

        <Button 
          title="Sign Out" 
          variant="danger" 
          onPress={handleSignOut} 
          className="mt-auto mb-4"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
