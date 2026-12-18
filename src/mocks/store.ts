import type {
  Capability,
  Evaluation,
  InterviewSession,
  PathItem,
  Submission,
  SubmissionAnswer,
  Task,
  Topic,
  WeakTopic,
} from '@/lib/types';
import {
  buildCapability,
  type CapabilityAttemptRecord,
  topicState,
} from '@/lib/utils/capability';
import { createInitialInterviewSession } from './data/interview';
import { SEED_CAPABILITY_ATTEMPTS } from './data/progress';
import { SEED_RUBRICS, SEED_TASKS } from './data/tasks';
import { SEED_TOPICS } from './data/tracks';

const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

function shortTopicLabel(topic: Topic): string {
  if (topic.slug.includes('async-await')) return 'async/await';
  if (topic.slug.includes('linq')) return 'LINQ performansı';
  if (topic.slug.includes('null-tehlukesizliyi')) return 'Null təhlükəsizliyi';
  if (topic.slug.includes('dependency-injection')) return 'Dependency Injection';
  return topic.title;
}

class MockStore {
  public submissions = new Map<string, Submission>();
  public evaluations = new Map<string, Evaluation>();
  public interviews = new Map<string, InterviewSession>();
  public attemptsByTopic = new Map<string, CapabilityAttemptRecord[]>();
  public totalTasksCompleted = 19;
  public isEmptyUser = false;

  constructor() {
    const demoSession = createInitialInterviewSession('interview-demo-1', 45);
    this.interviews.set(demoSession.id, demoSession);
    this.restoreDemoSeed();
  }

  public restoreDemoSeed(): void {
    this.isEmptyUser = false;
    this.totalTasksCompleted = 19;
    this.attemptsByTopic.clear();
    for (const topic of SEED_TOPICS) {
      const seedAttempts = SEED_CAPABILITY_ATTEMPTS[topic.slug] ?? [];
      this.attemptsByTopic.set(topic.slug, [...seedAttempts]);
    }
  }

  public resetToEmpty(): void {
    this.isEmptyUser = true;
    this.totalTasksCompleted = 0;
    this.attemptsByTopic.clear();
    for (const topic of SEED_TOPICS) {
      this.attemptsByTopic.set(topic.slug, []);
    }
  }

  public getCapabilities(): Capability[] {
    return SEED_TOPICS.map((topic) => {
      const attempts = this.attemptsByTopic.get(topic.slug) ?? [];
      return buildCapability(topic.slug, attempts);
    });
  }

  public getCapabilityMap(): Map<string, Capability> {
    const map = new Map<string, Capability>();
    for (const cap of this.getCapabilities()) {
      map.set(cap.topicSlug, cap);
    }
    return map;
  }

  public getWeakTopics(): WeakTopic[] {
    const capMap = this.getCapabilityMap();
    return SEED_TOPICS.map((topic) => {
      const cap = capMap.get(topic.slug);
      const missRate = cap && cap.attempts > 0 ? Math.max(0, 100 - cap.score) : 0;
      return {
        topicId: topic.id,
        topicSlug: topic.slug,
        title: topic.title,
        missRate,
        attempts: cap?.attempts ?? 0,
      };
    })
      .filter((item) => item.attempts > 0 && item.missRate >= 20)
      .sort((a, b) => b.missRate - a.missRate)
      .map(({ topicId, topicSlug, title, missRate }) => ({
        topicId,
        topicSlug,
        title,
        missRate,
      }));
  }

  public recordTaskAttempt(
    task: Task,
    evaluation: Evaluation,
    attemptedAt: string
  ): void {
    this.totalTasksCompleted += 1;
    if (!task.topicId) {
      return;
    }
    const topic = SEED_TOPICS.find((item) => item.id === task.topicId);
    if (!topic) {
      return;
    }
    const current = this.attemptsByTopic.get(topic.slug) ?? [];
    current.push({
      difficulty: task.difficulty,
      correct: evaluation.score >= 70,
      attemptedAt,
    });
    this.attemptsByTopic.set(topic.slug, current);
  }

