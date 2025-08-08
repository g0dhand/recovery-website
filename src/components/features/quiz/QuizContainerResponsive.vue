<script setup lang="ts">
import { computed } from 'vue';
import { useQuizContainer } from '../../../composables/useQuizContainer';
import { useResponsiveDesign } from '../../../composables/useResponsiveDesign';
import { QuizContainerAccessibilityBuilder } from '../../../utils/quizContainerAccessibility';
import BodyElement from '../../ui/BodyElement.vue';
import CallToActionElement from '../../ui/CallToActionElement.vue';
import HeadlineElement from '../../ui/HeadlineElement.vue';
import ModalElementResponsive from '../../ui/ModalElementResponsive.vue';
import ProgressBar from '../../ui/ProgressBar.vue';
import QuizElementResponsive from './QuizElementResponsive.vue';
import type { ButtonVariant } from '../../../types/CallToActionElementProps';
import type { QuizContainerProps } from '../../../types/QuizContainerProps';

const props = defineProps<QuizContainerProps>();

// Modern responsive design approach
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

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

// Responsive container classes
const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['min-h-screen', 'bg-gray-50'],
    tablet: ['min-h-screen', 'bg-gray-50'],
    desktop: ['min-h-screen', 'bg-gray-50'],
  })
);

// Responsive header classes
const headerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['px-4', 'py-6', 'bg-white', 'border-b', 'border-gray-200'],
    tablet: ['px-6', 'py-8', 'bg-white', 'border-b', 'border-gray-200'],
    desktop: ['px-8', 'py-10', 'bg-white', 'border-b', 'border-gray-200'],
  })
);

// Responsive header content classes
const headerContentClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['max-w-4xl', 'mx-auto', 'text-center'],
    tablet: ['max-w-4xl', 'mx-auto', 'text-center'],
    desktop: ['max-w-4xl', 'mx-auto', 'text-center'],
  })
);

// Responsive questions container classes
const questionsContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['px-4', 'py-6', 'max-w-4xl', 'mx-auto'],
    tablet: ['px-6', 'py-8', 'max-w-4xl', 'mx-auto'],
    desktop: ['px-8', 'py-10', 'max-w-4xl', 'mx-auto'],
  })
);

// Responsive completion message classes
const normalCompletionMessageClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'px-4',
      'py-6',
      'max-w-4xl',
      'mx-auto',
      'bg-green-50',
      'border',
      'border-green-200',
      'rounded-lg',
      'text-center',
    ],
    tablet: [
      'px-6',
      'py-8',
      'max-w-4xl',
      'mx-auto',
      'bg-green-50',
      'border',
      'border-green-200',
      'rounded-lg',
      'text-center',
    ],
    desktop: [
      'px-8',
      'py-10',
      'max-w-4xl',
      'mx-auto',
      'bg-green-50',
      'border',
      'border-green-200',
      'rounded-lg',
      'text-center',
    ],
  })
);

// Responsive progress bar container classes
const progressBarContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'sticky',
      'top-0',
      'z-10',
      'bg-white',
      'shadow-sm',
      'border-b',
      'border-gray-200',
      'px-4',
      'py-3',
    ],
    tablet: [
      'sticky',
      'top-0',
      'z-10',
      'bg-white',
      'shadow-sm',
      'border-b',
      'border-gray-200',
      'px-6',
      'py-4',
    ],
    desktop: [
      'sticky',
      'top-0',
      'z-10',
      'bg-white',
      'shadow-sm',
      'border-b',
      'border-gray-200',
      'px-8',
      'py-4',
    ],
  })
);

// Responsive progress container classes
const progressContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['max-w-4xl', 'mx-auto'],
    tablet: ['max-w-4xl', 'mx-auto'],
    desktop: ['max-w-4xl', 'mx-auto'],
  })
);

// Responsive progress row classes
const progressRowClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'justify-between', 'items-center', 'mb-2'],
    tablet: ['flex', 'justify-between', 'items-center', 'mb-2'],
    desktop: ['flex', 'justify-between', 'items-center', 'mb-2'],
  })
);

// Responsive text classes
const progressBarTextClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-xs', 'font-medium', 'text-gray-700'],
    tablet: ['text-sm', 'font-medium', 'text-gray-700'],
    desktop: ['text-sm', 'font-medium', 'text-gray-700'],
  })
);

