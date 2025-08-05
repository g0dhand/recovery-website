<script setup lang="ts">
import { computed } from 'vue';
import { ColorBuilder } from '../utils/colorBuilder';
import { TextStyleBuilder } from '../utils/textStyles';
import type { BodyElementProps } from '../types/BodyElementProps';

const props = defineProps<BodyElementProps>();

const resolvedColor = computed(() =>
  ColorBuilder.getBodyColor(props.color, props.colorVariant)
);

const textClasses = computed(() =>
  TextStyleBuilder.buildBodyClasses(
    props.size,
    props.weight,
    resolvedColor.value
  )
);

const elementType = computed(
  () => props.as ?? TextStyleBuilder.getDefaultBodyElement()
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
