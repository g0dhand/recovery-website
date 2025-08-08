<script setup lang="ts">
import { computed } from 'vue';
import { TextStyleBuilder } from '../../../utils/textStyles';
import BodyElement from '../../ui/BodyElement.vue';
import CallToActionElement from '../../ui/CallToActionElement.vue';
import type { BannerElementProps } from '../../../types/BannerElementProps';

const props = defineProps<BannerElementProps>();

/**
 * Resolve theme with intelligent defaults
 */
const resolvedTheme = computed(() => {
  if (props.theme && props.theme !== 'auto') {
    return props.theme;
  }

  // Auto theme: determine based on background color
  if (props.theme === 'auto' || !props.theme) {
    // Dark backgrounds need light text
    if (props.backgroundColor === 'blue' || props.backgroundColor === 'red') {
      return 'dark';
    }
    return 'light';
  }

  return 'light';
});

/**
 * Legacy background color mapping for backward compatibility
 */
const backgroundClasses = computed(() => {
  if (!props.backgroundColor) return '';

  const colorMap = {
    amber: 'bg-amber-500',
    red: 'bg-red-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    gray: 'bg-gray-500',
  };

  return colorMap[props.backgroundColor] || '';
});

/**
 * Container classes with enhanced theming
 */
const containerClasses = computed(() => [
  'mx-auto',
  'max-w-7xl',
  'flex',
  'items-center',
  'justify-center',
  'gap-2',
  'flex-wrap',
  'px-4',
  backgroundClasses.value,
  props.containerClasses || '',
  props.className || '',
]);

/**
 * Text theme variant with intelligent defaults
 */
const textThemeVariant = computed(() => {
  return props.textThemeVariant || 'primary';
});

/**
 * Responsive text size
 */
const responsiveTextSize = computed(() => {
  return TextStyleBuilder.createResponsiveSize({
    xs: props.textSize || 'base',
    sm: props.textSize || 'base',
    md: props.textSize || 'lg',
  });
});
</script>

<template>
  <div v-if="props.isActive !== false" :class="containerClasses">
    <!-- Banner text using enhanced BodyElement -->
    <BodyElement
      v-if="props.text"
      as="span"
      :responsive-size="responsiveTextSize"
      :weight="props.textWeight || 'medium'"
      :theme-color-variant="textThemeVariant"
      :theme="resolvedTheme"
      :copy="props.text"
    />

    <!-- Enhanced CTA link -->
    <CallToActionElement
      v-if="props.link"
      :href="props.link.href"
      :copy="props.link.text"
      :variant="props.link.variant"
      :theme-variant="props.link.themeVariant"
      :theme="props.link.theme || resolvedTheme"
      :text-link="props.link.textLink !== false"
    />
  </div>
</template>
