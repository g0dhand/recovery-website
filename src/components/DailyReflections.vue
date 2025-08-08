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

// Responsive design system (like ContentBlockResponsive)
const resolvedTheme = computed(() => {
  return theme.value || 'light';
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

const wrapperClasses = computed(() => [
  'rounded-2xl',
  'border',
  'border-slate-200',
  'shadow-2xl',
  'mx-2',
  resolvedTheme.value === 'dark'
    ? 'from-slate-800 via-slate-900 to-slate-950 text-white bg-gradient-to-br'
    : 'from-white via-slate-50 to-slate-100 text-slate-900 bg-gradient-to-br',
]);

onMounted(async () => {
  const allReflections = await parseDailyReflectionsCsv();
  reflection.value =
    allReflections.find((r) => r.month === month && r.day === day) || null;
});
</script>

<template>
  <section :class="containerClasses">
    <div v-if="reflection" :class="wrapperClasses">
      <div class="flex flex-col items-center my-8">
        <HeadlineElement
          :copy="'Daily Reflections'"
          :as="'h2'"
          :responsive-size="{ xs: '2xl', sm: '3xl', md: '5xl' }"
          :theme-color-variant="resolvedTheme === 'dark' ? 'accent' : 'accent'"
          :theme="resolvedTheme"
          class="mb-4 font-extrabold tracking-wide text-center"
        />

        <BodyElement
          :copy="formattedDate"
          :as="'div'"
          :responsive-size="{ xs: 'base', sm: 'lg', md: '2xl' }"
          :theme="resolvedTheme"
          class="mb-2 font-semibold text-center"
        />
      </div>

      <HeadlineElement
        :copy="reflection.title"
        :as="'h3'"
        :responsive-size="{ xs: 'xl', sm: '2xl', md: '4xl' }"
        :theme-color-variant="resolvedTheme === 'dark' ? 'primary' : 'primary'"
        :theme="resolvedTheme"
        class="mb-6 text-center"
      />

      <div class="flex flex-col md:flex-row gap-8 md:gap-16 items-start mx-8">
        <div class="flex-1 grow w-full">
          <BodyElement
            :copy="reflection.reading"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme="resolvedTheme"
            class="prose prose-sm md:prose-base w-full mb-3"
          />

          <BodyElement
            :copy="'Source: ' + reflection.source"
            :as="'div'"
            :responsive-size="{ xs: 'sm', sm: 'sm', md: 'sm' }"
            :theme="resolvedTheme"
            :theme-color-variant="'muted'"
            class="text-gray-400 mb-6 w-full italic"
          />

          <BodyElement
            :copy="reflection.thought"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme="resolvedTheme"
            class="mb-6 w-full"
          />
        </div>
      </div>
    </div>
    <div v-else class="text-center text-gray-500 py-8">
      No reflection found for today.
    </div>
  </section>
</template>
