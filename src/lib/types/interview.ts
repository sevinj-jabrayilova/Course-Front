import type { TaskKind } from './domain';

export type InterviewDurationMinutes = 25 | 45 | 60;

export interface InterviewConfig {
  durationMinutes: InterviewDurationMinutes;
}

export type InterviewStatus = 'active' | 'submitted' | 'expired' | 'graded';

export interface InterviewItem {
  taskId: string;
  kind: TaskKind;
  order: number;
  submissionId?: string;
}

export interface InterviewReportCriterion {
  label: string;
  score: number;
  comment: string;
}

export interface InterviewNextStep {
  text: string;
  topicSlug?: string;
}

export interface InterviewTimeBreakdown {
  taskId: string;
  spentMs: number;
}

export interface InterviewReport {
  score: number;
  verdict: string;
  criteria: InterviewReportCriterion[];
  strengths: string[];
  weaknesses: string[];
  nextSteps: InterviewNextStep[];
  timeBreakdown: InterviewTimeBreakdown[];
}

export interface InterviewSession {
  id: string;
  durationMinutes: InterviewDurationMinutes;
  startedAtServer: string;
  endsAtServer: string;
  serverNow: string;
  status: InterviewStatus;
  items: InterviewItem[];
  report?: InterviewReport;
}
