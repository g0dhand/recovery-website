<script setup lang="ts">
import { computed } from 'vue';
import { ColorBuilder } from '../utils/colorBuilder';
import { TextStyleBuilder } from '../utils/textStyles';
import type { HeadlineElementProps } from '../types/HeadlineElementProps';

const props = defineProps<HeadlineElementProps>();

const resolvedColor = computed(() =>
  ColorBuilder.getHeadlineColor(props.color, props.colorVariant)
);

const textClasses = computed(() =>
  TextStyleBuilder.buildHeadlineClasses(
    props.size,
    props.weight,
    resolvedColor.value
  )
);

const elementType = computed(
  () => props.as ?? TextStyleBuilder.getDefaultHeadlineElement()
);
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
