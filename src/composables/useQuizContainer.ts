import { computed, ref } from 'vue';
import type {
  QuizAnswer,
  QuizContainerProps,
} from '../types/QuizContainerProps';

export function useQuizContainer(props: QuizContainerProps) {
  const answers = ref<QuizAnswer[]>([]);
  const isModalVisible = ref(false);

  const closeModal = () => {
    isModalVisible.value = false;
  };

  const handleAnswer = (questionId: string, answer: boolean) => {
    // Update or add the answer
    const existingIndex = answers.value.findIndex(
      (a) => a.questionId === questionId
    );

    if (existingIndex >= 0) {
      answers.value[existingIndex].answer = answer;
    } else {
      answers.value.push({ questionId, answer });
    }

    // Check if all questions are answered
    if (answers.value.length === props.questions.length) {
      if (props.onComplete) {
        props.onComplete(answers.value);
      }
      // Check for warning modal
      checkForWarning();
    }
  };

  const progress = computed(() => {
    return Math.round((answers.value.length / props.questions.length) * 100);
  });

  const isComplete = computed(() => {
    return answers.value.length === props.questions.length;
  });

  const yesCount = computed(() => {
    return answers.value.filter((answer) => answer.answer === true).length;
  });

  const showWarningMessage = computed(() => {
    return isComplete.value && yesCount.value >= 4;
  });

  const showNormalMessage = computed(() => {
    return isComplete.value && yesCount.value < 4;
  });

  // Show modal when warning message should appear
  const checkForWarning = () => {
    if (showWarningMessage.value) {
      isModalVisible.value = true;
    }
  };

  return {
    answers,
    isModalVisible,
    closeModal,
    handleAnswer,
    progress,
    isComplete,
    yesCount,
    showWarningMessage,
    showNormalMessage,
    checkForWarning,
  };
}
