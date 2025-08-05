<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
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
</script>

<template>
  <div class="meeting-finder-app">
    <!-- Search and Filters Section -->
    <div
      class="bg-gradient-to-br from-teal-50 via-blue-50 to-white rounded-lg shadow-lg border border-teal-100/50 p-6 mb-8"
    >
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

      <!-- Advanced Filters (Collapsible) -->
      <MeetingAdvancedFilters
        v-model:is-expanded="showAdvancedFilters"
        v-model:filters="advancedFilters"
        class="mb-4"
        @apply-filters="handleAdvancedFilters"
      />

      <!-- Location Control -->
      <LocationControl
        :show-distance-info="true"
        @location-change="handleLocationChange"
        @sort-by-distance="handleSortByDistance"
      />
    </div>

    <!-- Results Section -->
    <div class="bg-white rounded-lg shadow-lg border border-gray-100">
      <!-- Results Header -->
      <div
        class="p-6 border-b border-gray-200 bg-gradient-to-r from-white to-gray-50"
      >
        <div
          class="flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 class="text-lg font-semibold text-teal-800">
              {{ filteredMeetings.length }} Meeting{{
                filteredMeetings.length !== 1 ? 's' : ''
              }}
              Found
            </h3>
            <p v-if="hasActiveFilters" class="text-sm text-teal-600 mt-1">
              Filtered results •
              <button
                class="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200"
                @click="clearAllFilters"
              >
                Clear all filters
              </button>
            </p>
          </div>

          <!-- View Toggle and Sort -->
          <div class="flex items-center space-x-4 mt-4 sm:mt-0">
            <MeetingViewToggle v-model:view-mode="viewMode" class="mr-4" />
            <MeetingSortDropdown
              v-model:sort-by="sortBy"
              :has-location-access="userLocation !== null"
              :user-location="userLocation"
              @sort-change="handleSort"
            />
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="p-12 text-center">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"
        ></div>
        <p class="text-teal-600 font-medium">Loading meetings...</p>
      </div>

      <!-- No Results -->
      <div v-else-if="filteredMeetings.length === 0" class="p-12 text-center">
        <div class="text-teal-400 mb-4">
          <svg
            class="mx-auto h-12 w-12"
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
        <h3 class="text-lg font-medium text-teal-800 mb-2">
          No meetings found
        </h3>
        <p class="text-gray-600 mb-4">
          Try adjusting your search criteria or filters
        </p>
        <button
          class="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-lg text-white bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          @click="clearAllFilters"
        >
          Clear all filters
        </button>
      </div>

      <!-- Results List/Grid -->
      <div v-else>
        <!-- List View -->
        <MeetingResultsList
          v-if="viewMode === 'list'"
          :meetings="paginatedMeetings"
          :loading="isLoading"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Grid View -->
        <MeetingResultsGrid
          v-else-if="viewMode === 'grid'"
          :meetings="paginatedMeetings"
          :loading="isLoading"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Map View -->
        <MeetingResultsMap
          v-else-if="viewMode === 'map'"
          :meetings="filteredMeetings"
          :center="mapCenter"
          class="h-96"
          @meeting-select="handleMeetingSelect"
        />

        <!-- Pagination -->
        <MeetingPagination
          v-if="viewMode !== 'map' && totalPages > 1"
          v-model:current-page="currentPage"
          :total-pages="totalPages"
          :total-results="filteredMeetings.length"
          class="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white"
        />
      </div>
    </div>

    <!-- Meeting Detail Modal -->
    <MeetingDetailsModal
      :meeting="selectedMeeting"
      :is-visible="showMeetingModal"
      @close="closeMeetingModal"
    />
  </div>
</template>

<style scoped>
.meeting-finder-app {
  font-family: 'Bricolage Grotesque', 'Geist Sans', sans-serif;
}

/* Enhanced container styling */
.meeting-finder-app {
  background: linear-gradient(
    135deg,
    rgba(20, 184, 166, 0.05) 0%,
    rgba(59, 130, 246, 0.05) 100%
  );
  min-height: 100vh;
  padding: 2rem 0;
}

/* Custom scrollbar for better UX */
:deep(.overflow-y-auto) {
  scrollbar-width: thin;
  scrollbar-color: #14b8a6 #f0fdfa;
}

:deep(.overflow-y-auto::-webkit-scrollbar) {
  width: 6px;
}

:deep(.overflow-y-auto::-webkit-scrollbar-track) {
  background: #f0fdfa;
}

:deep(.overflow-y-auto::-webkit-scrollbar-thumb) {
  background-color: #14b8a6;
  border-radius: 3px;
}

:deep(.overflow-y-auto::-webkit-scrollbar-thumb:hover) {
  background-color: #0d9488;
}
</style>
