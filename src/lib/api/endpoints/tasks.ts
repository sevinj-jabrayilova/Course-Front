import type {
  Evaluation,
  Submission,
  SubmissionAnswer,
  SubmissionFocus,
  Task,
  TaskFilter,
} from '@/lib/types';
import { requestJson } from '../http';
import {
  evaluationSchema,
  submissionSchema,
  taskSchema,
  tasksResponseSchema,
} from '../schemas';

export interface SubmitAnswerPayload {
  answer: SubmissionAnswer;
  durationMs?: number;
  focus?: SubmissionFocus;
}

export interface OwnCodeReviewInput {
  language: string;
  code: string;
  rubricId: string;
}

export async function fetchTasks(filter?: TaskFilter): Promise<Task[]> {
  const params = new URLSearchParams();
  if (filter?.topicId) params.set('topicId', filter.topicId);
  if (filter?.kind) params.set('kind', filter.kind);
  if (filter?.difficulty !== undefined) {
    params.set('difficulty', String(filter.difficulty));
  }
  if (filter?.language) params.set('language', filter.language);

  const query = params.toString();
  const url = query ? `/api/tasks?${query}` : '/api/tasks';
  return requestJson(url, tasksResponseSchema);
}

export async function fetchTask(id: string): Promise<Task> {
  return requestJson(`/api/tasks/${encodeURIComponent(id)}`, taskSchema);
}

export async function postSubmission(
  taskId: string,
  payload: SubmitAnswerPayload
): Promise<Submission> {
  return requestJson(
    `/api/tasks/${encodeURIComponent(taskId)}/submit`,
    submissionSchema,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function fetchEvaluation(submissionId: string): Promise<Evaluation> {
  return requestJson(
    `/api/evaluations/${encodeURIComponent(submissionId)}`,
    evaluationSchema
  );
}

export async function postOwnCodeReview(
  input: OwnCodeReviewInput
): Promise<Submission> {
  return requestJson('/api/own-code-review', submissionSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
