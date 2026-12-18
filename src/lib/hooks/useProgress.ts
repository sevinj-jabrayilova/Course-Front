'use client';

import { useQuery } from '@tanstack/react-query';
import { getActivity, getProgress, getWeakTopics } from '@/lib/api/client';

export function useProgress() {
  const progressQuery = useQuery({
    queryKey: ['progress'],
    queryFn: getProgress,
  });

  const weakTopicsQuery = useQuery({
    queryKey: ['progress', 'weak-topics'],
    queryFn: getWeakTopics,
  });

  const activityQuery = useQuery({
    queryKey: ['progress', 'activity'],
    queryFn: getActivity,
  });

  return {
    progress: progressQuery.data,
    weakTopics: weakTopicsQuery.data,
    activity: activityQuery.data,
    progressQuery,
    weakTopicsQuery,
    activityQuery,
    isLoading:
      progressQuery.isLoading ||
      weakTopicsQuery.isLoading ||
      activityQuery.isLoading,
    isError:
      progressQuery.isError ||
      weakTopicsQuery.isError ||
      activityQuery.isError,
    refetch: () => {
      void progressQuery.refetch();
      void weakTopicsQuery.refetch();
      void activityQuery.refetch();
    },
  };
}