  public computePath(): PathItem[] {
    const sortedTopics = [...SEED_TOPICS].sort((a, b) => a.order - b.order);
    const capMap = this.getCapabilityMap();
    const hasAnyAttempt = Array.from(capMap.values()).some(
      (cap) => cap.attempts > 0
    );

    const firstTaskForTopic = (topicId: string): string | undefined =>
      SEED_TASKS.find((t) => t.topicId === topicId)?.id;

    // Empty capability map -> first 3 canonical topics in linear order
    if (!hasAnyAttempt) {
      return sortedTopics.slice(0, 3).map((topic) => ({
        topicSlug: topic.slug,
        taskId: firstTaskForTopic(topic.id),
        reason: `${shortTopicLabel(topic)} — başlanğıc (0 sual)`,
        kind: 'continue',
        state: 'todo',
      }));
    }

    const unlocked = sortedTopics.filter(
      (topic) => topicState(topic, capMap.get(topic.slug), capMap) !== 'locked'
    );

    const items: PathItem[] = [];
    const usedSlugs = new Set<string>();
    const nowMs = Date.now();

    // 1. 'gap': unlocked topic with lowest score (among attempted, or available)
    const gapCandidate = [...unlocked]
      .filter((t) => (capMap.get(t.slug)?.attempts ?? 0) > 0)
      .sort((a, b) => {
        const scoreA = capMap.get(a.slug)?.score ?? 0;
        const scoreB = capMap.get(b.slug)?.score ?? 0;
        return scoreA - scoreB;
      })[0];

    // 2. 'continue': practiced unlocked topic (preferably distinct from gap)
    const continueCandidate =
      unlocked.find((t) => {
        const state = topicState(t, capMap.get(t.slug), capMap);
        return state === 'practiced' && t.slug !== gapCandidate?.slug;
      }) ??
      unlocked.find(
        (t) =>
          topicState(t, capMap.get(t.slug), capMap) === 'available' &&
          t.slug !== gapCandidate?.slug
      ) ??
      unlocked[0];

    if (continueCandidate) {
      const cap = capMap.get(continueCandidate.slug);
      usedSlugs.add(continueCandidate.slug);
      items.push({
        topicSlug: continueCandidate.slug,
        taskId: firstTaskForTopic(continueCandidate.id),
        reason: `${shortTopicLabel(continueCandidate)} — bal ${cap?.score ?? 0} (${cap?.attempts ?? 0} sual)`,
        kind: 'continue',
        state: (cap?.attempts ?? 0) > 0 ? 'in_progress' : 'todo',
      });
    }

    if (gapCandidate && !usedSlugs.has(gapCandidate.slug)) {
      const cap = capMap.get(gapCandidate.slug);
      usedSlugs.add(gapCandidate.slug);
      items.push({
        topicSlug: gapCandidate.slug,
        taskId: firstTaskForTopic(gapCandidate.id),
        reason: `${shortTopicLabel(gapCandidate)} — bal ${cap?.score ?? 0} (${cap?.attempts ?? 0} sual)`,
        kind: 'gap',
        state: 'todo',
      });
    }

    // 3. 'review': 10+ days untouched topic (or oldest seen unused topic)
    const reviewCandidate =
      unlocked.find((t) => {
        if (usedSlugs.has(t.slug)) return false;
        const lastSeen = capMap.get(t.slug)?.lastSeenAt;
        if (!lastSeen) return false;
        return nowMs - Date.parse(lastSeen) >= TEN_DAYS_MS;
      }) ??
      unlocked.find((t) => !usedSlugs.has(t.slug));

    if (reviewCandidate) {
      const cap = capMap.get(reviewCandidate.slug);
      usedSlugs.add(reviewCandidate.slug);
      items.push({
        topicSlug: reviewCandidate.slug,
        taskId: firstTaskForTopic(reviewCandidate.id),
        reason: `${shortTopicLabel(reviewCandidate)} — bal ${cap?.score ?? 0} (${cap?.attempts ?? 0} sual)`,
        kind: 'review',
        state: 'todo',
      });
    }

    return items.slice(0, 3);
  }

