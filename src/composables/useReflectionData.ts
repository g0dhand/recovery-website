import { computed, type Ref } from 'vue';
import type { DailyReflection } from '../types/dailyReflections';

/**
 * Composable for managing daily reflection data
 * Single Responsibility: Data retrieval and filtering logic
 */
export function useReflectionData(
  reflections: Ref<DailyReflection[]>,
  selectedMonth: Ref<number>,
  selectedDay: Ref<number>
) {
  // Find reflection for selected date
  const currentReflection = computed(() => {
    return reflections.value.find((reflection) => {
      return (
        reflection.month === selectedMonth.value &&
        reflection.day === selectedDay.value
      );
    });
  });

  // Check if reflection exists for selected date
  const hasReflection = computed(() => !!currentReflection.value);

  // Get reflection content or default message
  const reflectionContent = computed(() => {
    return (
      currentReflection.value?.reading ||
      'No reflection available for this date.'
    );
  });

  // Get reflection title or default
  const reflectionTitle = computed(() => {
    return currentReflection.value?.title || 'Daily Reflection';
  });

  // Get reflection thought
  const reflectionThought = computed(() => {
    return currentReflection.value?.thought || '';
  });

  // Get reflection source
  const reflectionSource = computed(() => {
    return currentReflection.value?.source || '';
  });

  return {
    currentReflection,
    hasReflection,
    reflectionContent,
    reflectionTitle,
    reflectionThought,
    reflectionSource,
  };
}
