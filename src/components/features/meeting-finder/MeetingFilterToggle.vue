<template>
  <div class="meeting-filter-toggle">
    <div class="flex flex-wrap gap-3">
      <CallToActionElement
        v-for="filter in availableFilters"
        :id="filter.id"
        :key="filter.id"
        :copy="filter.label"
        :icon="filter.icon"
        :is-selected="activeFilters.includes(filter.id)"
        variant="filter"
        :on-click="toggleFilter"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import CallToActionElement from '../../ui/CallToActionElement.vue';

// Props
interface Props {
  activeFilters?: string[];
}

const props = withDefaults(defineProps<Props>(), {
  activeFilters: () => [],
});

// Emits
const emit = defineEmits<{
  'update:activeFilters': [filters: string[]];
  'filter-change': [filters: string[]];
}>();

// Available filters
const availableFilters = [
  {
    id: 'online',
    label: 'Online',
    icon: 'video',
  },
  {
    id: 'inPerson',
    label: 'In Person',
    icon: 'users',
  },
  {
    id: 'newcomer',
    label: 'Newcomer Friendly',
    icon: 'heart',
  },
  {
    id: 'wheelchair',
    label: 'Wheelchair Accessible',
    icon: 'wheelchair',
  },
  {
    id: 'childcare',
    label: 'Childcare',
    icon: 'gift',
  },
];

// Computed
const activeFilters = computed(() => props.activeFilters);

// Methods
const toggleFilter = (filterId?: string) => {
  if (!filterId) return;

  const newFilters = activeFilters.value.includes(filterId)
    ? activeFilters.value.filter((id) => id !== filterId)
    : [...activeFilters.value, filterId];

  emit('update:activeFilters', newFilters);
  emit('filter-change', newFilters);
};
</script>
