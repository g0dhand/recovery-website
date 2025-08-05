<!--
  ProgressBar - A reusable progress bar component
  
  Features:
  - Customizable styling through props
  - Built-in accessibility attributes
  - Optional label and percentage display
  - Smooth animations
  - Responsive design
  
  Examples:
  Basic usage: <ProgressBar :progress="75" />
  
  Custom styling:
  <ProgressBar 
    :progress="50" 
    label="Loading..."
    fill-classes="bg-green-500 h-3 rounded-full"
  />
  
  Quiz container usage:
  <ProgressBar
    :progress="progress"
    :label="progressLabels.progress"
    :container-classes="progressBarContainerClasses"
    :accessibility-attributes="progressBarAttributes"
  />
-->
<script setup lang="ts">
import { computed } from 'vue';

export interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  containerClasses?: string;
  progressContainerClasses?: string;
  progressRowClasses?: string;
  textClasses?: string;
  backgroundClasses?: string;
  fillClasses?: string;
  accessibilityAttributes?: Record<string, string>;
}

const props = withDefaults(defineProps<ProgressBarProps>(), {
  label: 'Progress',
  showPercentage: true,
  containerClasses:
    'sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 px-4 py-3',
  progressContainerClasses: 'max-w-4xl mx-auto',
  progressRowClasses: 'flex justify-between items-center mb-2',
  textClasses: 'text-sm font-medium text-gray-700',
  backgroundClasses: 'w-full bg-gray-200 rounded-full h-2.5',
  fillClasses:
    'bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out',
  accessibilityAttributes: () => ({}),
});

const defaultAccessibilityAttributes = computed(() => ({
  role: 'progressbar',
  'aria-label': props.label,
  'aria-valuenow': props.progress.toString(),
  'aria-valuemin': '0',
  'aria-valuemax': '100',
  ...props.accessibilityAttributes,
}));

const progressPercentage = computed(() => {
  return Math.min(100, Math.max(0, props.progress));
});
</script>

<template>
  <div :class="containerClasses">
    <div :class="progressContainerClasses">
      <div v-if="label || showPercentage" :class="progressRowClasses">
        <span v-if="label" :class="textClasses">{{ label }}</span>
        <span v-if="showPercentage" :class="textClasses"
          >{{ progressPercentage }}%</span
        >
      </div>
      <div :class="backgroundClasses" v-bind="defaultAccessibilityAttributes">
        <div
          :class="fillClasses"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>
