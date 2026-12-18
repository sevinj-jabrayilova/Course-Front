import { http, HttpResponse } from 'msw';
import { az } from '@/i18n/az';
import type {
  InterviewDurationMinutes,
  Submission,
  SubmissionAnswer,
  SubmissionFocus,
} from '@/lib/types';
import {
  createInitialInterviewSession,
  SEED_INTERVIEW_REPORT,
} from '../data/interview';
import { mockStore } from '../store';
import { randomDelay } from '../utils';

interface StartInterviewBody {
  durationMinutes: InterviewDurationMinutes;
}

interface InterviewAnswerBody {
  answer: SubmissionAnswer;
  durationMs?: number;
  focus?: SubmissionFocus;
}

export const interviewHandlers = [
  http.post('/api/interviews', async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as StartInterviewBody;
    const duration = body.durationMinutes ?? 45;
    const id = `interview-${Date.now()}`;
    const session = createInitialInterviewSession(id, duration);
    mockStore.interviews.set(id, session);
    return HttpResponse.json(session, { status: 201 });
  }),

  http.get('/api/interviews/:id', async ({ params }) => {
    await randomDelay();
    const id = String(params.id);
    const session = mockStore.interviews.get(id);
    if (!session) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }

    const nowMs = Date.now();
    const endsMs = Date.parse(session.endsAtServer);
    const updatedStatus =
      session.status === 'active' && nowMs > endsMs
        ? 'expired'
        : session.status;

    const updated = {
      ...session,
      status: updatedStatus,
      serverNow: new Date(nowMs).toISOString(),
    };
    mockStore.interviews.set(id, updated);

    return HttpResponse.json(updated);
  }),

  http.post(
    '/api/interviews/:sessionId/tasks/:taskId/submit',
    async ({ params, request }) => {
      await randomDelay();
      const sessionId = String(params.sessionId);
      const taskId = String(params.taskId);
      const session = mockStore.interviews.get(sessionId);
      const task = mockStore.findTask(taskId);

      if (!session || !task) {
        return HttpResponse.json(
          { message: az.errors.notFound },
          { status: 404 }
        );
      }

      const body = (await request.json()) as InterviewAnswerBody;
      const submission: Submission = {
        id: `sub-int-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        taskId: task.id,
        kind: task.kind,
        answer: body.answer,
        submittedAt: new Date().toISOString(),
        durationMs: body.durationMs ?? 30_000,
        focus: body.focus,
      };

      mockStore.submissions.set(submission.id, submission);
      mockStore.createEvaluationForSubmission(submission, task);

      session.items = session.items.map((item) =>
        item.taskId === taskId ? { ...item, submissionId: submission.id } : item
      );
      mockStore.interviews.set(sessionId, {
        ...session,
        serverNow: new Date().toISOString(),
      });

      return HttpResponse.json(submission, { status: 201 });
    }
  ),

  http.post('/api/interviews/:sessionId/submit', async ({ params }) => {
    await randomDelay();
    const sessionId = String(params.sessionId);
    const session = mockStore.interviews.get(sessionId);
    if (!session) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }

    const report = { ...SEED_INTERVIEW_REPORT };
    mockStore.interviews.set(sessionId, {
      ...session,
      status: 'graded',
      serverNow: new Date().toISOString(),
      report,
    });

    return HttpResponse.json(report);
  }),
];
