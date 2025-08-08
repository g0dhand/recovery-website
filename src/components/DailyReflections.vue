<script setup lang="ts">
import { format } from 'date-fns';
import { ref, onMounted } from 'vue';
import { parseDailyReflectionsCsv } from '../utils/parseDailyReflectionsCsv';
import BodyElement from './BodyElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import type { DailyReflection } from '../types/dailyReflections';

const today = new Date();
const month = today.getMonth() + 1;
const day = today.getDate();
const reflection = ref<DailyReflection | null>(null);
// Add theme variable for future flexibility (could be a prop)
const theme = 'light';
// Format: 'MMMM, d' (e.g., 'August, 7')
const formattedDate = format(today, 'MMMM, d');

onMounted(async () => {
  console.log('In OnMounted');
  const allReflections = await parseDailyReflectionsCsv();
  reflection.value =
    allReflections.find((r) => r.month === month && r.day === day) || null;
});
</script>

<template>
  <div
    v-if="reflection"
    :class="[
      'daily-reflection-wrapper',
      'mx-auto',
      'rounded-2xl',
      'shadow-lg',
      'border',
      'border-slate-200',
      'bg-gradient-to-br',
      theme === 'dark'
        ? 'from-slate-800 via-slate-900 to-slate-950 text-white'
        : 'from-white via-slate-50 to-slate-100 text-slate-900',
      // Responsive padding and max-width
      'px-4',
      'py-6',
      'sm:px-8',
      'sm:py-10',
      'md:px-12',
      'md:py-16',
      'max-w-2xl',
      'sm:max-w-3xl',
      'md:max-w-4xl',
      'lg:max-w-5xl',
    ]"
  >
    <div class="flex flex-col items-center mb-8">
      <HeadlineElement
        :copy="'Daily Reflections'"
        :as="'h2'"
        :responsive-size="{ xs: '2xl', sm: '3xl', md: '5xl' }"
        :theme-color-variant="theme === 'dark' ? 'accent' : 'accent'"
        :theme="theme"
        class="mb-2 font-extrabold tracking-wide text-center"
      >
      </HeadlineElement>
      <div class="w-16 h-1 bg-accent-500 rounded-full mb-4"></div>
      <BodyElement
        :copy="formattedDate"
        :as="'div'"
        :responsive-size="{ xs: 'base', sm: 'lg', md: '2xl' }"
        :theme="theme"
        class="mb-2 font-semibold text-center"
      >
      </BodyElement>
    </div>
    <HeadlineElement
      :copy="reflection.title"
      :as="'h3'"
      :responsive-size="{ xs: 'xl', sm: '2xl', md: '4xl' }"
      :theme-color-variant="theme === 'dark' ? 'primary' : 'primary'"
      :theme="theme"
      class="mb-6 text-center"
    >
    </HeadlineElement>
    <div class="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
      <div class="flex-1 grow w-full">
        <BodyElement
          :copy="reflection.reading"
          :as="'div'"
          :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
          :theme="theme"
          class="mb-6 prose prose-sm md:prose-base w-full"
        >
        </BodyElement>
        <BodyElement
          :copy="reflection.thought"
          :as="'div'"
          :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
          :theme="theme"
          class="mb-6 w-full"
        >
        </BodyElement>
        <BodyElement
          :copy="'Source: ' + reflection.source"
          :as="'div'"
          :responsive-size="{ xs: 'sm', sm: 'sm', md: 'sm' }"
          :theme="theme"
          class="text-gray-400 mt-4 w-full"
        >
        </BodyElement>
      </div>
    </div>
  </div>
  <div v-else class="text-center text-gray-500 py-8">
    No reflection found for today.
  </div>
</template>
