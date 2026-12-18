import { http, HttpResponse } from 'msw';
import { az } from '@/i18n/az';
import type { Submission, SubmissionAnswer, SubmissionFocus } from '@/lib/types';
import { SEED_TASKS } from '../data/tasks';
import { mockStore } from '../store';
import { randomDelay } from '../utils';

interface SubmitBody {
  answer: SubmissionAnswer;
  durationMs?: number;
  focus?: SubmissionFocus;
}

interface OwnCodeReviewBody {
  language: string;
  code: string;
  rubricId: string;
}

export const taskHandlers = [
  http.get('/api/tasks', async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const topicId = url.searchParams.get('topicId');
    const kind = url.searchParams.get('kind');
    const difficulty = url.searchParams.get('difficulty');
    const language = url.searchParams.get('language');

    const filtered = SEED_TASKS.filter((task) => {
      if (topicId && task.topicId !== topicId) return false;
      if (kind && task.kind !== kind) return false;
      if (difficulty && String(task.difficulty) !== difficulty) return false;
      if (language && task.language !== language) return false;
      return true;
    });

    return HttpResponse.json(filtered);
  }),

  http.get('/api/tasks/:id', async ({ params }) => {
    await randomDelay();
    const id = String(params.id);
    const task = SEED_TASKS.find((item) => item.id === id);
    if (!task) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }
    return HttpResponse.json(task);
  }),

  http.post('/api/tasks/:id/submit', async ({ params, request }) => {
    await randomDelay();
    const taskId = String(params.id);
    const task = mockStore.findTask(taskId);
    if (!task) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }

    const body = (await request.json()) as SubmitBody;
    const submission: Submission = {
      id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      taskId: task.id,
      kind: task.kind,
      answer: body.answer,
      submittedAt: new Date().toISOString(),
      durationMs: body.durationMs ?? 45_000,
      focus: body.focus,
    };

    mockStore.submissions.set(submission.id, submission);
    const evaluation = mockStore.createEvaluationForSubmission(submission, task);
    mockStore.recordTaskAttempt(task, evaluation, submission.submittedAt);

    return HttpResponse.json(submission, { status: 201 });
  }),

  http.post('/api/own-code-review', async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as OwnCodeReviewBody;
    const submission: Submission = {
      id: `sub-own-${Date.now()}`,
      taskId: 'task-12',
      kind: 'own_code_review',
      answer: {
        kind: 'own_code_review',
        code: body.code,
        rubricId: body.rubricId,
      },
      submittedAt: new Date().toISOString(),
      durationMs: 0,
    };

    mockStore.submissions.set(submission.id, submission);
    mockStore.createEvaluationForSubmission(
      submission,
      mockStore.findTask('task-12')
    );

    return HttpResponse.json(submission, { status: 201 });
  }),
];
