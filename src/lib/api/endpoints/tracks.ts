import type { Material, Topic, Track } from '@/lib/types';
import { requestJson } from '../http';
import {
  materialSchema,
  topicSchema,
  topicsResponseSchema,
  tracksResponseSchema,
} from '../schemas';

export async function fetchTracks(): Promise<Track[]> {
  return requestJson('/api/tracks', tracksResponseSchema);
}

export async function fetchTopics(trackId: string): Promise<Topic[]> {
  const params = new URLSearchParams({ trackId });
  return requestJson(`/api/topics?${params.toString()}`, topicsResponseSchema);
}

export async function fetchTopic(slug: string): Promise<Topic> {
  return requestJson(`/api/topics/${encodeURIComponent(slug)}`, topicSchema);
}

export async function fetchMaterial(topicId: string): Promise<Material> {
  return requestJson(
    `/api/materials/${encodeURIComponent(topicId)}`,
    materialSchema
  );
}
