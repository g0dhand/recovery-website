<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { mockMeetings } from '../../data/mockMeetings';
import { searchMeetings, sortMeetings } from '../../utils/meeting-utils';
import LocationControl from '../common/LocationControl.vue';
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
import type { Meeting, MeetingSearchFilters } from '../../types/meeting';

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

const hasLocationAccess = computed(() => {
  return userLocation.value !== null;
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

const handleMeetingSelect = (meeting: Meeting | null) => {
  if (meeting) {
    selectedMeeting.value = meeting;
    showMeetingModal.value = true;
  } else {
    closeMeetingModal();
  }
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

// Mobile/Tablet Search Layout Classes
const mobileSearchLayoutClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'space-y-4'],
    tablet: ['flex', 'flex-col', 'space-y-5'],
    desktop: ['hidden'], // Hide mobile layout on desktop
  })
);

const desktopSearchLayoutClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['hidden'], // Hide desktop layout on mobile
    tablet: ['hidden'], // Hide desktop layout on tablet
    desktop: ['block'], // Show desktop layout only on desktop
  })
);

const mobileHeadingClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-xl', 'font-bold', 'text-teal-800', 'mb-4'],
    tablet: ['text-2xl', 'font-bold', 'text-teal-800', 'mb-5'],
    desktop: ['text-2xl', 'font-bold', 'text-teal-800', 'mb-6'],
  })
);

const mobileSearchBarSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['w-full'],
  })
);

const mobileFilterToggleSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['w-full'],
  })
);

const mobileLocationSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['w-full'],
  })
);

const mobileAdvancedButtonSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['w-full'],
  })
);

const mobileAdvancedButtonClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'w-full',
      'px-4',
      'py-3',
      'text-sm',
      'font-medium',
      'text-teal-700',
      'bg-teal-50',
      'rounded-lg',
      'hover:bg-teal-100',
      'transition-colors',
      'text-center',
    ],
    tablet: [
      'w-full',
      'px-5',
      'py-3',
      'text-base',
      'font-medium',
      'text-teal-700',
      'bg-teal-50',
      'rounded-lg',
      'hover:bg-teal-100',
      'transition-colors',
      'text-center',
    ],
    desktop: [
      'px-4',
      'py-2',
      'text-sm',
      'font-medium',
      'text-teal-700',
      'bg-teal-50',
      'rounded-lg',
      'hover:bg-teal-100',
      'transition-colors',
    ],
  })
);

const mobileAdvancedFiltersSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['w-full'],
  })
);

const mobileActiveFiltersSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full', 'pt-4', 'border-t', 'border-teal-100'],
    tablet: ['w-full', 'pt-5', 'border-t', 'border-teal-100'],
    desktop: ['w-full', 'pt-4', 'border-t', 'border-teal-100'],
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

