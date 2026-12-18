'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getEvaluation,
  getTask,
  getTasks,
  submitAnswer,
} from '@/lib/api/client';
import type { SubmitAnswerPayload } from '@/lib/api/endpoints/tasks';
import type { TaskFilter } from '@/lib/types';

export function useTasks(filter?: TaskFilter) {
  return useQuery({
    queryKey: ['tasks', filter ?? {}],
    queryFn: () => getTasks(filter),
  });
}

export function useTask(taskId: string) {
  const queryClient = useQueryClient();

  const taskQuery = useQuery({
    queryKey: ['tasks', 'detail', taskId],
    queryFn: () => getTask(taskId),
    enabled: Boolean(taskId),
  });

  const submitMutation = useMutation({
    mutationFn: (payload: SubmitAnswerPayload) => submitAnswer(taskId, payload),
    onSuccess: () => {
      // Only Capability/Progress updates on submitAnswer; dayplan stays locked in localStorage
      void queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });

  return {
    task: taskQuery.data,
    isLoading: taskQuery.isLoading,
    isError: taskQuery.isError,
    error: taskQuery.error,
    refetch: taskQuery.refetch,
    submit: submitMutation.mutateAsync,
    submission: submitMutation.data,
    isSubmitting: submitMutation.isPending,
  };
}

export function useEvaluation(submissionId?: string) {
  return useQuery({
    queryKey: ['evaluations', submissionId],
    queryFn: () => getEvaluation(submissionId as string),
    enabled: Boolean(submissionId),
  });
}
