<script setup lang="ts">
import { computed } from 'vue';
import type { HeadlineElementProps } from '../types/HeadlineElementProps';

const props = defineProps<HeadlineElementProps>();

const sizeClass = computed(() => `text-${props.size ?? '5xl'}`);
const weightClass = computed(() => `font-${props.weight ?? 'bold'}`);
const colorClass = computed(() => props.color ?? 'text-gray-900');

// console.log(sizeClass.value, weightClass.value, colorClass.value);
</script>

<template>
  <div
    :class="[
      sizeClass,
      weightClass,
      colorClass,
      'mb-4'
    ]"
  >
    {{ props.copy }}
  </div>
</template>