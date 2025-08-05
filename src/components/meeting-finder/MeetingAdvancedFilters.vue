<template>
  <div class="advanced-filters">
    <div class="flex items-center justify-between mb-4">
      <button
        type="button"
        class="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900"
        @click="toggleExpanded"
      >
        <span>Advanced Filters</span>
        <svg
          :class="[
            'ml-2 h-4 w-4 transition-transform',
            isExpanded ? 'rotate-180' : '',
          ]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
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

    <div v-if="isExpanded" class="space-y-4">
      <p class="text-sm text-gray-600">Advanced filters coming soon...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MeetingSearchFilters } from '../../types/meeting';

// Props
interface Props {
  isExpanded?: boolean;
  filters?: MeetingSearchFilters;
}

const props = withDefaults(defineProps<Props>(), {
  isExpanded: false,
  filters: () => ({}),
});

// Emits
const emit = defineEmits<{
  'update:isExpanded': [value: boolean];
  'update:filters': [filters: MeetingSearchFilters];
  'apply-filters': [filters: MeetingSearchFilters];
}>();

// Methods
const toggleExpanded = () => {
  emit('update:isExpanded', !props.isExpanded);
};
</script>
