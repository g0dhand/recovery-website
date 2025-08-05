<template>
  <div :class="mainContainerClasses">
    <!-- Search and Filters Section -->
    <div :class="searchSectionClasses">
      <h2 class="text-2xl font-bold text-teal-800 mb-6">Find Meetings</h2>

      <!-- Search Bar -->
      <MeetingSearchBar
        v-model:search-query="searchQuery"
        class="mb-6"
        @search="handleSearch"
      />

      <!-- Filter Toggles -->
      <MeetingFilterToggle
        v-model:active-filters="activeFilters"
        class="mb-6"
        @filter-change="handleFilterChange"
      />

      <!-- Location Controls and Advanced Filters -->
      <div :class="filtersRowClasses">
        <LocationControl
          class="flex-shrink-0"
          @location-change="handleLocationChange"
          @sort-by-distance="handleSortByDistance"
        />

        <button
          class="px-4 py-2 text-sm font-medium text-teal-700 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors"
          @click="showAdvancedFilters = !showAdvancedFilters"
        >
          {{ showAdvancedFilters ? 'Hide' : 'Show' }} Advanced Filters
        </button>
      </div>

      <!-- Advanced Filters -->
      <MeetingAdvancedFilters
        v-if="showAdvancedFilters"
        v-model:filters="advancedFilters"
        class="mt-6"
        @filter-change="handleAdvancedFilters"
      />

      <!-- Active Filters Summary -->
      <div
        v-if="hasActiveFilters"
        class="flex flex-wrap items-center gap-2 pt-4 border-t border-teal-100"
      >
        <span class="text-sm font-medium text-teal-700">Active filters:</span>
        <button
          v-for="filter in activeFilters"
          :key="filter"
          class="inline-flex items-center gap-1 px-3 py-1 text-sm bg-teal-100 text-teal-800 rounded-full hover:bg-teal-200 transition-colors"
          @click="activeFilters = activeFilters.filter((f) => f !== filter)"
        >
          {{ filter }}
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
        <button
          class="text-sm text-teal-600 hover:text-teal-800 underline"
          @click="clearAllFilters"
        >
          Clear all
        </button>
      </div>
    </div>

    <!-- Results Section -->
    <div :class="resultsContainerClasses">
      <!-- Controls Row -->
      <div :class="controlsRowClasses">
        <!-- Results Count -->
        <p class="text-gray-700">
          <span class="font-medium">{{ filteredMeetings.length }}</span>
          {{ filteredMeetings.length === 1 ? 'meeting' : 'meetings' }} found
        </p>

        <!-- View and Sort Controls -->
        <div class="flex items-center gap-4">
          <MeetingSortDropdown
            v-model:sort-by="sortBy"
            :user-location="userLocation"
            @sort-change="handleSort"
          />
          <MeetingViewToggle
            v-model:view-mode="viewMode"
            @view-change="viewMode = $event"
          />
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center py-12">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"
        ></div>
        <p class="mt-4 text-gray-600">Loading meetings...</p>
      </div>

      <!-- No Results State -->
      <div v-else-if="filteredMeetings.length === 0" class="text-center py-12">
        <div class="text-gray-400 mb-4">
          <svg
            class="w-16 h-16 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-3-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">
          No meetings found
        </h3>
        <p class="text-gray-600 mb-4">
          Try adjusting your search criteria or filters.
        </p>
        <button
          class="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          @click="clearAllFilters"
        >
          Clear all filters
        </button>
      </div>

      <!-- Results Display -->
      <div v-else>
        <!-- List View -->
        <MeetingResultsList
          v-if="viewMode === 'list'"
          :meetings="paginatedMeetings"
          :user-location="userLocation"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Grid View -->
        <MeetingResultsGrid
          v-else-if="viewMode === 'grid'"
          :meetings="paginatedMeetings"
          :user-location="userLocation"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Map View -->
        <MeetingResultsMap
          v-else-if="viewMode === 'map'"
          :meetings="filteredMeetings"
          :center="mapCenter"
          :user-location="userLocation"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Pagination -->
        <div
          v-if="viewMode !== 'map' && totalPages > 1"
          :class="paginationClasses"
        >
          <MeetingPagination
            :current-page="currentPage"
            :total-pages="totalPages"
            :total-results="filteredMeetings.length"
            :items-per-page="itemsPerPage"
            @update:current-page="currentPage = $event"
          />
        </div>
      </div>
    </div>

    <!-- Meeting Details Modal -->
    <MeetingDetailsModal
      v-if="selectedMeeting"
      :is-visible="showMeetingModal"
      :meeting="selectedMeeting"
      @close="closeMeetingModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useResponsiveDesign } from '../composables/useResponsiveDesign';
