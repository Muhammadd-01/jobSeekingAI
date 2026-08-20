import { View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useUIStore } from '@/stores/ui.store';
import { authService } from '@/services/auth.service';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';

export default function Settings() {
  const { themeMode, setThemeMode } = useUIStore();

  const handleSignOut = async () => {
    await authService.signOut();
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <View className="flex-row items-center p-5 border-b border-zinc-800">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-zinc-400 text-lg">✕</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-zinc-100">Settings</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text className="text-zinc-400 font-medium mb-3 uppercase text-xs tracking-wider">Appearance</Text>
        <GlassCard className="mb-8 p-0 overflow-hidden">
          <View className="flex-row items-center justify-between p-4 border-b border-zinc-800/50">
            <View className="flex-row items-center">
              <Text className="text-xl mr-3">🌙</Text>
              <Text className="text-zinc-100 font-medium">Dark Mode</Text>
            </View>
            <Switch 
              value={themeMode === 'dark'} 
              onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')}
              trackColor={{ false: '#3f3f46', true: '#6366f1' }}
              thumbColor={'#ffffff'}
            />
          </View>
        </GlassCard>

        <Text className="text-zinc-400 font-medium mb-3 uppercase text-xs tracking-wider">About</Text>
        <GlassCard className="mb-8 p-0 overflow-hidden">
          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-zinc-800/50">
            <Text className="text-zinc-100 font-medium">Privacy Policy</Text>
            <Text className="text-zinc-500">›</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-zinc-800/50">
            <Text className="text-zinc-100 font-medium">Terms of Service</Text>
            <Text className="text-zinc-500">›</Text>
          </TouchableOpacity>
          <View className="flex-row items-center justify-between p-4">
            <Text className="text-zinc-100 font-medium">Version</Text>
            <Text className="text-zinc-500">1.0.0</Text>
          </View>
        </GlassCard>

        <Button 
          title="Sign Out" 
          variant="danger" 
          onPress={handleSignOut} 
          className="mt-4"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
