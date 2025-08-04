<script setup lang="ts">
import { computed } from 'vue';
import type { CallToActionElementProps } from '../types/CallToActionElementProps';

const props = defineProps<CallToActionElementProps>();

const variantClasses = computed(() => {
  const variant = props.variant ?? 'primary';

  switch (variant) {
    case 'primary':
      return 'bg-blue-600 text-white hover:bg-blue-700 shadow';
    case 'secondary':
      return 'bg-gray-600 text-white hover:bg-gray-700 shadow';
    case 'ghost':
      return 'bg-transparent border border-gray-400 text-gray-700 hover:bg-gray-100';
    case 'outline':
      return 'bg-transparent border border-blue-600 text-blue-600 hover:bg-blue-50';
    default:
      return 'bg-blue-600 text-white hover:bg-blue-700 shadow';
  }
});

const colorClass = computed(() => {
  // If a custom color is provided, it overrides the variant's text color
  if (props.color) {
    return props.color;
  }
  return '';
});
</script>

<template>
  <a
    :href="props.href ?? '#'"
    :class="[
      'px-8 py-3 rounded-lg transition-colors',
      variantClasses,
      colorClass,
    ]"
  >
    {{ props.copy }}
  </a>
</template>
