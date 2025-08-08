<script setup lang="ts">
import { format } from 'date-fns';
import { ref, onMounted, computed } from 'vue';
import { useTextElement } from '../composables/useTextElement';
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

// Main wrapper text element (for theming and responsive design)
const wrapperTextProps = computed(() => ({
  as: 'section',
  responsiveSize: { xs: 'base', sm: 'lg', md: 'xl' } as const,
  theme: theme.value,
  themeColorVariant: 'primary' as const,
}));
const { textClasses: baseWrapperClasses, elementType: wrapperElement } =
  useTextElement(wrapperTextProps.value, 'body');
// Add rounded border for visual consistency
const wrapperClasses = computed(() => [
  ...baseWrapperClasses.value,
  'rounded-2xl',
  'border',
  'border-slate-200', // slightly darker but not as dark as original
  'shadow-2xl', // more prominent shadow
  'px-4', // horizontal padding for mobile
  'desktop:px-6', // horizontal padding for desktop
]);

onMounted(async () => {
  const allReflections = await parseDailyReflectionsCsv();
  reflection.value =
    allReflections.find((r) => r.month === month && r.day === day) || null;
});
</script>

<template>
  <div class="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-32 2xl:px-64">
    <component :is="wrapperElement" v-if="reflection" :class="wrapperClasses">
      <div class="flex flex-col items-center my-8">
        <HeadlineElement
          :copy="'Daily Reflections'"
          :as="'h2'"
          :responsive-size="{ xs: '2xl', sm: '3xl', md: '5xl' }"
          :theme-color-variant="theme === 'dark' ? 'accent' : 'accent'"
          :theme="theme"
          class="mb-4 font-extrabold tracking-wide text-center"
        />

        <BodyElement
          :copy="formattedDate"
          :as="'div'"
          :responsive-size="{ xs: 'base', sm: 'lg', md: '2xl' }"
          :theme="theme"
          class="mb-2 font-semibold text-center"
        />
      </div>

      <HeadlineElement
        :copy="reflection.title"
        :as="'h3'"
        :responsive-size="{ xs: 'xl', sm: '2xl', md: '4xl' }"
        :theme-color-variant="theme === 'dark' ? 'primary' : 'primary'"
        :theme="theme"
        class="mb-6 text-center"
      />

      <div class="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
        <div class="flex-1 grow w-full">
          <BodyElement
            :copy="reflection.reading"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme="theme"
            class="mb-6 prose prose-sm md:prose-base w-full"
          />

          <BodyElement
            :copy="'Source: ' + reflection.source"
            :as="'div'"
            :responsive-size="{ xs: 'sm', sm: 'sm', md: 'sm' }"
            :theme="theme"
            class="text-gray-400 mt-4 mb-8 w-full italic"
          />

          <BodyElement
            :copy="reflection.thought"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme="theme"
            class="mb-6 w-full"
          />
        </div>
      </div>
    </component>
    <div v-else class="text-center text-gray-500 py-8">
      No reflection found for today.
    </div>
  </div>
</template>
