<template>
  <div class="sort-dropdown">
    <select
      :value="sortBy"
      class="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
      @change="handleSortChange"
    >
      <option value="day">Sort by Day</option>
      <option value="time">Sort by Time</option>
      <option value="name">Sort by Name</option>
      <option value="distance">Sort by Distance</option>
    </select>
  </div>
</template>

<script setup lang="ts">
// Props
interface Props {
  sortBy?: 'day' | 'time' | 'name' | 'distance';
}

withDefaults(defineProps<Props>(), {
  sortBy: 'day',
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
