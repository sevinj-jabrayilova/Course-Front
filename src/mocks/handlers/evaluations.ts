import { http, HttpResponse } from 'msw';
import { az } from '@/i18n/az';
import { mockStore } from '../store';
import { randomDelay } from '../utils';

export const evaluationHandlers = [
  http.get('/api/evaluations/:submissionId', async ({ params }) => {
    await randomDelay();
    const submissionId = String(params.submissionId);
    const evaluation = mockStore.evaluations.get(submissionId);
    if (!evaluation) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }
    return HttpResponse.json(evaluation);
  }),
];
