import { authHandlers } from './auth';
import { evaluationHandlers } from './evaluations';
import { interviewHandlers } from './interview';
import { progressHandlers } from './progress';
import { taskHandlers } from './tasks';
import { topicHandlers } from './topics';
import { trackHandlers } from './tracks';

export const handlers = [
  ...trackHandlers,
  ...topicHandlers,
  ...taskHandlers,
  ...evaluationHandlers,
  ...interviewHandlers,
  ...progressHandlers,
  ...authHandlers,
];
