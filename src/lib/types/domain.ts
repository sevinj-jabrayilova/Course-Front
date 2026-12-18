export type TrackLanguage = 'csharp' | 'java' | 'python' | 'ai_ml';

export interface Track {
  id: string;
  slug: string;
  title: string;
  language: TrackLanguage;
  isAvailable: boolean;
}

export type LevelEstimate = 1 | 2 | 3 | 4 | 5;

export type TopicState = 'locked' | 'available' | 'practiced' | 'mastered';

export interface Topic {
  id: string;
  slug: string;
  trackId: string;
  title: string;
  parentId?: string;
  order: number;
  prereqSlugs: string[];
  summary: string;
  estimatedMinutes: number;
  materialId: string;
  levelEstimate: LevelEstimate;
}

export interface Capability {
  topicSlug: string;
  score: number;
  confidence: number;
  attempts: number;
  lastSeenAt?: string;
}

export type PathItemKind = 'continue' | 'gap' | 'review';
export type PathItemState = 'todo' | 'in_progress' | 'done';

export interface PathItem {
  topicSlug: string;
  taskId?: string;
  reason: string;
  kind: PathItemKind;
  state: PathItemState;
}

export interface MaterialSection {
  id: string;
  heading: string;
  bodyMarkdown: string;
}

export interface MaterialCodeSample {
  language: string;
  code: string;
  caption: string;
}

export interface Material {
  id: string;
  topicId: string;
  sections: MaterialSection[];
  codeSamples: MaterialCodeSample[];
  bestPractices: string[];
  interviewNotes: string[];
  nextTasks: string[];
}

export type TaskKind =
  | 'mcq'
  | 'fill_blank'
  | 'code_review'
  | 'fix_code'
  | 'own_code_review';

export type TaskDifficulty = 1 | 2 | 3 | 4 | 5;

export interface McqOption {
  id: string;
  text: string;
}

export interface McqPayload {
  options: McqOption[];
  correctOptionId: string;
}

export interface FillBlankPayload {
  template: string;
  blanks: number;
  correctAnswers: string[];
}

export type IssueSeverity = 'info' | 'warning' | 'critical';

export interface CodeReviewIssue {
  id: string;
  line: number;
  severity: IssueSeverity;
  hint: string;
}

export interface CodeReviewPayload {
  code: string;
  issues: CodeReviewIssue[];
}

export interface FixCodePayload {
  brokenCode: string;
  testsDescription: string;
  expectedBehavior: string;
}

export interface OwnCodeReviewPayload {
  language: string;
  maxLines: number;
  rubricId: string;
}

export type TaskPayload =
  | McqPayload
  | FillBlankPayload
  | CodeReviewPayload
  | FixCodePayload
  | OwnCodeReviewPayload;

export interface TaskBase {
  id: string;
  kind: TaskKind;
  topicId: string | null;
  difficulty: TaskDifficulty;
  title: string;
  promptMarkdown: string;
  language: string;
  estimatedMinutes: number;
}

export type Task =
  | (TaskBase & { kind: 'mcq'; payload: McqPayload })
  | (TaskBase & { kind: 'fill_blank'; payload: FillBlankPayload })
  | (TaskBase & { kind: 'code_review'; payload: CodeReviewPayload })
  | (TaskBase & { kind: 'fix_code'; payload: FixCodePayload })
  | (TaskBase & { kind: 'own_code_review'; payload: OwnCodeReviewPayload });

export interface FocusSegment {
  hiddenAt: string;
  visibleAt: string;
}

export interface SubmissionFocus {
  enabled: boolean;
  hiddenSeconds: number;
  segments: FocusSegment[];
}

export type SubmissionAnswer =
  | { kind: 'mcq'; selectedOptionId: string }
  | { kind: 'fill_blank'; answers: string[] }
  | {
      kind: 'code_review';
      selectedLines: number[];
      notes: string;
    }
  | { kind: 'fix_code'; code: string }
  | { kind: 'own_code_review'; code: string; rubricId: string };

export interface Submission {
  id: string;
  taskId: string;
  kind: TaskKind;
  answer: SubmissionAnswer;
  submittedAt: string;
  durationMs: number;
  focus?: SubmissionFocus;
}

export type EvaluationStatus = 'pending' | 'ready' | 'needs_review' | 'failed';
export type EvaluatorKind = 'deterministic' | 'ai';

export interface EvaluationCriterion {
  id: string;
  label: string;
  score: number;
  reason: string;
}

export interface EvaluationRecommendation {
  text: string;
  topicSlug?: string;
}

export interface Evaluation {
  id: string;
  submissionId: string;
  status: EvaluationStatus;
  score: number;
  maxScore: number;
  criteria: EvaluationCriterion[];
  summary: string;
  recommendations: EvaluationRecommendation[];
  evaluator: EvaluatorKind;
}

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number;
  description: string;
}

export interface Rubric {
  id: string;
  title: string;
  criteria: RubricCriterion[];
}

export interface TaskFilter {
  topicId?: string;
  kind?: TaskKind;
  difficulty?: TaskDifficulty;
  language?: string;
}
