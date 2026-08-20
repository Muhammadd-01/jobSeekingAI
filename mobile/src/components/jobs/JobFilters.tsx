import React from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { Badge } from '../ui/Badge';

interface JobFiltersProps {
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
}

const FILTERS = ['All', 'Remote', 'Full Time', 'Contract', 'Frontend', 'Backend', 'React Native'];

export function JobFilters({ selectedFilter, onSelectFilter }: JobFiltersProps) {
  return (
    <View className="mb-4">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {FILTERS.map((filter) => {
          const isSelected = selectedFilter === filter;
          return (
            <Pressable
              key={filter}
              onPress={() => onSelectFilter(filter)}
              className="mr-2"
            >
              <Badge 
                variant={isSelected ? 'primary' : 'default'} 
                label={filter}
                size="md"
              />
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
