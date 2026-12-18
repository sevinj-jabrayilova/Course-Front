import type { Capability } from './domain';

export interface WeakTopic {
  topicId: string;
  topicSlug: string;
  title: string;
  missRate: number;
}

export interface ActivityEntry {
  date: string;
  count: number;
}

export interface Progress {
  trackId: string;
  capabilities: Capability[];
  weakTopics: WeakTopic[];
  totalTasksCompleted: number;
  weeklyActivity: ActivityEntry[];
}
