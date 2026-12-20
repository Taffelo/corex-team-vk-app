export type Role = 'developer' | 'media';

export type QuestionType = 'single' | 'multi' | 'text';

export interface Question {
  id: string;
  category: string;
  type: QuestionType;
  text: string;
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface VkUser {
  id: number;
  first_name: string;
  last_name: string;
  photo_200?: string;
}

export interface AnswerRecord {
  questionId: string;
  question: string;
  category: string;
  answer: string | string[];
}

export interface ApplicationReportInput {
  user: VkUser | null;
  role: Role;
  roleTitle: string;
  durationSeconds: number;
  answers: AnswerRecord[];
  submittedAt: string;
}

export interface StoredApplication {
  role: Role;
  submittedAt: string;
  status: 'pending';
}