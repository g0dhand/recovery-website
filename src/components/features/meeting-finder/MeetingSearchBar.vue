<template>
  <div class="meeting-search-bar">
    <div class="relative">
      <div
        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
      >
        <svg
          class="h-5 w-5 text-teal-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        v-model="localSearchQuery"
        type="text"
        placeholder="Search by meeting name, location, or description..."
        class="block w-full pl-10 pr-12 py-3 border border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm bg-white/80 backdrop-blur-sm placeholder-teal-400"
        @input="handleInput"
        @keyup.enter="handleSearch"
      />
      <div
        v-if="localSearchQuery"
        class="absolute inset-y-0 right-0 pr-3 flex items-center"
      >
        <button
          type="button"
          class="text-teal-400 hover:text-teal-600 focus:outline-none focus:text-teal-600 transition-colors duration-200"
          @click="clearSearch"
        >
          <svg
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Quick Search Suggestions -->
    <div
      v-if="showSuggestions && displaySuggestions.length > 0"
      class="absolute z-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto"
    >
      <div class="py-2">
        <div
          class="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide"
        >
          Quick suggestions
        </div>
        <button
          v-for="suggestion in displaySuggestions"
          :key="suggestion"
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
          @click="selectSuggestion(suggestion)"
        >
          {{ suggestion }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

// Props
interface Props {
  searchQuery?: string;
  placeholder?: string;
  suggestions?: string[];
}

const props = withDefaults(defineProps<Props>(), {
  searchQuery: '',
  placeholder: 'Search meetings...',
  suggestions: () => [
    'Online meetings',
    'Monday meetings',
    'Newcomer friendly',
    'Big Book study',
    'Discussion meetings',
    'Open meetings',
    "Women's meetings",
    "Men's meetings",
    'LGBTQ meetings',
    'Spanish meetings',
    'Step study',
    'Meditation meetings',
    'Young people',
    'Early morning meetings',
    'Evening meetings',
    'Weekend meetings',
    'Wheelchair accessible',
    'Childcare available',
    'BIPOC meetings',
    'Agnostic meetings',
  ],
});

// Emits
const emit = defineEmits<{
  'update:searchQuery': [value: string];
  search: [query: string];
}>();

// Local state
const localSearchQuery = ref(props.searchQuery);
const showSuggestions = ref(false);
const searchContainer = ref<HTMLElement>();

// Computed
const filteredSuggestions = computed(() => {
  if (!localSearchQuery.value) return props.suggestions;
  return props.suggestions.filter((suggestion) =>
    suggestion.toLowerCase().includes(localSearchQuery.value.toLowerCase())
  );
});

const displaySuggestions = computed(() => {
  return filteredSuggestions.value.slice(0, 6);
});

// Methods
const handleInput = () => {
  emit('update:searchQuery', localSearchQuery.value);
  showSuggestions.value = localSearchQuery.value.length > 0;
};

const handleSearch = () => {
  emit('search', localSearchQuery.value);
  showSuggestions.value = false;
};

const clearSearch = () => {
  localSearchQuery.value = '';
  emit('update:searchQuery', '');
  emit('search', '');
  showSuggestions.value = false;
};

const selectSuggestion = (suggestion: string) => {
  localSearchQuery.value = suggestion;
  emit('update:searchQuery', suggestion);
  emit('search', suggestion);
  showSuggestions.value = false;
};

const handleClickOutside = (event: Event) => {
  if (
    searchContainer.value &&
    !searchContainer.value.contains(event.target as Node)
  ) {
    showSuggestions.value = false;
  }
};

// Watch for external changes
watch(
  () => props.searchQuery,
  (newValue) => {
    localSearchQuery.value = newValue;
  }
);

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.meeting-search-bar {
  position: relative;
}

/* Focus styles for better accessibility */
input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Smooth transitions */
button {
  transition: color 0.15s ease-in-out;
}

.absolute.z-10 {
  animation: fadeIn 0.15s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
