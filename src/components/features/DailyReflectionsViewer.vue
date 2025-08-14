<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
import { useDateSelection } from '../../composables/useDateSelection';
import { useReflectionData } from '../../composables/useReflectionData';
import { createDefaultTheme } from '../../types/UniversalTheme';
import { parseDailyReflectionsCsv } from '../../utils/parseDailyReflectionsCsv';
import { useUniversalThemeAdapter } from '../../utils/universalThemeAdapter';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import type {
  DailyReflectionsProps,
  DailyReflection,
} from '../../types/dailyReflections';

// Props
const props = withDefaults(defineProps<DailyReflectionsProps>(), {
  showDate: true,
  showDatePicker: true,
  showTitle: true,
  showSource: true,
  autoLoadToday: true,
});

// Reflections data from CSV
const reflections = ref<DailyReflection[]>([]);

// Load reflections on mount
onMounted(async () => {
  try {
    reflections.value = await parseDailyReflectionsCsv();
  } catch (error) {
    console.error('Error loading reflections:', error);
  }
});

// Date management
const {
  selectedMonth,
  selectedDay,
  formattedDate,
  formattedDateInput,
  isToday,
  isDatePickerOpen,
  goToToday,
  toggleDatePicker,
} = useDateSelection();

// Reflection data
const {
  hasReflection,
  reflectionContent,
  reflectionTitle,
  reflectionThought,
  reflectionSource,
} = useReflectionData(reflections, selectedMonth, selectedDay);

const isVisible = computed(() => true);

// Merge default theme with user overrides
const resolvedThemeConfig = computed(() => {
  const defaultTheme = createDefaultTheme('dailyReflections');

  // If user provides a theme prop, merge it with defaults
  if (props.theme) {
    return {
      ...defaultTheme,
      ...props.theme,
      componentType: 'dailyReflections' as const,
    };
  }

  return defaultTheme;
});

// Adapt universal theme to existing styling system
const adaptedStylesConfig = computed(() =>
  useUniversalThemeAdapter(resolvedThemeConfig.value, {
    isVisible: isVisible.value,
  })
);

// Centralized styling - now driven by universal theme config
const {
  resolvedTheme,
  headlineThemeVariant,
  subheadlineThemeVariant,
  copyThemeVariant,
  containerClasses,
} = useComponentStyles(adaptedStylesConfig.value);

// Type-safe theme variants for HeadlineElement and BodyElement components
const typedHeadlineThemeVariant = computed(() => {
  return headlineThemeVariant.value as 'primary' | 'secondary' | 'accent';
});

const typedSubheadlineThemeVariant = computed(() => {
  return subheadlineThemeVariant.value as 'primary' | 'secondary' | 'accent';
});

const typedCopyThemeVariant = computed(() => {
  return copyThemeVariant.value as 'primary' | 'secondary' | 'muted';
});

// Additional reading section classes for prose styling
const readingSectionClasses = computed(() => {
  const baseClasses = ['prose', 'prose-sm', 'max-w-none', 'leading-relaxed'];

  if (resolvedTheme.value === 'dark') {
    baseClasses.push('prose-invert');
  }

  return baseClasses.join(' ');
});

// Wrapper classes for card styling
const wrapperClasses = computed(() => {
  const baseClasses = [
    'rounded-2xl',
    'border',
    'shadow-lg',
    'overflow-hidden',
    'transition-all',
    'duration-300',
  ];

  if (resolvedTheme.value === 'dark') {
    baseClasses.push('border-gray-700', 'bg-gray-800');
  } else {
    baseClasses.push('border-gray-200', 'bg-white');
  }

  return baseClasses;
});

// Content classes for padding and spacing
const contentClasses = computed(() => [
  'p-6',
  'space-y-6',
  'md:p-8',
  'md:space-y-8',
]);
</script>

