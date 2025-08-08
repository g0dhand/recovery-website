<!-- 
  Refactored MeetingFinderApp following SOLID principles:
  - Single Responsibility: Each component has one clear purpose
  - Open/Closed: Extensible through interfaces without modification
  - Liskov Substitution: Components can be substituted via interfaces
  - Interface Segregation: Focused, minimal interfaces
  - Dependency Inversion: Depends on abstractions, not concrete implementations
-->
<template>
  <div class="meeting-finder-app">
    <!-- Search and Filters Section -->
    <div
      class="bg-gradient-to-br from-teal-50 via-blue-50 to-white rounded-lg shadow-lg border border-teal-100/50 p-6 mb-8"
    >
      <h2 class="text-2xl font-bold text-teal-800 mb-6">Find Meetings</h2>

      <!-- Search Bar -->
      <MeetingSearchBar
        v-model:search-query="meetingFinder.searchQuery.value"
        class="mb-6"
        @search="meetingFinder.handleSearch"
      />

      <!-- Filter Toggles -->
      <MeetingFilterToggle
        v-model:active-filters="meetingFinder.filters.activeFilters.value"
        class="mb-6"
        @filter-change="handleFilterChange"
      />

      <!-- Advanced Filters (Collapsible) -->
      <MeetingAdvancedFilters
        v-model:is-expanded="showAdvancedFilters"
        v-model:filters="meetingFinder.filters.advancedFilters.value"
        class="mb-4"
        @apply-filters="handleAdvancedFilters"
      />

      <!-- Location Control -->
      <LocationControl
        :show-distance-info="true"
        @location-change="meetingFinder.handleLocationChange"
        @sort-by-distance="meetingFinder.handleSortByDistance"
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
              {{ meetingFinder.filteredMeetings.value.length }} Meeting{{
                meetingFinder.filteredMeetings.value.length !== 1 ? 's' : ''
              }}
              Found
            </h3>
            <p
              v-if="meetingFinder.hasActiveFilters.value"
              class="text-sm text-teal-600 mt-1"
            >
              Filtered results •
              <button
                class="text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-200"
                @click="meetingFinder.clearAllFilters"
              >
                Clear all filters
              </button>
            </p>
          </div>

          <!-- View Toggle and Sort -->
          <div class="flex items-center space-x-4 mt-4 sm:mt-0">
            <MeetingViewToggle
              v-model:view-mode="meetingFinder.viewMode.currentViewMode.value"
              class="mr-4"
            />
            <MeetingSortDropdown
              v-model:sort-by="meetingFinder.sorting.sortBy.value"
              @sort-change="handleSort"
            />
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div
        v-if="meetingFinder.meetingData.isLoading.value"
        class="p-12 text-center"
      >
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"
        ></div>
        <p class="text-teal-600 font-medium">Loading meetings...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="meetingFinder.meetingData.hasError.value"
        class="p-12 text-center"
      >
        <div class="text-red-400 mb-4">
          <svg
            class="mx-auto h-12 w-12"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-red-700 mb-2">
          Error Loading Meetings
        </h3>
        <p class="text-red-600">{{ meetingFinder.meetingData.error.value }}</p>
        <button
          class="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          @click="meetingFinder.meetingData.loadMeetings"
        >
          Try Again
        </button>
      </div>

      <!-- No Results -->
      <div
        v-else-if="meetingFinder.filteredMeetings.value.length === 0"
        class="p-12 text-center"
      >
        <div class="text-teal-400 mb-4">
          <svg
            class="mx-auto h-12 w-12"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-teal-700 mb-2">
          No Meetings Found
        </h3>
        <p class="text-teal-600 mb-4">
          Try adjusting your search terms or filters to find meetings.
        </p>
        <button
          class="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-lg text-white bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          @click="meetingFinder.clearAllFilters"
        >
          Clear all filters
        </button>
      </div>

      <!-- Results List/Grid/Map -->
      <div v-else>
        <!-- List View -->
        <MeetingResultsList
          v-if="meetingFinder.viewMode.isListView.value"
          :meetings="meetingFinder.paginationResult.value.items"
          :loading="meetingFinder.meetingData.isLoading.value"
          @meeting-select="meetingFinder.handleMeetingSelect"
        />

        <!-- Grid View -->
        <MeetingResultsGrid
          v-else-if="meetingFinder.viewMode.isGridView.value"
          :meetings="meetingFinder.paginationResult.value.items"
          :loading="meetingFinder.meetingData.isLoading.value"
          @meeting-select="meetingFinder.handleMeetingSelect"
        />

        <!-- Map View -->
        <MeetingResultsMap
          v-else-if="meetingFinder.viewMode.isMapView.value"
          :meetings="meetingFinder.filteredMeetings.value"
          :center="mapCenter"
          class="h-96"
          @meeting-select="meetingFinder.handleMeetingSelect"
        />

        <!-- Pagination -->
        <MeetingPagination
          v-if="
            !meetingFinder.viewMode.isMapView.value &&
            meetingFinder.paginationResult.value.totalPages > 1
          "
          v-model:current-page="meetingFinder.pagination.currentPage.value"
          :total-pages="meetingFinder.paginationResult.value.totalPages"
          :total-results="meetingFinder.filteredMeetings.value.length"
          class="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white"
        />
      </div>
    </div>

    <!-- Meeting Detail Modal -->
    <MeetingDetailsModal
      :meeting="meetingFinder.selectedMeeting.value"
      :is-visible="meetingFinder.showMeetingModal.value"
      @close="meetingFinder.closeMeetingModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import LocationControl from '../../common/LocationControl.vue';
