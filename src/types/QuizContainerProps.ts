import type { QuizQuestion } from './QuizElementProps';

export interface QuizAnswer {
  questionId: string;
  answer: boolean;
}

export interface WarningMessage {
  title: string;
  content: string[];
  nextSteps: {
    title: string;
    description: string;
    ctas: Array<{
      copy: string;
      href: string;
      variant: string;
    }>;
  };
}

export interface NormalMessage {
  text: string;
}

export interface ProgressLabels {
  progress: string;
}

export interface QuizContainerProps {
  title?: string;
  description?: string;
  questions: QuizQuestion[];
  warningMessage: WarningMessage;
  normalMessage: NormalMessage;
  progressLabels: ProgressLabels;
  onComplete?: (answers: QuizAnswer[]) => void;
}
