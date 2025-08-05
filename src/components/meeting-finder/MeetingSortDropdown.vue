<template>
  <div class="sort-dropdown flex items-center space-x-3">
    <!-- Location Status Messages (Left Side) - Hidden on md and below -->
    <div class="flex-shrink-0 hidden lg:block">
      <!-- Warning hint for distance sorting without location -->
      <div
        v-if="sortBy === 'distance' && !hasLocationAccess"
        class="px-3 py-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md"
      >
        <p class="flex items-center whitespace-nowrap">
          <svg
            class="w-3 h-3 mr-1 text-amber-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.734 0L4.08 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          Enable location access
        </p>
      </div>

      <!-- Success hint when distance sorting is active -->
      <div
        v-if="sortBy === 'distance' && hasLocationAccess"
        class="px-3 py-1.5 text-xs text-green-700 bg-green-50 border border-green-200 rounded-md"
      >
        <p class="flex items-center whitespace-nowrap">
          <svg
            class="w-3 h-3 mr-1 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Sorted by distance
        </p>
      </div>
    </div>

    <!-- Sort Dropdown (Right Side) -->
    <div class="flex-grow">
      <select
        :value="sortBy"
        class="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        @change="handleSortChange"
      >
        <option value="day">Sort by Day</option>
        <option value="time">Sort by Time</option>
        <option value="name">Sort by Name</option>
        <option
          value="distance"
          :disabled="!hasLocationAccess"
          :class="{
            'text-gray-400': !hasLocationAccess,
            'text-blue-600 font-medium': hasLocationAccess,
          }"
        >
          Sort by Distance
          {{ hasLocationAccess ? '📍' : '🔒' }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
// Props
interface Props {
  sortBy?: 'day' | 'time' | 'name' | 'distance';
  hasLocationAccess?: boolean;
}

withDefaults(defineProps<Props>(), {
  sortBy: 'day',
  hasLocationAccess: false,
});

// Emits
const emit = defineEmits<{
  'update:sortBy': [value: 'day' | 'time' | 'name' | 'distance'];
  'sort-change': [value: 'day' | 'time' | 'name' | 'distance'];
}>();

// Methods
const handleSortChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  const value = target.value as 'day' | 'time' | 'name' | 'distance';
  emit('update:sortBy', value);
  emit('sort-change', value);
};
</script>
