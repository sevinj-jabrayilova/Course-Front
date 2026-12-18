import type {
  Capability,
  LevelEstimate,
  Topic,
  TopicState,
} from '@/lib/types';

export interface CapabilityAttemptRecord {
  difficulty: LevelEstimate;
  correct: boolean;
  attemptedAt: string;
}

export type CapabilityLookup =
  | ReadonlyMap<string, Capability>
  | Readonly<Record<string, Capability | undefined>>;

function getCap(
  capMap: CapabilityLookup,
  topicSlug: string
): Capability | undefined {
  if (capMap instanceof Map) {
    return capMap.get(topicSlug);
  }
  return (capMap as Readonly<Record<string, Capability | undefined>>)[
    topicSlug
  ];
}

/**
 * Computes weighted capability score (0..100):
 * score = 100 * sum(w_i * c_i) / sum(w_i)
 * where w_i = difficulty_i (1..5) * recency_i (last 5 attempts: 1.0, earlier: 0.6)
 * and c_i = 1 (correct) | 0 (incorrect).
 */
export function computeCapabilityScore(
  attempts: readonly CapabilityAttemptRecord[]
): number {
  if (attempts.length === 0) {
    return 0;
  }

  const total = attempts.length;
  let weightedCorrect = 0;
  let totalWeight = 0;

  for (let i = 0; i < total; i += 1) {
    const attempt = attempts[i];
    const recency = i >= total - 5 ? 1.0 : 0.6;
    const weight = attempt.difficulty * recency;
    const c = attempt.correct ? 1 : 0;
    weightedCorrect += weight * c;
    totalWeight += weight;
  }

  if (totalWeight === 0) {
    return 0;
  }

  return Math.round((100 * weightedCorrect) / totalWeight);
}

/**
 * Computes capability confidence in range 0..1.
 */
export function computeCapabilityConfidence(attemptsCount: number): number {
  return Math.min(1, Math.max(0, attemptsCount) / 12);
}

export function buildCapability(
  topicSlug: string,
  attempts: readonly CapabilityAttemptRecord[]
): Capability {
  const lastSeenAt =
    attempts.length > 0 ? attempts[attempts.length - 1].attemptedAt : undefined;

  return {
    topicSlug,
    score: computeCapabilityScore(attempts),
    confidence: computeCapabilityConfidence(attempts.length),
    attempts: attempts.length,
    lastSeenAt,
  };
}

/**
 * Deterministically computes a topic's current state from its prerequisites and capability.
 */
export function topicState(
  topic: Pick<Topic, 'prereqSlugs'>,
  cap: Capability | undefined,
  capMap: CapabilityLookup
): TopicState {
  const hasLockedPrereq = topic.prereqSlugs.some((prereqSlug) => {
    const prereqCap = getCap(capMap, prereqSlug);
    return (prereqCap?.score ?? 0) < 50;
  });

  if (hasLockedPrereq) {
    return 'locked';
  }

  if (!cap || cap.attempts === 0) {
    return 'available';
  }

  if (cap.score >= 85 && cap.confidence >= 0.6) {
    return 'mastered';
  }

  return 'practiced';
}
