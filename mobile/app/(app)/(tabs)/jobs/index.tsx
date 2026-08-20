import React, { useState } from 'react';
import { View, FlatList, ActivityIndicator, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { JobCard } from '@/components/jobs/JobCard';
import { JobFilters } from '@/components/jobs/JobFilters';
import { useJobs } from '@/hooks/useJobs';
import { EmptyState } from '@/components/ui/EmptyState';

export default function JobsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = useJobs(searchQuery);

  const jobs = data?.pages.flatMap((page) => page.jobs) || [];
  
  // Local filtering based on UI filters
  const filteredJobs = jobs.filter(job => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Remote') return job.candidate_required_location?.toLowerCase().includes('remote') || job.title?.toLowerCase().includes('remote');
    if (selectedFilter === 'Full Time') return job.job_type === 'full_time';
    if (selectedFilter === 'Contract') return job.job_type === 'contract';
    return job.title?.toLowerCase().includes(selectedFilter.toLowerCase()) || job.category?.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View className="py-4">
        <ActivityIndicator size="small" color="#818cf8" />
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <View className="px-4 pt-4 pb-2">
        <Input 
          placeholder="Search for jobs..." 
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <JobFilters 
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
        />
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#818cf8" />
        </View>
      ) : isError ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-rose-400">Error loading jobs. Please try again.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item }) => <JobCard job={item} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
          ListEmptyComponent={
            <View className="mt-10">
              <EmptyState 
                title="No jobs found" 
                description="Try adjusting your filters or search query"
                icon="🔍"
              />
            </View>
          }
          onEndReached={() => {
            if (hasNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
        />
      )}
    </SafeAreaView>
  );
}