import { mockMeetings } from '../data/mockMeetings';
import { searchMeetings, sortMeetings } from '../utils/meeting-utils';
import LocationControl from './LocationControl.vue';
import MeetingAdvancedFilters from './meeting-finder/MeetingAdvancedFilters.vue';
import MeetingDetailsModal from './meeting-finder/MeetingDetailsModal.vue';
import MeetingFilterToggle from './meeting-finder/MeetingFilterToggle.vue';
import MeetingPagination from './meeting-finder/MeetingPagination.vue';
import MeetingResultsGrid from './meeting-finder/MeetingResultsGrid.vue';
import MeetingResultsList from './meeting-finder/MeetingResultsList.vue';
import MeetingResultsMap from './meeting-finder/MeetingResultsMap.vue';
import MeetingSearchBar from './meeting-finder/MeetingSearchBar.vue';
import MeetingSortDropdown from './meeting-finder/MeetingSortDropdown.vue';
import MeetingViewToggle from './meeting-finder/MeetingViewToggle.vue';
import type { Meeting, MeetingSearchFilters } from '../types/meeting';

// Responsive design composable
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

// Reactive state
const searchQuery = ref('');
const activeFilters = ref<string[]>([]);
const advancedFilters = ref<MeetingSearchFilters>({});
const showAdvancedFilters = ref(false);
const viewMode = ref<'list' | 'grid' | 'map'>('list');
const sortBy = ref<'day' | 'time' | 'name' | 'distance'>('day');
const currentPage = ref(1);
const itemsPerPage = ref(12);
const isLoading = ref(false);
const selectedMeeting = ref<Meeting | null>(null);
const showMeetingModal = ref(false);
const mapCenter = ref({ lat: 40.7128, lng: -74.006 }); // Default to NYC
const userLocation = ref<{ latitude: number; longitude: number } | null>(null);

// All meetings data
const allMeetings = ref<Meeting[]>([]);

// Computed properties
const hasActiveFilters = computed(() => {
  return (
    activeFilters.value.length > 0 ||
    searchQuery.value.length > 0 ||
    Object.keys(advancedFilters.value).length > 0
  );
});

const filteredMeetings = computed(() => {
  let meetings = [...allMeetings.value];

  // Apply text search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    meetings = meetings.filter(
      (meeting) =>
        meeting.name.toLowerCase().includes(query) ||
        meeting.description?.toLowerCase().includes(query) ||
        meeting.notes?.toLowerCase().includes(query) ||
        meeting.locationInfo?.venue?.name?.toLowerCase().includes(query) ||
        meeting.locationInfo?.venue?.address?.city
          ?.toLowerCase()
          .includes(query)
    );
  }

  // Apply quick filters
  const filters: MeetingSearchFilters = { ...advancedFilters.value };

  if (activeFilters.value.includes('online')) {
    filters.onlineOnly = true;
  }
  if (activeFilters.value.includes('inPerson')) {
    filters.inPersonOnly = true;
  }
  if (activeFilters.value.includes('newcomer')) {
    filters.newcomerFriendly = true;
  }
  if (activeFilters.value.includes('wheelchair')) {
    filters.wheelchairAccessible = true;
  }
  if (activeFilters.value.includes('childcare')) {
    filters.childcare = true;
  }

  // Apply advanced filters
  if (Object.keys(filters).length > 0) {
    meetings = searchMeetings(meetings, filters);
  }

  // Apply sorting
  return sortMeetings(meetings, sortBy.value, userLocation.value || undefined);
});

