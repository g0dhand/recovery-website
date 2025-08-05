<script setup lang="ts">
import { useQuizContainer } from '../composables/useQuizContainer';
import quizContainerCopy from '../content/quizContainerCopy.json';
import { QuizContainerAccessibilityBuilder } from '../utils/quizContainerAccessibility';
import { QuizContainerStyleBuilder } from '../utils/quizContainerStyles';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import QuizElement from './QuizElement.vue';
import type { QuizContainerProps } from '../types/QuizContainerProps';

const props = defineProps<QuizContainerProps>();

const {
  answers: _answers,
  isModalVisible,
  closeModal,
  handleAnswer,
  progress,
  isComplete: _isComplete,
  yesCount: _yesCount,
  showWarningMessage: _showWarningMessage,
  showNormalMessage,
  checkForWarning: _checkForWarning,
} = useQuizContainer(props);

// Style classes
const containerClasses = QuizContainerStyleBuilder.getContainerClasses();
const progressBarContainerClasses =
  QuizContainerStyleBuilder.getProgressBarContainerClasses();
const progressBarBackgroundClasses =
  QuizContainerStyleBuilder.getProgressBarBackgroundClasses();
const progressBarFillClasses =
  QuizContainerStyleBuilder.getProgressBarFillClasses();
const progressBarTextClasses =
  QuizContainerStyleBuilder.getProgressBarTextClasses();
const questionsContainerClasses =
  QuizContainerStyleBuilder.getQuestionsContainerClasses();
const normalCompletionMessageClasses =
  QuizContainerStyleBuilder.getNormalCompletionMessageClasses();
const modalBackdropClasses =
  QuizContainerStyleBuilder.getModalBackdropClasses();
const modalContentClasses = QuizContainerStyleBuilder.getModalContentClasses();
const modalCloseButtonClasses =
  QuizContainerStyleBuilder.getModalCloseButtonClasses();
const modalBodyClasses = QuizContainerStyleBuilder.getModalBodyClasses();
const warningCompletionMessageClasses =
  QuizContainerStyleBuilder.getWarningCompletionMessageClasses();
const headerClasses = QuizContainerStyleBuilder.getHeaderClasses();
const headerTitleClasses = QuizContainerStyleBuilder.getHeaderTitleClasses();
const headerDescriptionClasses =
  QuizContainerStyleBuilder.getHeaderDescriptionClasses();
const progressContainerClasses =
  QuizContainerStyleBuilder.getProgressContainerClasses();
const progressRowClasses = QuizContainerStyleBuilder.getProgressRowClasses();
const warningTitleClasses = QuizContainerStyleBuilder.getWarningTitleClasses();
const warningStepTitleClasses =
  QuizContainerStyleBuilder.getWarningStepTitleClasses();
const warningStepDescriptionClasses =
  QuizContainerStyleBuilder.getWarningStepDescriptionClasses();
const warningStepsContainerClasses =
  QuizContainerStyleBuilder.getWarningStepsContainerClasses();
const normalCompletionTextClasses =
  QuizContainerStyleBuilder.getNormalCompletionTextClasses();

// Accessibility attributes
const modalBackdropAttributes =
  QuizContainerAccessibilityBuilder.getModalBackdropAttributes();
const modalContentAttributes =
  QuizContainerAccessibilityBuilder.getModalContentAttributes();
const modalCloseButtonAttributes =
  QuizContainerAccessibilityBuilder.getModalCloseButtonAttributes();
const progressBarAttributes =
  QuizContainerAccessibilityBuilder.getProgressBarAttributes(progress.value);
const completionMessageAttributes =
  QuizContainerAccessibilityBuilder.getCompletionMessageAttributes();
const modalTitleId = QuizContainerAccessibilityBuilder.getModalTitleId();
const modalDescriptionId =
  QuizContainerAccessibilityBuilder.getModalDescriptionId();

// Content
const { warningMessage, normalMessage, progressLabels } = quizContainerCopy;
</script>

<template>
  <div :class="containerClasses">
    <!-- Sticky Progress Bar -->
    <div :class="progressBarContainerClasses">
      <div :class="progressContainerClasses">
        <div :class="progressRowClasses">
          <span :class="progressBarTextClasses">{{
            progressLabels.progress
          }}</span>
          <span :class="progressBarTextClasses">{{ progress }}%</span>
        </div>
        <div
          :class="progressBarBackgroundClasses"
          v-bind="progressBarAttributes"
        >
          <div
            :class="progressBarFillClasses"
            :style="{ width: `${progress}%` }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Quiz Header -->
    <div v-if="title || description" :class="headerClasses">
      <HeadlineElement
        v-if="title"
        :copy="title"
        as="h2"
        size="2xl"
        weight="bold"
        color="primary"
        color-variant="dark"
        :class="headerTitleClasses"
      />
      <BodyElement
        v-if="description"
        :copy="description"
        as="p"
        size="lg"
        weight="normal"
        color="secondary"
        color-variant="normal"
        :class="headerDescriptionClasses"
      />
    </div>

    <!-- Quiz Questions -->
    <div :class="questionsContainerClasses">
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
      :class="normalCompletionMessageClasses"
      v-bind="completionMessageAttributes"
    >
      <p :class="normalCompletionTextClasses">{{ normalMessage.text }}</p>
    </div>

    <!-- Warning Modal (4+ Yes answers) -->
    <Transition name="modal">
      <div
        v-if="isModalVisible"
        :class="modalBackdropClasses"
        v-bind="modalBackdropAttributes"
        @click="closeModal"
      >
        <!-- Modal Content -->
        <div
          :class="modalContentClasses"
          v-bind="modalContentAttributes"
          @click.stop
        >
          <!-- Close Button -->
          <button
            :class="modalCloseButtonClasses"
            v-bind="modalCloseButtonAttributes"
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
          <div :class="warningCompletionMessageClasses">
            <h3 :id="modalTitleId" :class="warningTitleClasses">
              {{ warningMessage.title }}
            </h3>
            <div :id="modalDescriptionId" :class="modalBodyClasses">
              <p
                v-for="(paragraph, index) in warningMessage.content"
                :key="index"
              >
                {{ paragraph }}
              </p>
              <div :class="warningStepsContainerClasses">
                <h4 :class="warningStepTitleClasses">
                  {{ warningMessage.nextSteps.title }}
                </h4>
                <p :class="warningStepDescriptionClasses">
                  {{ warningMessage.nextSteps.description }}
                </p>
                <CallToActionElement
                  :copy="warningMessage.nextSteps.cta.copy"
                  :href="warningMessage.nextSteps.cta.href"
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
