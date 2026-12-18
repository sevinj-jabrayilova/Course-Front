import { http, HttpResponse } from 'msw';
import { az } from '@/i18n/az';
import { SEED_MATERIALS } from '../data/materials';
import { SEED_TOPICS } from '../data/tracks';
import { mockStore } from '../store';
import { randomDelay } from '../utils';

export const topicHandlers = [
  http.get('/api/topics', async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const trackId = url.searchParams.get('trackId');
    const items = trackId
      ? SEED_TOPICS.filter((topic) => topic.trackId === trackId)
      : SEED_TOPICS;
    return HttpResponse.json(items);
  }),

  http.get('/api/topics/:slug', async ({ params }) => {
    await randomDelay();
    const slug = String(params.slug);
    const topic = SEED_TOPICS.find((item) => item.slug === slug);
    if (!topic) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }
    return HttpResponse.json(topic);
  }),

  http.get('/api/materials/:topicId', async ({ params }) => {
    await randomDelay();
    const topicId = String(params.topicId);
    const material =
      SEED_MATERIALS.find((item) => item.topicId === topicId) ??
      SEED_MATERIALS.find((item) => item.id === topicId);
    if (!material) {
      return HttpResponse.json(
        { message: az.errors.notFound },
        { status: 404 }
      );
    }
    return HttpResponse.json(material);
  }),

  http.get('/api/path', async () => {
    await randomDelay();
    return HttpResponse.json(mockStore.computePath());
  }),
];
