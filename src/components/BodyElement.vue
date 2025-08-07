<script setup lang="ts">
import { useTextElement } from '../composables/useTextElement';
import type { BodyElementProps } from '../types/BodyElementProps';

const props = defineProps<BodyElementProps>();
const { textClasses, elementType } = useTextElement(props, 'body');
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
