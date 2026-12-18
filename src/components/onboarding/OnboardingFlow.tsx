'use client';

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Cpu,
  TerminalSquare,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ErrorState } from '@/components/common/ErrorState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useTracks } from '@/lib/hooks/useTracks';
import {
  type OnboardingGoal,
  type OnboardingPreset,
  useOnboardingStore,
} from '@/lib/stores/onboarding-store';
import { useUiStore } from '@/lib/stores/ui-store';
import type { TrackLanguage } from '@/lib/types';
import { cn } from '@/lib/utils/cn';
import { setOnboardingDoneCookie } from '@/lib/utils/cookies';

interface TopicEstimateItem {
  key: string;
  label: string;
  percent: number;
}

const PRESET_ESTIMATES: Record<
  OnboardingPreset,
  { nullSafety: number; asyncAwait: number; collections: number; oop: number }
> = {
  beginner: { nullSafety: 45, asyncAwait: 25, collections: 35, oop: 30 },
  intermediate: { nullSafety: 78, asyncAwait: 52, collections: 60, oop: 58 },
  advanced: { nullSafety: 92, asyncAwait: 84, collections: 82, oop: 79 },
  challenge: { nullSafety: 95, asyncAwait: 88, collections: 90, oop: 86 },
};

function computeTopicEstimates(
  answers: Record<string, string>,
  presetOverride: OnboardingPreset | null
): TopicEstimateItem[] {
  if (presetOverride) {
    const p = PRESET_ESTIMATES[presetOverride];
    return [
      { key: 'null', label: az.onboarding.topicBars.nullSafety, percent: p.nullSafety },
      { key: 'async', label: az.onboarding.topicBars.asyncAwait, percent: p.asyncAwait },
      { key: 'linq', label: az.onboarding.topicBars.collections, percent: p.collections },
      { key: 'oop', label: az.onboarding.topicBars.oop, percent: p.oop },
    ];
  }

  const q1Correct = answers['onb-q1'] === 'a';
  const q2Correct = answers['onb-q2'] === 'a';
  const q3Correct = answers['onb-q3'] === 'a';
  const scoreCount = [q1Correct, q2Correct, q3Correct].filter(Boolean).length;

  return [
    {
      key: 'null',
      label: az.onboarding.topicBars.nullSafety,
      percent: scoreCount >= 1 ? 85 : 48,
    },
    {
      key: 'async',
      label: az.onboarding.topicBars.asyncAwait,
      percent: q1Correct ? 78 : 41,
    },
    {
      key: 'linq',
      label: az.onboarding.topicBars.collections,
      percent: q2Correct ? 82 : 60,
    },
    {
      key: 'oop',
      label: az.onboarding.topicBars.oop,
      percent: q3Correct ? 80 : 35,
    },
  ];
}

function resolveFirstTaskId(
  presetOverride: OnboardingPreset | null,
  goal: OnboardingGoal | null,
  answers: Record<string, string>
): string {
  if (presetOverride === 'challenge') return 'task-11';
  if (presetOverride === 'advanced') return 'task-8';
  if (presetOverride === 'beginner') return 'task-1';

  const correctCount = az.onboarding.questions.filter((q) => {
    const selected = answers[q.id];
    return q.options.some((opt) => opt.id === selected && opt.correct);
  }).length;

  if (goal === 'interview') {
    return correctCount >= 2 ? 'task-8' : 'task-7';
  }
  return correctCount >= 2 ? 'task-10' : 'task-1';
}

