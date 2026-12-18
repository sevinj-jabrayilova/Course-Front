import { http, HttpResponse } from 'msw';
import type { Progress } from '@/lib/types';
import { SEED_ACTIVITY } from '../data/progress';
import { mockStore } from '../store';
import { randomDelay } from '../utils';

export const progressHandlers = [
  http.get('/api/progress', async () => {
    await randomDelay();
    const progress: Progress = {
      trackId: 'track-csharp',
      capabilities: mockStore.getCapabilities(),
      weakTopics: mockStore.getWeakTopics(),
      totalTasksCompleted: mockStore.totalTasksCompleted,
      weeklyActivity: mockStore.isEmptyUser
        ? SEED_ACTIVITY.map((entry) => ({ ...entry, count: 0 }))
        : SEED_ACTIVITY,
    };
    return HttpResponse.json(progress);
  }),

  http.get('/api/progress/weak-topics', async () => {
    await randomDelay();
    return HttpResponse.json(mockStore.getWeakTopics());
  }),

  http.get('/api/progress/activity', async () => {
    await randomDelay();
    return HttpResponse.json(
      mockStore.isEmptyUser
        ? SEED_ACTIVITY.map((entry) => ({ ...entry, count: 0 }))
        : SEED_ACTIVITY
    );
  }),
];
