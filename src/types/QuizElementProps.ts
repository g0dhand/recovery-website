export interface QuizQuestion {
  id: string;
  number: number;
  question: string;
}

export interface QuizElementProps {
  question: QuizQuestion;
  answerHandler?: (questionId: string, answer: boolean) => void;
}
