import { http, HttpResponse } from 'msw';
import { SEED_TRACKS } from '../data/tracks';
import { randomDelay } from '../utils';

export const trackHandlers = [
  http.get('/api/tracks', async () => {
    await randomDelay();
    return HttpResponse.json(SEED_TRACKS);
  }),
];
