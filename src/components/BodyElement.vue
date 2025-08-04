<script setup lang="ts">
import { computed } from 'vue';
import type { BodyElementProps } from '../types/BodyElementProps';
import { TextStyleBuilder } from '../utils/textStyles';
import { ColorBuilder } from '../utils/colorBuilder';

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
  <component :is="elementType" :class="textClasses">
    {{ props.copy }}
  </component>
</template>