  public createEvaluationForSubmission(
    submission: Submission,
    task?: Task
  ): Evaluation {
    const evaluationId = `eval-${submission.id}`;

    if (submission.answer.kind === 'mcq' && task?.kind === 'mcq') {
      const isCorrect =
        submission.answer.selectedOptionId === task.payload.correctOptionId;
      const evaluation: Evaluation = {
        id: evaluationId,
        submissionId: submission.id,
        status: 'ready',
        score: isCorrect ? 100 : 0,
        maxScore: 100,
        criteria: [
          {
            id: 'crit-mcq',
            label: 'Cavab dəqiqliyi',
            score: isCorrect ? 100 : 0,
            reason: isCorrect
              ? 'Düzgün variantı seçdin.'
              : 'Seçilən variant təhlükəsizlik və ya icra mühiti tələbinə uyğun deyil.',
          },
        ],
        summary: isCorrect
          ? 'Əla! Nəzəri qaydanı düzgün tətbiq etdin.'
          : 'Yanlış cavab. Materialdakı nümunəni yenidən nəzərdən keçir.',
        recommendations: isCorrect
          ? []
          : [
              {
                text: 'Müvafiq mövzunun izahını və kod nümunələrini təkrarla.',
                topicSlug: 'async-await-ve-deadlock-riskleri',
              },
            ],
        evaluator: 'deterministic',
      };
      this.evaluations.set(submission.id, evaluation);
      return evaluation;
    }

    if (submission.answer.kind === 'fill_blank' && task?.kind === 'fill_blank') {
      const expected = task.payload.correctAnswers;
      const given = submission.answer.answers;
      let matched = 0;
      expected.forEach((exp, idx) => {
        if ((given[idx] ?? '').trim() === exp) {
          matched += 1;
        }
      });
      const score = Math.round((matched / Math.max(1, expected.length)) * 100);
      const evaluation: Evaluation = {
        id: evaluationId,
        submissionId: submission.id,
        status: 'ready',
        score,
        maxScore: 100,
        criteria: [
          {
            id: 'crit-blank',
            label: 'Sintaksis və API dəqiqliyi',
            score,
            reason: `${expected.length} boşluqdan ${matched} ədədi düzgün tamamlandı.`,
          },
        ],
        summary:
          score === 100
            ? 'Bütün boşluqlar düzgün doldurulub.'
            : 'Bəzi boşluqlarda standart metod və ya açar söz fərqi var.',
        recommendations:
          score === 100
            ? []
            : [
                {
                  text: 'Standart kitabxana adlandırmalarına diqqət yetir.',
                },
              ],
        evaluator: 'deterministic',
      };
      this.evaluations.set(submission.id, evaluation);
      return evaluation;
    }

    if (
      submission.answer.kind === 'code_review' &&
      task?.kind === 'code_review'
    ) {
      const selectedLines = new Set(submission.answer.selectedLines);
      const expectedLines = task.payload.issues.map((item) => item.line);
      const hits = expectedLines.filter((line) => selectedLines.has(line));
      const score = Math.round(
        (hits.length / Math.max(1, expectedLines.length)) * 100
      );
      const evaluation: Evaluation = {
        id: evaluationId,
        submissionId: submission.id,
        status: 'ready',
        score,
        maxScore: 100,
        criteria: task.payload.issues.map((issue) => {
          const found = selectedLines.has(issue.line);
          return {
            id: issue.id,
            label: `Sətir ${issue.line}`,
            score: found ? 100 : 0,
            reason: found ? `Tapıldı: ${issue.hint}` : `Qaçırıldı: ${issue.hint}`,
          };
        }),
        summary: `${expectedLines.length} kritik/xəbərdarlıq nöqtəsindən ${hits.length} ədədi seçildi.`,
        recommendations:
          hits.length === expectedLines.length
            ? []
            : [
                {
                  text: 'Kodu sətir-sətir null yoxlaması və bloklama baxımından yoxla.',
                  topicSlug: 'null-tehlukesizliyi-ve-mudafieci-kod',
                },
              ],
        evaluator: 'ai',
      };
      this.evaluations.set(submission.id, evaluation);
      return evaluation;
    }

    const answerCode = extractCode(submission.answer);
    const lineCount = answerCode
      .split('\n')
      .filter((l) => l.trim().length > 0).length;
    const rubric = SEED_RUBRICS[0];
    const hasAsyncImprovement =
      answerCode.includes('await ') && !answerCode.includes('.Result');
    const hasNullGuard =
      answerCode.includes('ThrowIfNull') ||
      answerCode.includes('string.IsNullOrWhiteSpace') ||
      answerCode.includes('ArgumentException') ||
      answerCode.includes('using ');

    const baseScore = Math.min(
      96,
      58 +
        (hasAsyncImprovement ? 18 : 0) +
        (hasNullGuard ? 14 : 0) +
        (lineCount > 3 ? 6 : 0)
    );

    const evaluation: Evaluation = {
      id: evaluationId,
      submissionId: submission.id,
      status: 'ready',
      score: baseScore,
      maxScore: 100,
      criteria: rubric.criteria.map((criterion, index) => ({
        id: criterion.id,
        label: criterion.label,
        score: Math.min(
          100,
          Math.max(55, baseScore + (index % 2 === 0 ? 4 : -5))
        ),
        reason:
          index === 0
            ? 'Sərhəd halları və parametr yoxlamaları qiymətləndirildi.'
            : index === 1
              ? 'Kodun oxunaqlılığı və metod strukturu aydın saxlanılıb.'
              : index === 2
                ? 'İcra mühiti və resurs istifadəsi rubrika üzrə yoxlanıldı.'
                : 'Xəta idarəetməsi və təhlükəsizlik meyarları nəzərdən keçirildi.',
      })),
      summary:
        'Kodun rubrik əsasında qiymətləndirildi. Güclü tərəflər və təkmilləşdirmə nöqtələri aşağıda göstərilib.',
      recommendations: [
        {
          text: 'Parametr doğrulamasını metodun başlanğıcında erkən qayıdış ilə et.',
          topicSlug: 'null-tehlukesizliyi-ve-mudafieci-kod',
        },
        {
          text: 'Asinxron I/O əməliyyatlarında CancellationToken ötürülməsini unutma.',
          topicSlug: 'async-await-ve-deadlock-riskleri',
        },
      ],
      evaluator: 'ai',
    };

    this.evaluations.set(submission.id, evaluation);
    return evaluation;
  }

  public findTask(taskId: string): Task | undefined {
    return SEED_TASKS.find((t) => t.id === taskId);
  }
}

function extractCode(answer: SubmissionAnswer): string {
  if (answer.kind === 'fix_code' || answer.kind === 'own_code_review') {
    return answer.code;
  }
  return '';
}

export const mockStore = new MockStore();