<template>
  <div :class="mainContainerClasses">
    <!-- Search and Filters Section -->
    <div :class="searchSectionClasses">
      <!-- Mobile/Tablet Layout (Stacked) -->
      <div :class="mobileSearchLayoutClasses">
        <h2 :class="mobileHeadingClasses">Find Meetings</h2>

        <!-- Search Bar (Mobile) -->
        <div :class="mobileSearchBarSectionClasses">
          <MeetingSearchBar
            v-model:search-query="searchQuery"
            @search="handleSearch"
          />
        </div>

        <!-- Filter Toggles (Mobile) -->
        <div :class="mobileFilterToggleSectionClasses">
          <MeetingFilterToggle
            v-model:active-filters="activeFilters"
            @filter-change="handleFilterChange"
          />
        </div>

        <!-- Location Control (Mobile) -->
        <div :class="mobileLocationSectionClasses">
          <LocationControl
            @location-change="handleLocationChange"
            @sort-by-distance="handleSortByDistance"
          />
        </div>

        <!-- Advanced Filters Button (Mobile) -->
        <div :class="mobileAdvancedButtonSectionClasses">
          <button
            :class="mobileAdvancedButtonClasses"
            @click="showAdvancedFilters = !showAdvancedFilters"
          >
            {{ showAdvancedFilters ? 'Hide' : 'Show' }} Advanced Filters
          </button>
        </div>

        <!-- Advanced Filters (Mobile) -->
        <div
          v-if="showAdvancedFilters"
          :class="mobileAdvancedFiltersSectionClasses"
        >
          <MeetingAdvancedFilters
            v-model:filters="advancedFilters"
            @filter-change="handleAdvancedFilters"
          />
        </div>

        <!-- Active Filters Summary (Mobile) -->
        <div v-if="hasActiveFilters" :class="mobileActiveFiltersSectionClasses">
          <span class="text-sm font-medium text-teal-700 mb-3 block">
            Active filters:
          </span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="filter in activeFilters"
              :key="filter"
              class="inline-flex items-center gap-1 px-3 py-2 text-sm bg-teal-100 text-teal-800 rounded-full hover:bg-teal-200 transition-colors"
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
          </div>
          <button
            class="text-sm text-teal-600 hover:text-teal-800 underline mt-3 block"
            @click="clearAllFilters"
          >
            Clear all filters
          </button>
        </div>
      </div>

      <!-- Desktop Layout (Efficient Horizontal) -->
      <div :class="desktopSearchLayoutClasses">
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

        <!-- Location Control -->
        <LocationControl
          class="mb-6"
          @location-change="handleLocationChange"
          @sort-by-distance="handleSortByDistance"
        />

        <!-- Advanced Filters Button -->
        <button
          class="px-4 py-2 text-sm font-medium text-teal-700 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors mb-6"
          @click="showAdvancedFilters = !showAdvancedFilters"
        >
          {{ showAdvancedFilters ? 'Hide' : 'Show' }} Advanced Filters
        </button>

        <!-- Advanced Filters -->
        <MeetingAdvancedFilters
          v-if="showAdvancedFilters"
          v-model:filters="advancedFilters"
          class="mb-6"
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
    </div>

    <!-- Results Section -->
    <div :class="resultsContainerClasses">
      <!-- Controls Row -->
      <div :class="controlsRowClasses">
        <!-- Results Count -->
        <p class="text-gray-700 px-6 sm:px-8">
          <span class="font-medium">{{ filteredMeetings.length }}</span>
          {{ filteredMeetings.length === 1 ? 'meeting' : 'meetings' }} found
        </p>

        <!-- Mobile Stacked Controls (shown only on mobile/tablet) -->
        <div class="lg:hidden space-y-4 w-full px-6 sm:px-8">
          <!-- Sort Dropdown -->
          <div class="w-full">
            <MeetingSortDropdown
              v-model:sort-by="sortBy"
              :has-location-access="hasLocationAccess"
              :user-location="userLocation"
              @sort-change="handleSort"
            />
          </div>

          <!-- Location Status Messages -->
          <div>
            <!-- Warning hint for distance sorting without location -->
            <div
              v-if="sortBy === 'distance' && !hasLocationAccess"
              class="px-3 py-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md"
            >
              <p class="flex items-center">
                <svg
                  class="w-4 h-4 mr-2 text-amber-600"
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
                Enable location access to sort meetings by distance from your
                location.
              </p>
            </div>

            <!-- Success hint when distance sorting is active -->
            <div
              v-if="sortBy === 'distance' && hasLocationAccess"
              class="px-3 py-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md"
            >
              <p class="flex items-center">
                <svg
                  class="w-4 h-4 mr-2 text-green-600"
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
                Meetings sorted by distance from your location.
              </p>
            </div>
          </div>

          <!-- View Toggle Controls -->
          <div class="flex justify-center">
            <MeetingViewToggle
              v-model:view-mode="viewMode"
              @view-change="viewMode = $event"
            />
          </div>
        </div>

        <!-- Desktop Controls (original layout) -->
        <div class="hidden lg:flex lg:items-center lg:gap-4">
          <MeetingSortDropdown
            v-model:sort-by="sortBy"
            :has-location-access="hasLocationAccess"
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
        <div v-show="viewMode === 'list'" class="px-2 sm:px-0">
          <MeetingResultsList
            :meetings="paginatedMeetings"
            :user-location="userLocation"
            @meeting-select="handleMeetingSelect"
          />
        </div>

        <!-- Grid View -->
        <div v-show="viewMode === 'grid'" class="px-2 sm:px-0">
          <MeetingResultsGrid
            :meetings="paginatedMeetings"
            :user-location="userLocation"
            @meeting-select="handleMeetingSelect"
          />
        </div>

        <!-- Map View -->
        <div v-show="viewMode === 'map'">
          <MeetingResultsMap
            :meetings="filteredMeetings"
            :center="mapCenter"
            :show-mobile-view="false"
            :is-visible="viewMode === 'map'"
            @meeting-select="handleMeetingSelect"
          />
        </div>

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