<template>
  <section :id="props.id" :class="[containerClasses, props.className]">
    <div v-if="hasReflection" :class="wrapperClasses">
      <!-- Header Section -->
      <header
        v-if="props.showTitle || props.showDate || props.showDatePicker"
        class="text-center mt-8 mb-6"
      >
        <HeadlineElement
          v-if="props.showTitle"
          :copy="'Daily Reflections'"
          :as="'h2'"
          :responsive-size="{ xs: '3xl', sm: '4xl', md: '5xl' }"
          :theme-color-variant="typedHeadlineThemeVariant"
          :theme="resolvedTheme"
          class="mb-8 font-bold tracking-tight"
        />

        <!-- Date Section: Badge + Picker -->
        <div
          v-if="props.showDate || props.showDatePicker"
          class="flex flex-col items-center space-y-4"
        >
          <!-- Date Badge -->
          <div class="flex items-center justify-center space-x-3">
            <div
              class="inline-flex items-center px-6 py-3 rounded-2xl border-2 backdrop-blur-sm transition-all duration-300"
              :class="
                resolvedTheme === 'dark'
                  ? 'bg-gradient-to-r from-slate-800/90 to-slate-700/90 border-slate-600/50 text-white shadow-lg shadow-slate-900/20'
                  : 'bg-gradient-to-r from-white/90 to-slate-50/90 border-slate-200/60 text-slate-800 shadow-lg shadow-slate-900/10'
              "
            >
              <!-- Calendar Icon -->
              <svg
                class="w-5 h-5 mr-3 opacity-70"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>

              <!-- Date Text -->
              <span class="font-semibold text-lg tracking-wide">
                {{ formattedDate }}
              </span>

              <!-- Date Picker Toggle (if enabled) -->
              <button
                v-if="props.showDatePicker"
                class="ml-3 p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                @click="toggleDatePicker"
              >
                <svg
                  class="w-4 h-4 opacity-60 hover:opacity-90 transition-all duration-200"
                  :class="{ 'rotate-180': isDatePickerOpen }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            <!-- Today Badge (when today is selected) -->
            <div
              v-if="isToday"
              class="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-300"
              :class="
                resolvedTheme === 'dark'
                  ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-700/50'
                  : 'bg-emerald-100/80 text-emerald-700 border border-emerald-200/60'
              "
            >
              <svg
                class="w-4 h-4 mr-1.5 opacity-75"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Today
            </div>
          </div>

          <!-- Date Picker Controls -->
          <div
            v-if="props.showDatePicker"
            class="transition-all duration-300 ease-in-out"
            :class="
              isDatePickerOpen
                ? 'opacity-100 transform translate-y-0 max-h-32'
                : 'opacity-0 transform -translate-y-2 max-h-0 overflow-hidden'
            "
          >
            <div class="flex flex-col items-center space-y-3">
              <!-- Native Date Input -->
              <input
                v-model="formattedDateInput"
                type="date"
                class="px-4 py-2 border-2 rounded-xl shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400"
                :class="
                  resolvedTheme === 'dark'
                    ? 'bg-slate-800/80 border-slate-600 text-white hover:border-slate-500'
                    : 'bg-white/80 border-slate-300 text-slate-700 hover:border-slate-400'
                "
                aria-label="Select date"
              />

              <!-- Quick Navigation -->
              <div v-if="!isToday" class="flex items-center space-x-2">
                <button
                  class="px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  :class="
                    resolvedTheme === 'dark'
                      ? 'bg-slate-700/60 hover:bg-slate-600/80 border border-slate-600 text-slate-200 hover:text-white'
                      : 'bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200 text-slate-600 hover:text-slate-700'
                  "
                  @click="goToToday"
                >
                  Today's reflection
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <div :class="contentClasses">
        <!-- Reflection Title -->
        <HeadlineElement
          :copy="reflectionTitle"
          :as="'h3'"
          :responsive-size="{ xs: 'lg', sm: 'xl', md: '2xl' }"
          :theme-color-variant="typedSubheadlineThemeVariant"
          :theme="resolvedTheme"
          class="font-semibold leading-tight mb-8"
        />

        <!-- Reading Section -->
        <article :class="readingSectionClasses">
          <BodyElement
            :copy="reflectionContent"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme-color-variant="typedCopyThemeVariant"
            :theme="resolvedTheme"
            class="text-left mb-4 leading-relaxed"
          />

          <!-- Source Attribution -->
          <footer
            v-if="props.showSource && reflectionSource"
            class="text-left border-l-4 border-slate-300 pl-4 my-6"
          >
            <BodyElement
              :copy="'— ' + reflectionSource"
              :as="'div'"
              :responsive-size="{ xs: 'sm', sm: 'sm', md: 'base' }"
              :theme-color-variant="typedCopyThemeVariant"
              :theme="resolvedTheme"
              class="italic font-medium"
            />
          </footer>
        </article>

        <!-- Reflection/Thought Section -->
        <div
          v-if="reflectionThought"
          class="text-left mt-8 p-6 rounded-xl backdrop-blur-sm border border-slate-200/50 bg-slate-50/15 dark:bg-slate-800/10"
        >
          <BodyElement
            :copy="reflectionThought"
            :as="'div'"
            :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
            :theme-color-variant="typedCopyThemeVariant"
            :theme="resolvedTheme"
            class="leading-relaxed"
          />
        </div>
      </div>
    </div>

    <!-- No Content State -->
    <div v-else class="text-center py-12">
      <BodyElement
        copy="No reflection found for this date."
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        class="text-lg"
      />
    </div>
  </section>
</template>
