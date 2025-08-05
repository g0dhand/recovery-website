<script setup lang="ts">
import { ref } from 'vue';
import type { QuizElementProps } from '../types/QuizElementProps';
import CallToActionElement from './CallToActionElement.vue';

const props = defineProps<QuizElementProps>();

const selectedAnswer = ref<boolean | null>(null);

const handleAnswer = (answer: boolean) => {
  selectedAnswer.value = answer;
  if (props.onAnswer) {
    props.onAnswer(props.question.id, answer);
  }
};
</script>

<template>
  <div class="quiz-question bg-white rounded-lg shadow-md p-6 mb-6">
    <!-- Question Layout -->
    <div class="flex items-center gap-4">
      <!-- Question Number -->
      <div
        class="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm"
      >
        {{ question.number }}
      </div>

      <!-- Question Text -->
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-900">
          {{ question.question }}
        </h3>
      </div>

      <!-- Answer Buttons -->
      <div class="flex gap-3 flex-shrink-0">
        <CallToActionElement
          copy="Yes"
          href="#"
          variant="quiz"
          :is-selected="selectedAnswer === true"
          @click.prevent="handleAnswer(true)"
        />
        <CallToActionElement
          copy="No"
          href="#"
          variant="quiz"
          :is-selected="selectedAnswer === false"
          @click.prevent="handleAnswer(false)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-question {
  transition: all 0.2s ease-in-out;
}

.quiz-question:hover {
  box-shadow:
    0 10px 25px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>
