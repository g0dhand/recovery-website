<script setup lang="ts">
import { computed } from 'vue';

type BodyElementProps = {
  size?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  color?: string;
  copy: string;
};

const props = defineProps<BodyElementProps>();

const sizeMap = {
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
};
const weightMap = {
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const sizeClass = computed(() => sizeMap[props.size ?? 'xl']);
const weightClass = computed(() => weightMap[props.weight ?? 'normal']);
const colorClass = computed(() => props.color ?? 'text-gray-600');
</script>

<template>
  <p :class="[sizeClass, weightClass, colorClass, 'mb-8']">
    {{ copy }}
  </p>
</template>