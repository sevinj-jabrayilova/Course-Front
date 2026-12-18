import type { ActivityEntry } from '@/lib/types';
import type { CapabilityAttemptRecord } from '@/lib/utils/capability';

function daysAgoIso(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

export const SEED_CAPABILITY_ATTEMPTS: Record<
  string,
  CapabilityAttemptRecord[]
> = {
  // 12 cəhd, əsasən düzgün, 14 gün əvvəl görülüb -> mastered (score >= 85, confidence 1.0) & review namizədi
  'null-tehlukesizliyi-ve-mudafieci-kod': [
    { difficulty: 1, correct: true, attemptedAt: daysAgoIso(24) },
    { difficulty: 1, correct: true, attemptedAt: daysAgoIso(23) },
    { difficulty: 2, correct: false, attemptedAt: daysAgoIso(22) },
    { difficulty: 2, correct: true, attemptedAt: daysAgoIso(21) },
    { difficulty: 2, correct: true, attemptedAt: daysAgoIso(20) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(19) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(18) },
    { difficulty: 2, correct: true, attemptedAt: daysAgoIso(17) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(16) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(15) },
    { difficulty: 4, correct: true, attemptedAt: daysAgoIso(14) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(14) },
  ],
  // 4 cəhd, son 1 gündə -> practiced & continue namizədi
  'async-await-ve-deadlock-riskleri': [
    { difficulty: 2, correct: true, attemptedAt: daysAgoIso(4) },
    { difficulty: 3, correct: false, attemptedAt: daysAgoIso(3) },
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(2) },
    { difficulty: 4, correct: true, attemptedAt: daysAgoIso(1) },
  ],
  // 3 cəhd, ən aşağı bal (~41) -> practiced & gap namizədi, həm də topic-4-ü kilidləyir (< 50)
  'linq-performans-ve-deferred-execution': [
    { difficulty: 3, correct: true, attemptedAt: daysAgoIso(5) },
    { difficulty: 2, correct: false, attemptedAt: daysAgoIso(4) },
    { difficulty: 4, correct: false, attemptedAt: daysAgoIso(3) },
  ],
  // 0 cəhd -> prereq score < 50 olduğu üçün locked
  'dependency-injection-ve-omur-dovru': [],
};

export const SEED_ACTIVITY: ActivityEntry[] = [
  { date: '2026-12-12', count: 2 },
  { date: '2026-12-13', count: 4 },
  { date: '2026-12-14', count: 1 },
  { date: '2026-12-15', count: 5 },
  { date: '2026-12-16', count: 3 },
  { date: '2026-12-17', count: 2 },
  { date: '2026-12-18', count: 4 },
];
