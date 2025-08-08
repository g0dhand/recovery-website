<!--
  Example component demonstrating the enhanced HeadlineElement and BodyElement
  with responsive and theme support
-->
<script setup lang="ts">
import { ref } from 'vue';
import { TextStyleBuilder } from '../../utils/textStyles';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';

// Theme toggle for demonstration
const currentTheme = ref<'light' | 'dark'>('light');

const toggleTheme = () => {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light';
};

// Create responsive configurations
const heroResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: '2xl',
  md: '4xl',
  lg: '5xl',
  xl: '6xl',
});

const heroResponsiveWeight = TextStyleBuilder.createResponsiveWeight({
  xs: 'bold',
  lg: 'extrabold',
});

const bodyResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: 'base',
  md: 'lg',
  lg: 'xl',
});
</script>

<template>
  <div
    class="p-8 space-y-8"
    :class="currentTheme === 'dark' ? 'bg-gray-900' : 'bg-white'"
  >
    <!-- Theme Toggle -->
    <button
      class="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
      @click="toggleTheme"
    >
      Switch to {{ currentTheme === 'light' ? 'Dark' : 'Light' }} Theme
    </button>

    <div class="space-y-8">
      <!-- Explanation Section -->
      <section
        class="p-6 border rounded-lg"
        :class="currentTheme === 'dark' ? 'border-gray-700' : 'border-gray-200'"
      >
        <HeadlineElement
          copy="Theme System Explanation"
          size="xl"
          weight="semibold"
          theme-color-variant="primary"
          :theme="currentTheme"
        />
        <BodyElement
          copy="This demo shows component-level theme switching. Each component receives its own theme prop, allowing fine-grained control over colors. Notice how text colors change appropriately based on the theme prop, regardless of the background."
          size="base"
          weight="normal"
          theme-color-variant="secondary"
          :theme="currentTheme"
        />
      </section>
      <!-- Basic Usage (Backward Compatible) -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Basic Headline (Backward Compatible)"
          size="2xl"
          weight="bold"
          color="text-blue-600"
        />
        <BodyElement
          copy="This is basic body text using the traditional approach. It maintains full backward compatibility."
          size="lg"
          weight="normal"
        />
      </section>

      <!-- Responsive Usage -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Responsive Hero Headline"
          :responsive-size="heroResponsiveSize"
          :responsive-weight="heroResponsiveWeight"
          theme-color-variant="primary"
          :theme="currentTheme"
        />
        <BodyElement
          copy="This body text is fully responsive and adapts its size across different breakpoints. On mobile it's smaller, on tablet it's medium, and on desktop it's large."
          :responsive-size="bodyResponsiveSize"
          weight="normal"
          theme-color-variant="secondary"
          :theme="currentTheme"
        />
      </section>

      <!-- Theme-Aware Colors -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Theme-Aware Accent Headline"
          size="xl"
          weight="semibold"
          theme-color-variant="accent"
          :theme="currentTheme"
        />
        <BodyElement
          copy="This text automatically adapts its color based on the current theme. In light mode it uses dark colors, in dark mode it uses light colors."
          size="base"
          weight="normal"
          theme-color-variant="muted"
          :theme="currentTheme"
        />
      </section>

      <!-- Mixed Responsive and Theme -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Article Title: Responsive + Theme-Aware"
          :responsive-size="{ xs: 'lg', md: 'xl', lg: '2xl' }"
          :responsive-weight="{ xs: 'semibold', lg: 'bold' }"
          theme-color-variant="secondary"
          :theme="currentTheme"
        />
        <BodyElement
          copy="This combines both responsive sizing and theme-aware colors. The text scales appropriately across devices while maintaining proper contrast in both light and dark themes."
          :responsive-size="{ xs: 'sm', md: 'base', lg: 'lg' }"
          weight="normal"
          theme-color-variant="primary"
          :theme="currentTheme"
        />
      </section>

      <!-- Custom Styling Override -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Custom Color Override"
          size="lg"
          weight="bold"
          color="text-purple-600 dark:text-purple-400"
        />
        <BodyElement
          copy="You can still provide custom colors that override the theme system when needed for specific design requirements."
          size="base"
          weight="normal"
          color="text-purple-700 dark:text-purple-300"
        />
      </section>
    </div>

    <!-- Usage Information -->
    <div
      class="mt-12 p-6 rounded-lg"
      :class="currentTheme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'"
    >
      <HeadlineElement
        copy="Usage Information"
        size="lg"
        weight="semibold"
        theme-color-variant="primary"
        :theme="currentTheme"
      />
      <BodyElement
        copy="• Use responsiveSize and responsiveWeight for adaptive text scaling
• Use themeColorVariant with theme for automatic light/dark support
• Traditional size, weight, and color props still work for backward compatibility
• Mix and match approaches as needed for your specific use case"
        size="sm"
        weight="normal"
        theme-color-variant="secondary"
        :theme="currentTheme"
      />
    </div>
  </div>
</template>
