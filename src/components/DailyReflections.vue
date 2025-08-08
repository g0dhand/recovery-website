<script setup lang="ts">
import { format } from 'date-fns';
import { ref, onMounted, computed } from 'vue';
import { useResponsiveDesign } from '../composables/useResponsiveDesign';
import { parseDailyReflectionsCsv } from '../utils/parseDailyReflectionsCsv';
import BodyElement from './BodyElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import type { DailyReflection } from '../types/dailyReflections';

const today = new Date();
const month = today.getMonth() + 1;
const day = today.getDate();
const reflection = ref<DailyReflection | null>(null);
const theme = ref<'light' | 'dark'>('light');
const formattedDate = format(today, 'MMMM, d');

const resolvedTheme = computed(() => {
  if (theme.value) {
    return theme.value;
  }
  return 'light';
});

const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['py-4', 'px-4', 'max-w-7xl', 'mx-auto'],
    desktop: ['py-8', 'px-6', 'max-w-7xl', 'mx-auto'],
  })
);

const wrapperClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'rounded-2xl',
      'border',
      'border-slate-200',
      'shadow-2xl',
      'p-6',
      'bg-gradient-to-br',
      'backdrop-blur-sm',
      resolvedTheme.value === 'dark'
        ? 'from-slate-800 via-slate-900 to-slate-950 text-white'
        : 'from-white via-slate-50 to-slate-100 text-slate-900',
    ],
    tablet: ['p-10'],
    desktop: ['p-12'],
  })
);

// Content section styling
const contentSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['space-y-6', 'max-w-none'],
    tablet: ['space-y-8', 'max-w-4xl', 'mx-auto'],
    desktop: ['space-y-10', 'max-w-5xl'],
  })
);

// Reading section with prose styling
const readingSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'prose',
      'prose-sm',
      'max-w-none',
      'leading-relaxed',
      resolvedTheme.value === 'dark' ? 'prose-invert' : '',
    ],
    tablet: ['prose-lg'],
    desktop: ['prose-xl'],
  })
);

onMounted(async () => {
  const allReflections = await parseDailyReflectionsCsv();
  reflection.value =
    allReflections.find((r) => r.month === month && r.day === day) || null;
});
</script>

<template>
  <section :class="containerClasses">
    <div v-if="reflection" :class="wrapperClasses">
      <!-- Header Section -->
      <header class="text-center mb-8">
        <HeadlineElement
          :copy="'Daily Reflections'"
          :as="'h2'"
          :responsive-size="{ xs: '2xl', sm: '3xl', md: '4xl' }"
          :theme-color-variant="'accent'"
          :theme="resolvedTheme"
          class="mb-4 font-bold tracking-tight"
        />

        <BodyElement
          :copy="formattedDate"
          :as="'div'"
          :responsive-size="{ xs: 'sm', sm: 'base', md: 'lg' }"
          :theme-color-variant="'muted'"
          :theme="resolvedTheme"
          class="font-medium opacity-75"
        />
      </header>

      <!-- Main Content -->
      <div :class="contentSectionClasses">
        <!-- Reflection Title -->
        <HeadlineElement
          :copy="reflection.title"
          :as="'h3'"
          :responsive-size="{ xs: 'lg', sm: 'xl', md: '2xl' }"
          :theme-color-variant="'primary'"
          :theme="resolvedTheme"
          class="text-center font-semibold leading-tight mb-8"
        />

        <!-- Reading Section -->
        <article :class="readingSectionClasses">
          <BodyElement
            :copy="reflection.reading"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme-color-variant="'primary'"
            :theme="resolvedTheme"
            class="mb-4 leading-relaxed"
          />

          <!-- Source Attribution -->
          <footer class="border-l-4 border-slate-300 pl-4 my-6">
            <BodyElement
              :copy="'— ' + reflection.source"
              :as="'div'"
              :responsive-size="{ xs: 'sm', sm: 'sm', md: 'base' }"
              :theme-color-variant="'muted'"
              :theme="resolvedTheme"
              class="italic font-medium"
            />
          </footer>
        </article>

        <!-- Reflection/Thought Section -->
        <div
          class="mt-8 p-6 rounded-xl backdrop-blur-sm border border-slate-200/50 bg-slate-50/15 dark:bg-slate-800/10"
        >
          <BodyElement
            :copy="reflection.thought"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme-color-variant="'secondary'"
            :theme="resolvedTheme"
            class="leading-relaxed"
          />
        </div>
      </div>
    </div>

    <!-- No Content State -->
    <div v-else class="text-center py-12">
      <BodyElement
        copy="No reflection found for today."
        :theme-color-variant="'muted'"
        :theme="resolvedTheme"
        class="text-lg"
      />
    </div>
  </section>
</template>
