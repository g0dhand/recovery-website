<script setup lang="ts">
import { useTextElement } from '../../composables/useTextElement';
import type { BodyElementProps } from '../../types/BodyElementProps';

const props = defineProps<BodyElementProps>();
const { textClasses, elementType } = useTextElement(props, 'body');
</script>

<template>
  <div
    v-if="elementType === 'div'"
    :class="textClasses"
    style="white-space: pre-line"
    v-html="props.copy"
  ></div>
  <span
    v-else-if="elementType === 'span'"
    :class="textClasses"
    style="white-space: pre-line"
    v-html="props.copy"
  ></span>
  <p
    v-else-if="elementType === 'p'"
    :class="textClasses"
    style="white-space: pre-line"
    v-html="props.copy"
  ></p>
  <component
    :is="elementType"
    v-else
    :class="textClasses"
    style="white-space: pre-line"
  >
    {{ props.copy }}
  </component>
</template>
