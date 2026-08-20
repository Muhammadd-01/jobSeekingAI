import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { Job } from '../../services/job.service';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const isRemote = job.candidate_required_location?.toLowerCase().includes('remote') || 
                   job.title?.toLowerCase().includes('remote');
                   
  return (
    <Link href={`/jobs/${job.id}`} asChild>
      <Pressable className="mb-4">
        <GlassCard variant="elevated" padding="md" className="gap-y-3">
          {/* Header: Title and Remote Badge */}
          <View className="flex-row justify-between items-start">
            <View className="flex-1 pr-4">
              <Text className="text-zinc-100 text-lg font-semibold" numberOfLines={2}>
                {job.title}
              </Text>
              <Text className="text-zinc-400 text-base mt-1">
                {job.company_name}
              </Text>
            </View>
            {isRemote && (
              <Badge variant="primary" label="Remote" />
            )}
          </View>

          {/* Details: Location and Salary */}
          <View className="flex-row items-center gap-x-4 mt-2">
            <View className="flex-row items-center gap-x-1">
              <Text className="text-zinc-500 text-sm">📍 {job.candidate_required_location || 'Not specified'}</Text>
            </View>
            {job.salary ? (
              <View className="flex-row items-center gap-x-1">
                <Text className="text-zinc-500 text-sm">💰 {job.salary}</Text>
              </View>
            ) : null}
          </View>
          
          <View className="flex-row items-center gap-x-2 mt-2">
            <Badge variant="default" label={job.job_type ? job.job_type.replace('_', ' ') : 'Job'} />
            <Badge variant="default" label={job.category || 'Tech'} />
          </View>
        </GlassCard>
      </Pressable>
    </Link>
  );
}
