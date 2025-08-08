<!--
  Demo showing CSS-based dark mode with automatic theme detection
-->
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { TextStyleBuilder } from '../../utils/textStyles';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';

// System theme detection
const systemTheme = ref<'light' | 'dark'>('light');
const manualTheme = ref<'light' | 'dark' | 'system'>('system');
const htmlClasses = ref<string>('');

const detectSystemTheme = () => {
  if (typeof window !== 'undefined') {
    systemTheme.value = window.matchMedia('(prefers-color-scheme: dark)')
      .matches
      ? 'dark'
      : 'light';
  }
};

const updateHtmlClasses = () => {
  if (typeof document !== 'undefined') {
    htmlClasses.value = document.documentElement.className;
  }
};

const setTheme = (theme: 'light' | 'dark' | 'system') => {
  manualTheme.value = theme;

  if (typeof document !== 'undefined') {
    const html = document.documentElement;

    if (theme === 'system') {
      // Remove manual theme classes and use system preference
      html.classList.remove('light', 'dark');
      // Add system theme class based on media query
      html.classList.add(systemTheme.value);
    } else {
      // Set manual theme
      html.classList.remove('light', 'dark');
      html.classList.add(theme);
    }

    updateHtmlClasses();
  }
};

onMounted(() => {
  detectSystemTheme();
  updateHtmlClasses();

  // Listen for system theme changes
  if (typeof window !== 'undefined') {
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', detectSystemTheme);
  }

  // Set initial theme
  setTheme('system');
});

// Responsive configurations
const heroSize = TextStyleBuilder.createResponsiveSize({
  xs: '2xl',
  md: '4xl',
  lg: '5xl',
});

const bodySize = TextStyleBuilder.createResponsiveSize({
  xs: 'base',
  md: 'lg',
});
</script>

<template>
  <div
    class="p-8 space-y-8 bg-white dark:bg-gray-900 transition-colors duration-200"
  >
    <!-- Theme Controls -->
    <div class="flex gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <button
        v-for="theme in ['light', 'dark', 'system']"
        :key="theme"
        class="px-4 py-2 rounded-md font-medium transition-colors"
        :class="{
          'bg-teal-600 text-white': manualTheme === theme,
          'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600':
            manualTheme !== theme,
        }"
        @click="setTheme(theme as any)"
      >
        {{ theme.charAt(0).toUpperCase() + theme.slice(1) }}
      </button>
    </div>

    <div class="space-y-8">
      <!-- CSS-Based Dark Mode Examples -->
      <section class="space-y-4">
        <HeadlineElement
          copy="CSS-Based Dark Mode Example"
          size="xl"
          weight="bold"
          color="text-gray-900 dark:text-white"
        />
        <BodyElement
          copy="This text uses CSS-based dark mode with Tailwind's 'dark:' classes. The colors automatically change based on the HTML class. This is the traditional approach that works well with system preferences."
          size="lg"
          weight="normal"
          color="text-gray-600 dark:text-gray-300"
        />
      </section>

      <!-- Component Theme Props (Light) -->
      <section class="space-y-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <HeadlineElement
          copy="Component Theme: Light Mode"
          :responsive-size="{ xs: 'lg', md: 'xl' }"
          weight="semibold"
          theme-color-variant="primary"
          theme="light"
        />
        <BodyElement
          copy="This text uses component-level theme props set to 'light'. It will always display light theme colors regardless of the global dark mode setting."
          size="base"
          weight="normal"
          theme-color-variant="secondary"
          theme="light"
        />
      </section>

      <!-- Component Theme Props (Dark) -->
      <section class="space-y-4 p-6 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <HeadlineElement
          copy="Component Theme: Dark Mode"
          :responsive-size="{ xs: 'lg', md: 'xl' }"
          weight="semibold"
          theme-color-variant="primary"
          theme="dark"
        />
        <BodyElement
          copy="This text uses component-level theme props set to 'dark'. It will always display dark theme colors regardless of the global light mode setting."
          size="base"
          weight="normal"
          theme-color-variant="secondary"
          theme="dark"
        />
      </section>

      <!-- Responsive + Auto Theme -->
      <section class="space-y-4">
        <HeadlineElement
          copy="Responsive + Auto Theme Detection"
          :responsive-size="heroSize"
          :responsive-weight="{ xs: 'bold', lg: 'extrabold' }"
          theme-color-variant="accent"
          :theme="systemTheme"
        />
        <BodyElement
          copy="This text combines responsive sizing with automatic theme detection. It adapts both its size (based on screen width) and colors (based on system preference)."
          :responsive-size="bodySize"
          weight="normal"
          theme-color-variant="primary"
          :theme="systemTheme"
        />
      </section>

      <!-- Mixed Approaches -->
      <section
        class="space-y-4 p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg"
      >
        <HeadlineElement
          copy="Mixed Approach: CSS + Component Themes"
          size="lg"
          weight="semibold"
          color="text-purple-600 dark:text-purple-400"
        />
        <BodyElement
          copy="You can mix CSS-based dark mode classes with component theme props as needed. Use CSS classes for global consistency and component props for specific design requirements."
          size="base"
          weight="normal"
          theme-color-variant="muted"
          :theme="systemTheme"
        />
      </section>
    </div>

    <!-- Current State Display -->
    <div class="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
      <HeadlineElement
        copy="Current State"
        size="base"
        weight="semibold"
        color="text-blue-800 dark:text-blue-200"
      />
      <div class="mt-2 text-sm text-blue-700 dark:text-blue-300">
        <p>
          Manual Theme Setting: <strong>{{ manualTheme }}</strong>
        </p>
        <p>
          System Preference: <strong>{{ systemTheme }}</strong>
        </p>
        <p>
          HTML Classes:
          <strong class="font-mono">{{ htmlClasses || 'N/A' }}</strong>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ensure smooth transitions for theme changes */
* {
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}
</style>
