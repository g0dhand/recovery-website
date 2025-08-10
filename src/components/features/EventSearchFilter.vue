<template>
  <section class="relative mb-12">
    <ContentBlockResponsive
      :headline="searchContent.heading"
      :copy="searchContent.description"
      headline-size="3xl"
      headline-weight="bold"
      headline-as="h2"
      copy-size="lg"
      copy-weight="normal"
    />

    <!-- Search Bar -->
    <div class="max-w-screen-lg mx-auto">
      <div class="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div class="relative mb-6">
          <div
            class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10"
          >
            <Icon name="magnifying-glass" />
          </div>
          <input
            id="event-search"
            type="text"
            :placeholder="searchContent.placeholder"
            class="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500"
            autocomplete="off"
            :value="searchQuery"
            @input="handleSearchInput"
          />
        </div>

        <!-- Quick Filters -->
        <div class="flex flex-wrap gap-3 justify-center">
          <CallToActionElement
            v-for="filter in filterOptions"
            :id="filter.id"
            :key="filter.id"
            :copy="filter.label"
            variant="filter"
            :is-selected="activeFilter === filter.id"
            @click="handleFilterClick(filter.id)"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import ContentBlockResponsive from '../common/ContentBlockResponsive.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import Icon from '../ui/Icon.vue';

interface SearchContent {
  heading: string;
  description: string;
  placeholder: string;
}

interface FilterOption {
  id: string;
  label: string;
}

interface Props {
  searchContent: SearchContent;
  filterLabels: {
    all: string;
    upcoming: string;
    workshops: string;
    speakers: string;
    conventions: string;
    fellowship: string;
  };
}

const props = defineProps<Props>();

// Reactive state
const searchQuery = ref('');
const activeFilter = ref('all');

// Computed filter options
const filterOptions = computed<FilterOption[]>(() => [
  { id: 'all', label: props.filterLabels.all },
  { id: 'upcoming', label: props.filterLabels.upcoming },
  { id: 'workshop', label: props.filterLabels.workshops },
  { id: 'speaker-series', label: props.filterLabels.speakers },
  { id: 'convention', label: props.filterLabels.conventions },
  { id: 'fellowship-event', label: props.filterLabels.fellowship },
]);

// Event handlers
const handleSearchInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  searchQuery.value = target.value;

  // Emit custom event for search
  window.dispatchEvent(
    new CustomEvent('eventSearch', {
      detail: { query: searchQuery.value },
    })
  );
};

const handleFilterClick = (filterId: string) => {
  activeFilter.value = filterId;

  // Emit custom event for filter
  window.dispatchEvent(
    new CustomEvent('eventFilter', {
      detail: { filter: filterId },
    })
  );
};

// Listen for external filter changes (if needed)
const handleExternalFilterChange = (event: CustomEvent) => {
  const { filter } = event.detail;
  if (filter && typeof filter === 'string') {
    activeFilter.value = filter;
  }
};

const handleExternalSearchChange = (event: CustomEvent) => {
  const { query } = event.detail;
  if (typeof query === 'string') {
    searchQuery.value = query;
  }
};

onMounted(() => {
  // Listen for external events if needed
  window.addEventListener(
    'updateEventFilter',
    handleExternalFilterChange as EventListener
  );
  window.addEventListener(
    'updateEventSearch',
    handleExternalSearchChange as EventListener
  );
});

onUnmounted(() => {
  window.removeEventListener(
    'updateEventFilter',
    handleExternalFilterChange as EventListener
  );
  window.removeEventListener(
    'updateEventSearch',
    handleExternalSearchChange as EventListener
  );
});
</script>
