<script setup lang="ts">
import { computed } from 'vue';
import { ColorBuilder } from '../utils/colorBuilder';
import { TextStyleBuilder } from '../utils/textStyles';
import type { HeadlineElementProps } from '../types/HeadlineElementProps';

const props = defineProps<HeadlineElementProps>();

/**
 * Resolve the final color to use, prioritizing theme-aware colors
 */
const resolvedColor = computed(() => {
  // If themeColorVariant is provided, use theme-aware colors
  if (props.themeColorVariant && props.theme) {
    return TextStyleBuilder.getHeadlineColor(
      props.themeColorVariant,
      props.theme
    );
  }

  // If themeColorVariant is provided but no theme, default to light
  if (props.themeColorVariant) {
    return TextStyleBuilder.getHeadlineColor(props.themeColorVariant, 'light');
  }

  // Fall back to ColorBuilder for backward compatibility
  if (props.color) {
    return ColorBuilder.getHeadlineColor(props.color, props.colorVariant);
  }

  // No color specified, let the builder use defaults
  return undefined;
});

/**
 * Build text classes, prioritizing responsive over basic properties
 */
const textClasses = computed(() => {
  // Use responsive classes if responsive properties are provided
  if (props.responsiveSize || props.responsiveWeight) {
    return TextStyleBuilder.buildResponsiveHeadlineClasses(
      props.responsiveSize || props.size,
      props.responsiveWeight || props.weight,
      resolvedColor.value,
      props.theme || 'light'
    );
  }

  // Fall back to basic classes for backward compatibility
  return TextStyleBuilder.buildHeadlineClasses(
    props.size,
    props.weight,
    resolvedColor.value
  );
});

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
