import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, useWindowDimensions, Pressable } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useJob } from '@/hooks/useJobs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import * as WebBrowser from 'expo-web-browser';

// A simple HTML stripper if react-native-render-html is not available
// Real apps would use react-native-render-html or similar.
const stripHtml = (html: string) => {
  return html.replace(/<[^>]*>?/gm, '');
};

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: job, isLoading, isError } = useJob(id);
  const { height } = useWindowDimensions();

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-zinc-950 justify-center items-center">
        <Stack.Screen options={{ title: 'Job Details', headerBackTitle: 'Back' }} />
        <ActivityIndicator size="large" color="#818cf8" />
      </SafeAreaView>
    );
  }

  if (isError || !job) {
    return (
      <SafeAreaView className="flex-1 bg-zinc-950 justify-center items-center p-4">
        <Stack.Screen options={{ title: 'Not Found', headerBackTitle: 'Back' }} />
        <Text className="text-zinc-300 text-lg mb-4 text-center">Job not found or error loading details.</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const handleApply = async () => {
    if (job.url) {
      await WebBrowser.openBrowserAsync(job.url);
    }
  };

  const isRemote = job.candidate_required_location?.toLowerCase().includes('remote') || 
                   job.title?.toLowerCase().includes('remote');

  return (
    <SafeAreaView className="flex-1 bg-zinc-950" edges={['bottom']}>
      <Stack.Screen 
        options={{ 
          title: job.company_name,
          headerBackTitle: 'Back',
          headerTintColor: '#f4f4f5',
          headerStyle: { backgroundColor: '#09090b' },
        }} 
      />
      
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        <Text className="text-3xl font-bold text-zinc-100 mb-2">{job.title}</Text>
        <Text className="text-xl text-zinc-400 mb-6">{job.company_name}</Text>

        <View className="flex-row flex-wrap gap-2 mb-6">
          {isRemote && <Badge variant="primary" label="Remote" />}
          <Badge variant="default" label={job.job_type ? job.job_type.replace('_', ' ') : 'Job'} />
          <Badge variant="default" label={job.category || 'Tech'} />
          {job.salary ? <Badge variant="success" label={job.salary} /> : null}
          <Badge variant="default" label={job.candidate_required_location || 'Not specified'} />
        </View>

        <GlassCard padding="lg" className="mb-6">
          <Text className="text-lg font-semibold text-zinc-100 mb-4">About the Role</Text>
          <Text className="text-zinc-300 leading-relaxed text-base">
            {stripHtml(job.description || 'No description provided.')}
          </Text>
        </GlassCard>
      </ScrollView>

      {/* Apply Button Footer */}
      <View className="p-4 bg-zinc-950/90 border-t border-zinc-800/60 pt-4">
        <Button 
          title="Apply Now" 
          onPress={handleApply}
          size="lg"
          className="w-full"
        />
      </View>
    </SafeAreaView>
  );
}