import { useMeetingFinder } from './composables/useMeetingFinder';
import MeetingAdvancedFilters from './MeetingAdvancedFilters.vue';
import MeetingDetailsModal from './MeetingDetailsModal.vue';
import MeetingFilterToggle from './MeetingFilterToggle.vue';
import MeetingPagination from './MeetingPagination.vue';
import MeetingResultsGrid from './MeetingResultsGrid.vue';
import MeetingResultsList from './MeetingResultsList.vue';
import MeetingResultsMap from './MeetingResultsMap.vue';
import MeetingSearchBar from './MeetingSearchBar.vue';
import MeetingSortDropdown from './MeetingSortDropdown.vue';
import MeetingViewToggle from './MeetingViewToggle.vue';
import type { SortOption } from './interfaces';
import type { MeetingSearchFilters } from '../../../types/meeting';

// Main composable that coordinates all functionality
const meetingFinder = useMeetingFinder();

// Additional local state
const showAdvancedFilters = ref(false);
const mapCenter = ref({ lat: 40.7128, lng: -74.006 }); // Default to NYC

// Event handlers
const handleFilterChange = (filters: string[]): void => {
  meetingFinder.filters.activeFilters.value = filters;
  meetingFinder.pagination.goToFirstPage();
};

const handleAdvancedFilters = (filters: MeetingSearchFilters): void => {
  meetingFinder.filters.setAdvancedFilters(filters);
  meetingFinder.pagination.goToFirstPage();
};

const handleSort = (newSortBy: SortOption['id']): void => {
  meetingFinder.sorting.setSortBy(newSortBy);
  meetingFinder.pagination.goToFirstPage();
};

// Load data on component mount
onMounted(async () => {
  await meetingFinder.meetingData.loadMeetings();
});
</script>

<style scoped>
.meeting-finder-app {
  font-family: 'Bricolage Grotesque', 'Geist Sans', sans-serif;
}

/* Enhanced container styling */
.meeting-finder-app {
  background: linear-gradient(
    135deg,
    rgba(20, 184, 166, 0.05) 0%,
    rgba(59, 130, 246, 0.05) 50%,
    rgba(255, 255, 255, 0.1) 100%
  );
  min-height: 100vh;
  padding: 1rem;
}

/* Smooth transitions for all interactive elements */
.meeting-finder-app button,
.meeting-finder-app .cursor-pointer {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Enhanced hover effects */
.meeting-finder-app button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Loading animation enhancement */
@keyframes pulse-subtle {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.meeting-finder-app .animate-pulse {
  animation: pulse-subtle 2s infinite;
}
</style>
