<script setup lang="ts">
import { computed } from 'vue';
import type { HeadlineElementProps } from '../types/HeadlineElementProps';
import { TextStyleBuilder } from '../utils/textStyles';

const props = defineProps<HeadlineElementProps>();

const textClasses = computed(() =>
  TextStyleBuilder.buildHeadlineClasses(props.size, props.weight, props.color)
);
</script>

<template>
  <div :class="textClasses">
    {{ props.copy }}
  </div>
</template>
