<script setup lang="ts">
import { useTextElement } from '../../composables/useTextElement';
import type { HeadlineElementProps } from '../../types/HeadlineElementProps';

const props = defineProps<HeadlineElementProps>();
const { textClasses, elementType } = useTextElement(props, 'headline');
</script>

<template>
  <component
    :is="elementType"
    :class="textClasses"
    style="white-space: pre-line"
  >
    {{ props.copy }}
  </component>
</template>
