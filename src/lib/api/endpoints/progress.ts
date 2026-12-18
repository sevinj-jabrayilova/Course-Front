import type { ActivityEntry, Progress, WeakTopic } from '@/lib/types';
import { requestJson } from '../http';
import {
  activityResponseSchema,
  progressSchema,
  weakTopicsResponseSchema,
} from '../schemas';

export async function fetchProgress(): Promise<Progress> {
  return requestJson('/api/progress', progressSchema);
}

export async function fetchWeakTopics(): Promise<WeakTopic[]> {
  return requestJson('/api/progress/weak-topics', weakTopicsResponseSchema);
}

export async function fetchActivity(): Promise<ActivityEntry[]> {
  return requestJson('/api/progress/activity', activityResponseSchema);
}
