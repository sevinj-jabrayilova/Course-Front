import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OnboardingPreset =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'challenge';

export type OnboardingGoal = 'interview' | 'general';

interface OnboardingState {
  selectedTrackId: string | null;
  answers: Record<string, string>;
  presetOverride: OnboardingPreset | null;
  goal: OnboardingGoal | null;
  completed: boolean;
  setSelectedTrackId: (trackId: string) => void;
  setAnswer: (questionId: string, optionId: string) => void;
  setPresetOverride: (preset: OnboardingPreset) => void;
  setGoal: (goal: OnboardingGoal) => void;
  markCompleted: () => void;
  resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      selectedTrackId: null,
      answers: {},
      presetOverride: null,
      goal: null,
      completed: false,
      setSelectedTrackId: (selectedTrackId) => set({ selectedTrackId }),
      setAnswer: (questionId, optionId) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: optionId },
        })),
      setPresetOverride: (presetOverride) => set({ presetOverride }),
      setGoal: (goal) => set({ goal }),
      markCompleted: () => set({ completed: true }),
      resetOnboarding: () =>
        set({
          selectedTrackId: null,
          answers: {},
          presetOverride: null,
          goal: null,
          completed: false,
        }),
    }),
    {
      name: 'reviewlab-onboarding',
    }
  )
);
