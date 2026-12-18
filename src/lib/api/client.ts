import type {
  ActivityEntry,
  Evaluation,
  InterviewDurationMinutes,
  InterviewReport,
  InterviewSession,
  Material,
  PathItem,
  Progress,
  RegisterPayload,
  Session,
  Submission,
  Task,
  TaskFilter,
  Topic,
  Track,
  WeakTopic,
} from '@/lib/types';
import {
  fetchSession,
  postLogin,
  postLogout,
  postRegister,
} from './endpoints/auth';
import {
  fetchInterview,
  postInterviewAnswer,
  postStartInterview,
  postSubmitInterview,
} from './endpoints/interview';
import { fetchPath } from './endpoints/path';
import {
  fetchActivity,
  fetchProgress,
  fetchWeakTopics,
} from './endpoints/progress';
import {
  fetchEvaluation,
  fetchTask,
  fetchTasks,
  postOwnCodeReview,
  postSubmission,
  type OwnCodeReviewInput,
  type SubmitAnswerPayload,
} from './endpoints/tasks';
import {
  fetchMaterial,
  fetchTopic,
  fetchTopics,
  fetchTracks,
} from './endpoints/tracks';

export async function getTracks(): Promise<Track[]> {
  return fetchTracks();
}

export async function getTopics(trackId: string): Promise<Topic[]> {
  return fetchTopics(trackId);
}

export async function getTopic(slug: string): Promise<Topic> {
  return fetchTopic(slug);
}

export async function getMaterial(topicId: string): Promise<Material> {
  return fetchMaterial(topicId);
}

export async function getPath(): Promise<PathItem[]> {
  return fetchPath();
}

export async function getTasks(filter?: TaskFilter): Promise<Task[]> {
  return fetchTasks(filter);
}

export async function getTask(id: string): Promise<Task> {
  return fetchTask(id);
}

export async function submitAnswer(
  taskId: string,
  payload: SubmitAnswerPayload
): Promise<Submission> {
  return postSubmission(taskId, payload);
}

export async function getEvaluation(submissionId: string): Promise<Evaluation> {
  return fetchEvaluation(submissionId);
}

export async function createOwnCodeReview(
  input: OwnCodeReviewInput
): Promise<Submission> {
  return postOwnCodeReview(input);
}

export async function startInterview(
  durationMinutes: InterviewDurationMinutes
): Promise<InterviewSession> {
  return postStartInterview(durationMinutes);
}

export async function getInterview(id: string): Promise<InterviewSession> {
  return fetchInterview(id);
}

export async function submitInterviewAnswer(
  sessionId: string,
  taskId: string,
  payload: SubmitAnswerPayload
): Promise<Submission> {
  return postInterviewAnswer(sessionId, taskId, payload);
}

export async function submitInterview(
  sessionId: string
): Promise<InterviewReport> {
  return postSubmitInterview(sessionId);
}

export async function getProgress(): Promise<Progress> {
  return fetchProgress();
}

export async function getWeakTopics(): Promise<WeakTopic[]> {
  return fetchWeakTopics();
}

export async function getActivity(): Promise<ActivityEntry[]> {
  return fetchActivity();
}

export async function login(email: string, password: string): Promise<Session> {
  return postLogin(email, password);
}

export async function register(payload: RegisterPayload): Promise<Session> {
  return postRegister(payload);
}

export async function logout(): Promise<void> {
  return postLogout();
}

export async function getSession(): Promise<Session | null> {
  return fetchSession();
}
