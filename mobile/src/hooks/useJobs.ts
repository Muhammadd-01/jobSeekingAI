import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { jobService } from '../services/job.service';

export const useJobs = (query: string) => {
  return useInfiniteQuery({
    queryKey: ['jobs', query],
    queryFn: ({ pageParam = 1 }) => jobService.searchJobs(query, pageParam as number, 20),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || !lastPage.jobs || lastPage.jobs.length < 20) {
        return undefined;
      }
      return allPages.length + 1;
    },
  });
};

export const useJob = (id: string) => {
  return useQuery({
    queryKey: ['job', id],
    queryFn: () => jobService.getJobById(id),
    enabled: !!id,
  });
};