function trackIcon(language: TrackLanguage) {
  if (language === 'ai_ml') return Cpu;
  return Code2;
}

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const { data: tracks, isLoading: tracksLoading, isError: tracksError, refetch } =
    useTracks();

  const selectedTrackId = useOnboardingStore((s) => s.selectedTrackId);
  const setSelectedTrackId = useOnboardingStore((s) => s.setSelectedTrackId);
  const answers = useOnboardingStore((s) => s.answers);
  const setAnswer = useOnboardingStore((s) => s.setAnswer);
  const presetOverride = useOnboardingStore((s) => s.presetOverride);
  const setPresetOverride = useOnboardingStore((s) => s.setPresetOverride);
  const goal = useOnboardingStore((s) => s.goal);
  const setGoal = useOnboardingStore((s) => s.setGoal);
  const markCompleted = useOnboardingStore((s) => s.markCompleted);
  const setActiveTrackId = useUiStore((s) => s.setActiveTrackId);

  const allQuestionsAnswered = az.onboarding.questions.every((q) =>
    Boolean(answers[q.id])
  );

  const estimates = useMemo(
    () => computeTopicEstimates(answers, presetOverride),
    [answers, presetOverride]
  );

  const inlineSummary = useMemo(
    () => estimates.map((item) => `${item.label} ${item.percent}%`).join(' · '),
    [estimates]
  );

  const presetButtons: { id: OnboardingPreset; label: string }[] = [
    { id: 'beginner', label: az.onboarding.presets.beginner },
    { id: 'intermediate', label: az.onboarding.presets.intermediate },
    { id: 'advanced', label: az.onboarding.presets.advanced },
    { id: 'challenge', label: az.onboarding.presets.challenge },
  ];

  function handleFinish() {
    if (!selectedTrackId || !goal) return;
    setActiveTrackId(selectedTrackId);
    markCompleted();
    setOnboardingDoneCookie();
    const firstTaskId = resolveFirstTaskId(presetOverride, goal, answers);
    router.push(ROUTES.task(firstTaskId));
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-app)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-12 max-w-[760px] items-center justify-between px-4 sm:px-6">
          <Link
            href={ROUTES.home}
            className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]"
          >
            <TerminalSquare
              className="h-4 w-4 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{az.brand.name}</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">
              {az.onboarding.stepLabel} {step} / 3
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {[1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={cn(
                    'h-1.5 w-6 rounded-full',
                    idx <= step
                      ? 'bg-[var(--accent)]'
                      : 'bg-[var(--border-subtle)]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[760px] flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <div
          key={step}
          className="step-slide-rtl rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          {/* STEP 1 */}
          {step === 1 ? (
            <div className="space-y-6">
              <div className="space-y-1">
                <h1 className="text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {az.onboarding.step1Title}
                </h1>
                <p className="text-[14px] text-[var(--text-muted)]">
                  {az.onboarding.step1Subtitle}
                </p>
              </div>

              {tracksLoading ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {[1, 2, 3, 4].map((item) => (
                    <Skeleton
                      key={item}
                      className="h-20 rounded-[8px] bg-[var(--bg-elevated)]"
                    />
                  ))}
                </div>
              ) : tracksError ? (
                <ErrorState onRetry={() => void refetch()} />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {tracks?.map((track) => {
                    const Icon = trackIcon(track.language);
                    const isSelected = selectedTrackId === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        disabled={!track.isAvailable}
                        onClick={() => setSelectedTrackId(track.id)}
                        className={cn(
                          'ui-transition flex items-center justify-between rounded-[8px] border p-4 text-left focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
                          track.isAvailable
                            ? isSelected
                              ? 'border-[var(--accent)] bg-[var(--accent-muted)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-app)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                            : 'cursor-not-allowed border-[var(--border-subtle)] bg-[var(--bg-app)] opacity-55'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="text-[14px] font-medium text-[var(--text-primary)]">
                            {track.title}
                          </span>
                        </div>
                        {!track.isAvailable ? (
                          <Badge
                            variant="outline"
                            className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[12px] text-[var(--text-muted)]"
                          >
                            {az.common.comingSoon}
                          </Badge>
                        ) : isSelected ? (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex justify-end border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  disabled={!selectedTrackId}
                  onClick={() => setStep(2)}
                  className="h-9 gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] disabled:opacity-50"
                >
                  <span>{az.common.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}

          {/* STEP 2 */}
          {step === 2 ? (
            <div className="space-y-6">
              <div className="space-y-1">
                <h1 className="text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {az.onboarding.step2Title}
                </h1>
                <p className="text-[14px] text-[var(--text-muted)]">
                  {az.onboarding.step2Subtitle}
                </p>
              </div>

              <div className="space-y-5">
                {az.onboarding.questions.map((question, qIndex) => (
                  <fieldset
                    key={question.id}
                    className="space-y-2.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-app)] p-4"
                  >
                    <legend className="px-1 text-[12px] font-medium text-[var(--text-muted)]">
                      {az.onboarding.questionLabel} {qIndex + 1} / 3
                    </legend>
                    <p className="text-[14px] font-medium text-[var(--text-primary)]">
                      {question.prompt}
                    </p>
                    <div className="space-y-2">
                      {question.options.map((option) => {
                        const checked = answers[question.id] === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setAnswer(question.id, option.id)}
                            className={cn(
                              'ui-transition flex w-full items-center gap-2.5 rounded-[6px] border px-3 py-2 text-left text-[14px] focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
                              checked
                                ? 'border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--text-primary)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                            )}
                          >
                            <span
                              className={cn(
                                'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                                checked
                                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                                  : 'border-[var(--border-strong)]'
                              )}
                            >
                              {checked ? (
                                <Check className="h-2.5 w-2.5" aria-hidden="true" />
                              ) : null}
                            </span>
                            <span>{option.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>

              {allQuestionsAnswered ? (
                <section className="space-y-4 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-app)] p-4">
                  <div className="space-y-1">
                    <h2 className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {az.onboarding.estimateHeading}
                    </h2>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      {inlineSummary}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {estimates.map((item) => (
                      <div key={item.key} className="space-y-1">
                        <div className="flex items-center justify-between text-[14px]">
                          <span className="text-[var(--text-primary)]">
                            {item.label}
                          </span>
                          <span className="font-mono text-[12px] text-[var(--text-muted)]">
                            {item.percent}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                          <div
                            className="ui-transition h-full rounded-full bg-[var(--accent)]"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                    <p className="text-[14px] text-[var(--text-muted)]">
                      {az.onboarding.estimateHint}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {presetButtons.map((btn) => {
                        const active = presetOverride === btn.id;
                        return (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setPresetOverride(btn.id)}
                            className={cn(
                              'ui-transition rounded-[6px] border px-3 py-1.5 text-[14px] font-medium focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
                              active
                                ? 'border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--text-primary)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                            )}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
              ) : null}

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="h-9 gap-1.5 rounded-[8px]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{az.common.back}</span>
                </Button>
                <Button
                  type="button"
                  disabled={!allQuestionsAnswered}
                  onClick={() => setStep(3)}
                  className="h-9 gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] disabled:opacity-50"
                >
                  <span>{az.common.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}

          {/* STEP 3 */}
          {step === 3 ? (
            <div className="space-y-6">
              <div className="space-y-1">
                <h1 className="text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {az.onboarding.step3Title}
                </h1>
                <p className="text-[14px] text-[var(--text-muted)]">
                  {az.onboarding.step3Note}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'interview' as const,
                      title: az.onboarding.goals.interviewTitle,
                      description: az.onboarding.goals.interviewDescription,
                    },
                    {
                      id: 'general' as const,
                      title: az.onboarding.goals.generalTitle,
                      description: az.onboarding.goals.generalDescription,
                    },
                  ] as const
                ).map((item) => {
                  const selected = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGoal(item.id)}
                      className={cn(
                        'ui-transition flex flex-col justify-between gap-2 rounded-[8px] border p-4 text-left focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-muted)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-app)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </span>
                        {selected ? (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[14px] text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="h-9 gap-1.5 rounded-[8px]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{az.common.back}</span>
                </Button>
                <Button
                  type="button"
                  disabled={!goal}
                  onClick={handleFinish}
                  className="h-9 gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] disabled:opacity-50"
                >
                  <span>{az.common.start}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
