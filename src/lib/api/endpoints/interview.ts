import type {
  InterviewDurationMinutes,
  InterviewReport,
  InterviewSession,
  Submission,
} from '@/lib/types';
import { requestJson } from '../http';
import {
  interviewReportSchema,
  interviewSessionSchema,
  submissionSchema,
} from '../schemas';
import type { SubmitAnswerPayload } from './tasks';

export async function postStartInterview(
  durationMinutes: InterviewDurationMinutes
): Promise<InterviewSession> {
  return requestJson('/api/interviews', interviewSessionSchema, {
    method: 'POST',
    body: JSON.stringify({ durationMinutes }),
  });
}

export async function fetchInterview(id: string): Promise<InterviewSession> {
  return requestJson(
    `/api/interviews/${encodeURIComponent(id)}`,
    interviewSessionSchema
  );
}

export async function postInterviewAnswer(
  sessionId: string,
  taskId: string,
  payload: SubmitAnswerPayload
): Promise<Submission> {
  return requestJson(
    `/api/interviews/${encodeURIComponent(sessionId)}/tasks/${encodeURIComponent(taskId)}/submit`,
    submissionSchema,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function postSubmitInterview(
  sessionId: string
): Promise<InterviewReport> {
  return requestJson(
    `/api/interviews/${encodeURIComponent(sessionId)}/submit`,
    interviewReportSchema,
    {
      method: 'POST',
    }
  );
}
