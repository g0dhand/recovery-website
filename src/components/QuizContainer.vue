<script setup lang="ts">
import { computed, ref } from 'vue';
import type {
  QuizAnswer,
  QuizContainerProps,
} from '../types/QuizContainerProps';
import CallToActionElement from './CallToActionElement.vue';
import QuizElement from './QuizElement.vue';

const props = defineProps<QuizContainerProps>();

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
</script>

<template>
  <div class="quiz-container max-w-5xl mx-auto">
    <!-- Sticky Progress Bar -->
    <div
      class="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 py-4 mb-8"
    >
      <div class="max-w-5xl mx-auto px-4">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm font-medium text-gray-700">Progress</span>
          <span class="text-sm font-medium text-gray-700">{{ progress }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3">
          <div
            class="bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
            :style="{ width: `${progress}%` }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Quiz Header -->
    <div v-if="title || description" class="mb-8 text-center px-4">
      <h2 v-if="title" class="text-2xl font-bold text-gray-900 mb-2">
        {{ title }}
      </h2>
      <p v-if="description" class="text-gray-600">
        {{ description }}
      </p>
    </div>

    <!-- Quiz Questions -->
    <div class="space-y-6 px-4">
      <QuizElement
        v-for="question in questions"
        :key="question.id"
        :question="question"
        :on-answer="handleAnswer"
      />
    </div>

    <!-- Normal Completion Message (<4 Yes answers) -->
    <div
      v-if="showNormalMessage"
      class="mt-8 mx-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center"
    >
      <p class="text-green-800 font-medium"></p>
    </div>

    <!-- Warning Modal (4+ Yes answers) -->
    <Transition name="modal">
      <div
        v-if="isModalVisible"
        class="fixed inset-0 z-50 bg-gray-900/50 flex items-center justify-center p-4"
        @click="closeModal"
      >
        <!-- Modal Content -->
        <div
          class="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          @click.stop
        >
          <!-- Close Button -->
          <button
            class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-full p-2"
            @click="closeModal"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>

          <!-- Modal Body -->
          <div
            class="p-6 pr-16 bg-gradient-to-r from-red-50 to-yellow-50 border-l-4 border-red-400 rounded-lg"
          >
            <h3 class="text-xl font-bold text-red-800 mb-4">
              Did you answer YES four or more times?
            </h3>
            <div class="text-gray-800 space-y-4 text-left">
              <p>
                If so, you are probably in trouble with alcohol. Why do we say
                this? Because thousands of people in A.A. have said so for many
                years. They found out the truth about themselves, the hard way.
              </p>
              <p>
                But again, only you can decide whether you think A.A. is for
                you. Try to keep an open mind on the subject. If the answer is
                YES, we will be glad to show you how we stopped drinking
                ourselves. Just call.
              </p>
              <p>
                A.A. does not promise to solve your life's problems. But we can
                show you how we are learning to live without drinking "one day
                at a time." We stay away from that "first drink." If there is no
                first one, there cannot be a tenth one. And when we got rid of
                alcohol, we found that life became much more manageable.
              </p>
              <div class="mt-6">
                <h4 class="font-semibold text-gray-900 mb-3">
                  Take the next step
                </h4>
                <p class="mb-4">
                  You can call a local A.A. office to ask more questions or talk
                  to an A.A. member. You can attend meetings in person or
                  online.
                </p>
                <CallToActionElement
                  copy="Find Meetings"
                  href="/meetings"
                  variant="primary"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* Remove default padding since we now handle it in the template */
.quiz-container {
  padding: 0;
}

/* Modal transition styles */
.modal-enter-active,
.modal-leave-active {
  transition: all 1.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.8) translateY(-30px);
  opacity: 0;
}

.modal-enter-to .relative,
.modal-leave-from .relative {
  transform: scale(1) translateY(0);
  opacity: 1;
}
</style>
