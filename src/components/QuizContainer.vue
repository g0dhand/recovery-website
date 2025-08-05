<script setup lang="ts">
import { useQuizContainer } from '../composables/useQuizContainer';
import { QuizContainerAccessibilityBuilder } from '../utils/quizContainerAccessibility';
import { QuizContainerStyleBuilder } from '../utils/quizContainerStyles';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import ModalElement from './ModalElement.vue';
import ProgressBar from './ProgressBar.vue';
import QuizElement from './QuizElement.vue';
import type { ButtonVariant } from '../types/CallToActionElementProps';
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
const {
  warningMessage,
  normalMessage,
  progressLabels,
  title,
  description,
  questions,
} = props;
</script>

<template>
  <div :class="containerClasses">
    <!-- Progress Bar -->
    <ProgressBar
      :progress="progress"
      :label="progressLabels.progress"
      :container-classes="progressBarContainerClasses"
      :progress-container-classes="progressContainerClasses"
      :progress-row-classes="progressRowClasses"
      :text-classes="progressBarTextClasses"
      :background-classes="progressBarBackgroundClasses"
      :fill-classes="progressBarFillClasses"
      :accessibility-attributes="progressBarAttributes"
    />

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
        :answer-handler="handleAnswer"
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
    <ModalElement
      :is-visible="isModalVisible"
      :on-close="closeModal"
      :backdrop-classes="modalBackdropClasses"
      :content-classes="modalContentClasses"
      :close-button-classes="modalCloseButtonClasses"
      :body-classes="warningCompletionMessageClasses"
      :backdrop-attributes="modalBackdropAttributes"
      :content-attributes="modalContentAttributes"
      :close-button-attributes="modalCloseButtonAttributes"
    >
      <h3 :id="modalTitleId" :class="warningTitleClasses">
        {{ warningMessage.title }}
      </h3>
      <div :id="modalDescriptionId" :class="modalBodyClasses">
        <p v-for="(paragraph, index) in warningMessage.content" :key="index">
          {{ paragraph }}
        </p>
        <div :class="warningStepsContainerClasses">
          <h4 :class="warningStepTitleClasses">
            {{ warningMessage.nextSteps.title }}
          </h4>
          <p :class="warningStepDescriptionClasses">
            {{ warningMessage.nextSteps.description }}
          </p>
          <div class="flex gap-4 mt-4">
            <CallToActionElement
              v-for="(cta, idx) in warningMessage.nextSteps.ctas"
              :key="idx"
              :copy="cta.copy"
              :href="cta.href"
              :variant="cta.variant as ButtonVariant"
            />
          </div>
        </div>
      </div>
    </ModalElement>
  </div>
</template>
