import { z } from 'zod';

export const trackLanguageSchema = z.enum(['csharp', 'java', 'python', 'ai_ml']);

export const trackSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  language: trackLanguageSchema,
  isAvailable: z.boolean(),
});

export const tracksResponseSchema = z.array(trackSchema);

export const levelEstimateSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

export const topicSchema = z.object({
  id: z.string(),
  slug: z.string(),
  trackId: z.string(),
  title: z.string(),
  parentId: z.string().optional(),
  order: z.number().int(),
  prereqSlugs: z.array(z.string()),
  summary: z.string(),
  estimatedMinutes: z.number().int().positive(),
  materialId: z.string(),
  levelEstimate: levelEstimateSchema,
});

export const topicsResponseSchema = z.array(topicSchema);

export const capabilitySchema = z.object({
  topicSlug: z.string(),
  score: z.number().min(0).max(100),
  confidence: z.number().min(0).max(1),
  attempts: z.number().int().nonnegative(),
  lastSeenAt: z.string().optional(),
});

export const pathItemSchema = z.object({
  topicSlug: z.string(),
  taskId: z.string().optional(),
  reason: z.string().min(1),
  kind: z.enum(['continue', 'gap', 'review']),
  state: z.enum(['todo', 'in_progress', 'done']),
});

export const pathResponseSchema = z.array(pathItemSchema);

export const materialSectionSchema = z.object({
  id: z.string(),
  heading: z.string(),
  bodyMarkdown: z.string(),
});

export const materialCodeSampleSchema = z.object({
  language: z.string(),
  code: z.string(),
  caption: z.string(),
});

export const materialSchema = z.object({
  id: z.string(),
  topicId: z.string(),
  sections: z.array(materialSectionSchema),
  codeSamples: z.array(materialCodeSampleSchema),
  bestPractices: z.array(z.string()),
  interviewNotes: z.array(z.string()),
  nextTasks: z.array(z.string()),
});

export const taskKindSchema = z.enum([
  'mcq',
  'fill_blank',
  'code_review',
  'fix_code',
  'own_code_review',
]);

export const taskDifficultySchema = levelEstimateSchema;

const taskBaseSchema = z.object({
  id: z.string(),
  topicId: z.string().nullable(),
  difficulty: taskDifficultySchema,
  title: z.string(),
  promptMarkdown: z.string(),
  language: z.string(),
  estimatedMinutes: z.number().int().positive(),
});

export const mcqTaskSchema = taskBaseSchema.extend({
  kind: z.literal('mcq'),
  payload: z.object({
    options: z.array(
      z.object({
        id: z.string(),
        text: z.string(),
      })
    ),
    correctOptionId: z.string(),
  }),
});

export const fillBlankTaskSchema = taskBaseSchema.extend({
  kind: z.literal('fill_blank'),
  payload: z.object({
    template: z.string(),
    blanks: z.number().int().positive(),
    correctAnswers: z.array(z.string()),
  }),
});

export const codeReviewTaskSchema = taskBaseSchema.extend({
  kind: z.literal('code_review'),
  payload: z.object({
    code: z.string(),
    issues: z.array(
      z.object({
        id: z.string(),
        line: z.number().int().positive(),
        severity: z.enum(['info', 'warning', 'critical']),
        hint: z.string(),
      })
    ),
  }),
});

export const fixCodeTaskSchema = taskBaseSchema.extend({
  kind: z.literal('fix_code'),
  payload: z.object({
    brokenCode: z.string(),
    testsDescription: z.string(),
    expectedBehavior: z.string(),
  }),
});

export const ownCodeReviewTaskSchema = taskBaseSchema.extend({
  kind: z.literal('own_code_review'),
  payload: z.object({
    language: z.string(),
    maxLines: z.number().int().positive(),
    rubricId: z.string(),
  }),
});

export const taskSchema = z.discriminatedUnion('kind', [
  mcqTaskSchema,
  fillBlankTaskSchema,
  codeReviewTaskSchema,
  fixCodeTaskSchema,
  ownCodeReviewTaskSchema,
]);

