'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getInterview,
  startInterview,
  submitInterview,
  submitInterviewAnswer,
} from '@/lib/api/client';
import type { SubmitAnswerPayload } from '@/lib/api/endpoints/tasks';
import type { InterviewDurationMinutes } from '@/lib/types';

export function useInterview(interviewId?: string) {
  const queryClient = useQueryClient();

  const sessionQuery = useQuery({
    queryKey: ['interviews', interviewId],
    queryFn: () => getInterview(interviewId as string),
    enabled: Boolean(interviewId),
  });

  const startMutation = useMutation({
    mutationFn: (durationMinutes: InterviewDurationMinutes) =>
      startInterview(durationMinutes),
  });

  const answerMutation = useMutation({
    mutationFn: ({
      sessionId,
      taskId,
      payload,
    }: {
      sessionId: string;
      taskId: string;
      payload: SubmitAnswerPayload;
    }) => submitInterviewAnswer(sessionId, taskId, payload),
    onSuccess: () => {
      if (interviewId) {
        void queryClient.invalidateQueries({
          queryKey: ['interviews', interviewId],
        });
      }
    },
  });

  const finishMutation = useMutation({
    mutationFn: (sessionId: string) => submitInterview(sessionId),
    onSuccess: () => {
      if (interviewId) {
        void queryClient.invalidateQueries({
          queryKey: ['interviews', interviewId],
        });
      }
    },
  });

  return {
    session: sessionQuery.data,
    isLoading: sessionQuery.isLoading,
    isError: sessionQuery.isError,
    error: sessionQuery.error,
    refetch: sessionQuery.refetch,
    start: startMutation.mutateAsync,
    isStarting: startMutation.isPending,
    submitTaskAnswer: answerMutation.mutateAsync,
    isSubmittingAnswer: answerMutation.isPending,
    finish: finishMutation.mutateAsync,
    isFinishing: finishMutation.isPending,
  };
}
