'use client';

import { useQuery } from '@tanstack/react-query';
import {
  getMaterial,
  getPath,
  getTopic,
  getTopics,
  getTracks,
} from '@/lib/api/client';

export function useTracks() {
  return useQuery({
    queryKey: ['tracks'],
    queryFn: getTracks,
    staleTime: 5 * 60_000,
  });
}

export function useTopics(trackId: string) {
  return useQuery({
    queryKey: ['topics', trackId],
    queryFn: () => getTopics(trackId),
    enabled: Boolean(trackId),
  });
}

export function useTopic(slug: string) {
  return useQuery({
    queryKey: ['topics', 'detail', slug],
    queryFn: () => getTopic(slug),
    enabled: Boolean(slug),
  });
}

export function useMaterial(topicId: string) {
  return useQuery({
    queryKey: ['materials', topicId],
    queryFn: () => getMaterial(topicId),
    enabled: Boolean(topicId),
  });
}

export function usePath() {
  return useQuery({
    queryKey: ['path'],
    queryFn: getPath,
  });
}