export const tasksResponseSchema = z.array(taskSchema);

export const submissionFocusSchema = z.object({
  enabled: z.boolean(),
  hiddenSeconds: z.number().nonnegative(),
  segments: z.array(
    z.object({
      hiddenAt: z.string(),
      visibleAt: z.string(),
    })
  ),
});

export const submissionAnswerSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('mcq'),
    selectedOptionId: z.string(),
  }),
  z.object({
    kind: z.literal('fill_blank'),
    answers: z.array(z.string()),
  }),
  z.object({
    kind: z.literal('code_review'),
    selectedLines: z.array(z.number().int()),
    notes: z.string(),
  }),
  z.object({
    kind: z.literal('fix_code'),
    code: z.string(),
  }),
  z.object({
    kind: z.literal('own_code_review'),
    code: z.string(),
    rubricId: z.string(),
  }),
]);

export const submissionSchema = z.object({
  id: z.string(),
  taskId: z.string(),
  kind: taskKindSchema,
  answer: submissionAnswerSchema,
  submittedAt: z.string(),
  durationMs: z.number().nonnegative(),
  focus: submissionFocusSchema.optional(),
});

export const evaluationSchema = z.object({
  id: z.string(),
  submissionId: z.string(),
  status: z.enum(['pending', 'ready', 'needs_review', 'failed']),
  score: z.number().nonnegative(),
  maxScore: z.number().positive(),
  criteria: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      score: z.number().nonnegative(),
      reason: z.string(),
    })
  ),
  summary: z.string(),
  recommendations: z.array(
    z.object({
      text: z.string(),
      topicSlug: z.string().optional(),
    })
  ),
  evaluator: z.enum(['deterministic', 'ai']),
});

export const interviewDurationSchema = z.union([
  z.literal(25),
  z.literal(45),
  z.literal(60),
]);

export const interviewReportSchema = z.object({
  score: z.number().nonnegative(),
  verdict: z.string(),
  criteria: z.array(
    z.object({
      label: z.string(),
      score: z.number().nonnegative(),
      comment: z.string(),
    })
  ),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  nextSteps: z.array(
    z.object({
      text: z.string(),
      topicSlug: z.string().optional(),
    })
  ),
  timeBreakdown: z.array(
    z.object({
      taskId: z.string(),
      spentMs: z.number().nonnegative(),
    })
  ),
});

export const interviewSessionSchema = z.object({
  id: z.string(),
  durationMinutes: interviewDurationSchema,
  startedAtServer: z.string(),
  endsAtServer: z.string(),
  serverNow: z.string(),
  status: z.enum(['active', 'submitted', 'expired', 'graded']),
  items: z.array(
    z.object({
      taskId: z.string(),
      kind: taskKindSchema,
      order: z.number().int(),
      submissionId: z.string().optional(),
    })
  ),
  report: interviewReportSchema.optional(),
});

export const weakTopicSchema = z.object({
  topicId: z.string(),
  topicSlug: z.string(),
  title: z.string(),
  missRate: z.number().min(0).max(100),
});

export const weakTopicsResponseSchema = z.array(weakTopicSchema);

export const activityEntrySchema = z.object({
  date: z.string(),
  count: z.number().int().nonnegative(),
});

export const activityResponseSchema = z.array(activityEntrySchema);

export const progressSchema = z.object({
  trackId: z.string(),
  capabilities: z.array(capabilitySchema),
  weakTopics: weakTopicsResponseSchema,
  totalTasksCompleted: z.number().int().nonnegative(),
  weeklyActivity: activityResponseSchema,
});

export const userProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  preferredTrackId: z.string(),
});

export const sessionSchema = z.object({
  token: z.string(),
  user: userProfileSchema,
  expiresAt: z.string(),
});

export const nullableSessionSchema = sessionSchema.nullable();

export const okResponseSchema = z.object({
  ok: z.boolean(),
});