const totalPages = computed(() => {
  if (viewMode.value === 'map') return 1;
  return Math.ceil(filteredMeetings.value.length / itemsPerPage.value);
});

const paginatedMeetings = computed(() => {
  if (viewMode.value === 'map') return filteredMeetings.value;

  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredMeetings.value.slice(start, end);
});

// Methods
const handleSearch = (query: string) => {
  searchQuery.value = query;
  currentPage.value = 1;
};

const handleFilterChange = (filters: string[]) => {
  activeFilters.value = filters;
  currentPage.value = 1;
};

const handleAdvancedFilters = (filters: MeetingSearchFilters) => {
  advancedFilters.value = filters;
  currentPage.value = 1;
};

const handleSort = (newSortBy: 'day' | 'time' | 'name' | 'distance') => {
  sortBy.value = newSortBy;
  currentPage.value = 1;
};

const handleMeetingSelect = (meeting: Meeting) => {
  selectedMeeting.value = meeting;
  showMeetingModal.value = true;
};

const closeMeetingModal = () => {
  showMeetingModal.value = false;
  selectedMeeting.value = null;
};

const clearAllFilters = () => {
  searchQuery.value = '';
  activeFilters.value = [];
  advancedFilters.value = {};
  currentPage.value = 1;
};

const handleLocationChange = (
  coordinates: { latitude: number; longitude: number } | null
) => {
  userLocation.value = coordinates;
  if (coordinates) {
    // Update map center to user's location
    mapCenter.value = { lat: coordinates.latitude, lng: coordinates.longitude };
    // Auto-sort by distance when location is available
    sortBy.value = 'distance';
    currentPage.value = 1;
  }
};

const handleSortByDistance = () => {
  if (userLocation.value) {
    sortBy.value = 'distance';
    currentPage.value = 1;
  }
};

// Watch for view mode changes to reset pagination
watch(viewMode, () => {
  currentPage.value = 1;
});

// Load data on component mount
onMounted(async () => {
  isLoading.value = true;
  try {
    // In a real app, this would be an API call
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay
    allMeetings.value = mockMeetings;
  } catch (error) {
    console.error('Failed to load meetings:', error);
  } finally {
    isLoading.value = false;
  }
});

// Responsive classes
const mainContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['p-4', 'space-y-6'],
    tablet: ['p-6', 'space-y-8'],
    desktop: ['p-8', 'space-y-10'],
  })
);

const searchSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'bg-gradient-to-br',
      'from-teal-50',
      'via-blue-50',
      'to-white',
      'rounded-lg',
      'shadow-lg',
      'border',
      'border-teal-100/50',
      'p-4',
      'space-y-4',
    ],
    tablet: [
      'bg-gradient-to-br',
      'from-teal-50',
      'via-blue-50',
      'to-white',
      'rounded-lg',
      'shadow-lg',
      'border',
      'border-teal-100/50',
      'p-6',
      'space-y-6',
    ],
    desktop: [
      'bg-gradient-to-br',
      'from-teal-50',
      'via-blue-50',
      'to-white',
      'rounded-lg',
      'shadow-lg',
      'border',
      'border-teal-100/50',
      'p-8',
      'space-y-6',
    ],
  })
);

const filtersRowClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'space-y-4'],
    tablet: [
      'flex',
      'flex-row',
      'items-center',
      'justify-between',
      'space-x-4',
    ],
    desktop: [
      'flex',
      'flex-row',
      'items-center',
      'justify-between',
      'space-x-6',
    ],
  })
);

const controlsRowClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'space-y-4'],
    tablet: ['grid', 'grid-cols-2', 'gap-4'],
    desktop: [
      'flex',
      'flex-row',
      'items-center',
      'justify-between',
      'space-x-6',
    ],
  })
);

const resultsContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['space-y-4'],
    tablet: ['space-y-6'],
    desktop: ['space-y-8'],
  })
);

const paginationClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['px-2'],
    tablet: ['px-4'],
    desktop: ['px-6'],
  })
);
</script>