// Responsive progress bar styling
const progressBarBackgroundClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full', 'bg-gray-200', 'rounded-full', 'h-2'],
    tablet: ['w-full', 'bg-gray-200', 'rounded-full', 'h-2.5'],
    desktop: ['w-full', 'bg-gray-200', 'rounded-full', 'h-2.5'],
  })
);

const progressBarFillClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'bg-blue-600',
      'h-2',
      'rounded-full',
      'transition-all',
      'duration-300',
      'ease-out',
    ],
    tablet: [
      'bg-blue-600',
      'h-2.5',
      'rounded-full',
      'transition-all',
      'duration-300',
      'ease-out',
    ],
    desktop: [
      'bg-blue-600',
      'h-2.5',
      'rounded-full',
      'transition-all',
      'duration-300',
      'ease-out',
    ],
  })
);

// Responsive modal classes
const modalBackdropClasses = computed(() => ''); // Use default from ModalElementResponsive
const modalContentClasses = computed(() => ''); // Use default from ModalElementResponsive
const modalCloseButtonClasses = computed(() => ''); // Use default from ModalElementResponsive

// Modal body classes with responsive spacing
const modalBodyClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['space-y-4'],
    tablet: ['space-y-5'],
    desktop: ['space-y-6'],
  })
);

// Warning content classes
const warningCompletionMessageClasses = computed(() => ''); // Use default from ModalElementResponsive

const warningTitleClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-lg', 'font-bold', 'text-red-800', 'mb-3'],
    tablet: ['text-xl', 'font-bold', 'text-red-800', 'mb-4'],
    desktop: ['text-2xl', 'font-bold', 'text-red-800', 'mb-4'],
  })
);

const warningStepTitleClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-base', 'font-semibold', 'text-gray-900', 'mb-2'],
    tablet: ['text-lg', 'font-semibold', 'text-gray-900', 'mb-3'],
    desktop: ['text-lg', 'font-semibold', 'text-gray-900', 'mb-3'],
  })
);

const warningStepDescriptionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-sm', 'text-gray-700', 'leading-relaxed'],
    tablet: ['text-base', 'text-gray-700', 'leading-relaxed'],
    desktop: ['text-base', 'text-gray-700', 'leading-relaxed'],
  })
);

const warningStepsContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'mt-4',
      'p-3',
      'bg-blue-50',
      'rounded-lg',
      'border',
      'border-blue-200',
    ],
    tablet: [
      'mt-5',
      'p-4',
      'bg-blue-50',
      'rounded-lg',
      'border',
      'border-blue-200',
    ],
    desktop: [
      'mt-6',
      'p-5',
      'bg-blue-50',
      'rounded-lg',
      'border',
      'border-blue-200',
    ],
  })
);

const normalCompletionTextClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-base', 'text-green-800', 'font-medium'],
    tablet: ['text-lg', 'text-green-800', 'font-medium'],
    desktop: ['text-lg', 'text-green-800', 'font-medium'],
  })
);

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
      :container-classes="progressBarContainerClasses.join(' ')"
      :progress-container-classes="progressContainerClasses.join(' ')"
      :progress-row-classes="progressRowClasses.join(' ')"
      :text-classes="progressBarTextClasses.join(' ')"
      :background-classes="progressBarBackgroundClasses.join(' ')"
      :fill-classes="progressBarFillClasses.join(' ')"
      :accessibility-attributes="progressBarAttributes"
    />

    <!-- Quiz Header -->
    <div v-if="title || description" :class="headerClasses">
      <div :class="headerContentClasses">
        <HeadlineElement
          v-if="title"
          :copy="title"
          as="h2"
          size="2xl"
          weight="bold"
          color="primary"
          color-variant="dark"
        />
        <BodyElement
          v-if="description"
          :copy="description"
          as="p"
          size="lg"
          weight="normal"
          color="secondary"
          color-variant="normal"
          class="mt-3"
        />
      </div>
    </div>

    <!-- Quiz Questions -->
    <div :class="questionsContainerClasses">
      <QuizElementResponsive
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
    <ModalElementResponsive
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
        <p
          v-for="(paragraph, index) in warningMessage.content"
          :key="index"
          class="text-gray-700 leading-relaxed"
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
          <div class="flex gap-3 mt-4 flex-wrap">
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
    </ModalElementResponsive>
  </div>
</template>
