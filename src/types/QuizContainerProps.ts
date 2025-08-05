import type { QuizQuestion } from './QuizElementProps';

export interface QuizAnswer {
  questionId: string;
  answer: boolean;
}

export interface QuizContainerProps {
  title?: string;
  description?: string;
  questions: QuizQuestion[];
  onComplete?: (answers: QuizAnswer[]) => void;
}
