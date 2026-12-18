import type { InterviewReport, InterviewSession } from '@/lib/types';

export const SEED_INTERVIEW_TASK_IDS = [
  'task-1',
  'task-4',
  'task-7',
  'task-10',
] as const;

export const SEED_INTERVIEW_REPORT: InterviewReport = {
  score: 82,
  verdict: 'Rubrik üzrə güclü nəticə — əsas backend mövzularında hazır görünürsən',
  criteria: [
    {
      label: 'Kod review dəqiqliyi',
      score: 85,
      comment:
        'Null təhlükəsizliyi və sərhəd hallarını düzgün aşkarladın, yalnız erkən qayıdış sırasını daha aydın qeyd edə bilərdin.',
    },
    {
      label: 'Asinxron proqramlaşdırma',
      score: 80,
      comment:
        '`.Result` problemini aradan qaldırdın və `CancellationToken` ötürülməsini düzgün tətbiq etdin.',
    },
    {
      label: 'İfadə aydınlığı və vaxt bölgüsü',
      score: 81,
      comment:
        'Suallara ardıcıl və səlis cavab verdin; praktiki düzəliş tapşırığına vaxtın 40%-ni ayırman optimal idi.',
    },
  ],
  strengths: [
    'Müdafiəçi proqramlaşdırma və null yoxlamalarında möhkəm baza.',
    'Bloklayıcı I/O çağırışlarını sürətlə tanıma bacarığı.',
  ],
  weaknesses: [
    'LINQ sorğularında SQL vs yaddaş icrası fərqini daha dərindən izah etməyə ehtiyac var.',
  ],
  nextSteps: [
    {
      text: 'LINQ performansı və multiple enumeration mövzusunu təkrarla.',
      topicSlug: 'linq-performans-ve-deferred-execution',
    },
    {
      text: 'Captive Dependency mövzusu üzrə tapşırığı həll et.',
      topicSlug: 'dependency-injection-ve-omur-dovru',
    },
  ],
  timeBreakdown: [
    { taskId: 'task-1', spentMs: 95000 },
    { taskId: 'task-4', spentMs: 145000 },
    { taskId: 'task-7', spentMs: 360000 },
    { taskId: 'task-10', spentMs: 520000 },
  ],
};

export function createInitialInterviewSession(
  id = 'interview-demo-1',
  durationMinutes: 25 | 45 | 60 = 45
): InterviewSession {
  const now = new Date();
  const ends = new Date(now.getTime() + durationMinutes * 60_000);
  return {
    id,
    durationMinutes,
    startedAtServer: now.toISOString(),
    endsAtServer: ends.toISOString(),
    serverNow: now.toISOString(),
    status: 'active',
    items: [
      { taskId: 'task-1', kind: 'mcq', order: 1 },
      { taskId: 'task-4', kind: 'fill_blank', order: 2 },
      { taskId: 'task-7', kind: 'code_review', order: 3 },
      { taskId: 'task-10', kind: 'fix_code', order: 4 },
    ],
  };
}
