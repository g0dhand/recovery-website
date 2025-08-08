<script setup lang="ts">
import { computed, ref } from 'vue';
import { useResponsiveDesign } from '../../../composables/useResponsiveDesign';
import CallToActionElement from '../../ui/CallToActionElement.vue';
import type { QuizElementProps } from '../../../types/QuizElementProps';

const props = defineProps<QuizElementProps>();

// Modern responsive design approach
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

const selectedAnswer = ref<boolean | null>(null);

const handleAnswer = (answer: boolean) => {
  selectedAnswer.value = answer;
  if (props.answerHandler) {
    props.answerHandler(props.question.id, answer);
  }
};

// Responsive container classes
const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'quiz-question',
      'bg-white',
      'rounded-lg',
      'shadow-md',
      'p-4',
      'mb-4',
      'transition-all',
      'duration-200',
      'ease-in-out',
    ],
    tablet: [
      'quiz-question',
      'bg-white',
      'rounded-lg',
      'shadow-md',
      'p-5',
      'mb-5',
      'transition-all',
      'duration-200',
      'ease-in-out',
    ],
    desktop: [
      'quiz-question',
      'bg-white',
      'rounded-lg',
      'shadow-md',
      'p-6',
      'mb-6',
      'transition-all',
      'duration-200',
      'ease-in-out',
    ],
  })
);

// Responsive layout classes
const layoutClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'gap-4'],
    tablet: ['flex', 'flex-row', 'items-center', 'gap-4'],
    desktop: ['flex', 'flex-row', 'items-center', 'gap-4'],
  })
);

// Responsive question number classes
const questionNumberClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'flex-shrink-0',
      'w-8',
      'h-8',
      'bg-primary-600',
      'text-white',
      'rounded-full',
      'flex',
      'items-center',
      'justify-center',
      'font-bold',
      'text-sm',
      'mx-auto',
    ],
    tablet: [
      'flex-shrink-0',
      'w-8',
      'h-8',
      'bg-primary-600',
      'text-white',
      'rounded-full',
      'flex',
      'items-center',
      'justify-center',
      'font-bold',
      'text-sm',
    ],
    desktop: [
      'flex-shrink-0',
      'w-8',
      'h-8',
      'bg-primary-600',
      'text-white',
      'rounded-full',
      'flex',
      'items-center',
      'justify-center',
      'font-bold',
      'text-sm',
    ],
  })
);

// Responsive question text classes
const questionTextClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex-1', 'text-center', 'mb-4'],
    tablet: ['flex-1'],
    desktop: ['flex-1'],
  })
);

// Responsive question heading classes
const questionHeadingClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-base', 'font-semibold', 'text-gray-900', 'leading-relaxed'],
    tablet: ['text-lg', 'font-semibold', 'text-gray-900'],
    desktop: ['text-lg', 'font-semibold', 'text-gray-900'],
  })
);

// Responsive button container classes
const buttonContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'gap-3', 'justify-center', 'w-full'],
    tablet: ['flex', 'gap-3', 'flex-shrink-0'],
    desktop: ['flex', 'gap-3', 'flex-shrink-0'],
  })
);
</script>

<template>
  <div :class="containerClasses">
    <!-- Question Layout -->
    <div :class="layoutClasses">
      <!-- Question Number -->
      <div :class="questionNumberClasses">
        {{ question.number }}
      </div>

      <!-- Question Text -->
      <div :class="questionTextClasses">
        <h3 :class="questionHeadingClasses">
          {{ question.question }}
        </h3>
      </div>

      <!-- Answer Buttons -->
      <div :class="buttonContainerClasses">
        <CallToActionElement
          copy="Yes"
          variant="quiz"
          :is-selected="selectedAnswer === true"
          :on-click="() => handleAnswer(true)"
        />
        <CallToActionElement
          copy="No"
          variant="quiz"
          :is-selected="selectedAnswer === false"
          :on-click="() => handleAnswer(false)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-question:hover {
  box-shadow:
    0 10px 25px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>
