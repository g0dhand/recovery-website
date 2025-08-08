import { ref, computed, watch } from 'vue';
import { useMeetingData } from './useMeetingData';
import { useMeetingFilters } from './useMeetingFilters';
import { useMeetingSorting } from './useMeetingSorting';
import { usePagination } from './usePagination';
import { useViewMode } from './useViewMode';
import type { Meeting } from '../../../../types/meeting';
import type { Coordinates } from '../../../../utils/DistanceCalculator';

export function useMeetingFinder() {
  // Individual composables
  const meetingData = useMeetingData();
  const filters = useMeetingFilters();
  const sorting = useMeetingSorting();
  const pagination = usePagination<Meeting>();
  const viewMode = useViewMode();

  // Additional state
  const searchQuery = ref('');
  const selectedMeeting = ref<Meeting | null>(null);
  const showMeetingModal = ref(false);

  // Computed properties that combine multiple concerns
  const filteredMeetings = computed(() => {
    let meetings = [...meetingData.meetings.value];

    // Apply text search
    if (searchQuery.value.trim()) {
      const searchTerm = searchQuery.value.toLowerCase();
      meetings = meetings.filter(
        (meeting) =>
          meeting.name.toLowerCase().includes(searchTerm) ||
          meeting.description?.toLowerCase().includes(searchTerm) ||
          meeting.notes?.toLowerCase().includes(searchTerm) ||
          meeting.locationInfo?.venue?.name
            ?.toLowerCase()
            .includes(searchTerm) ||
          meeting.locationInfo?.venue?.address?.city
            ?.toLowerCase()
            .includes(searchTerm)
      );
    }

    // Apply filters
    meetings = filters.applyFilters(meetings);

    // Apply sorting
    meetings = sorting.sortMeetings(meetings);

    return meetings;
  });

  const paginationResult = computed(() => {
    // Skip pagination for map view
    if (viewMode.currentViewMode.value === 'map') {
      return {
        items: filteredMeetings.value,
        currentPage: 1,
        totalPages: 1,
        totalItems: filteredMeetings.value.length,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    }

    return pagination.paginate(filteredMeetings.value);
  });

  const hasActiveFilters = computed(() => {
    return (
      filters.hasActiveFilters.value || searchQuery.value.trim().length > 0
    );
  });

  // Actions
  const handleSearch = async (query: string): Promise<void> => {
    searchQuery.value = query;
    pagination.goToFirstPage();
  };

  const handleMeetingSelect = (meeting: Meeting): void => {
    selectedMeeting.value = meeting;
    showMeetingModal.value = true;
  };

  const closeMeetingModal = (): void => {
    showMeetingModal.value = false;
    selectedMeeting.value = null;
  };

  const clearAllFilters = (): void => {
    searchQuery.value = '';
    filters.clearAllFilters();
    pagination.goToFirstPage();
  };

  const handleLocationChange = (coordinates: Coordinates | null): void => {
    sorting.setUserLocation(coordinates);
    if (coordinates) {
      // Auto-sort by distance when location is available
      sorting.setSortBy('distance');
      pagination.goToFirstPage();
    }
  };

  const handleSortByDistance = (): void => {
    if (sorting.userLocation.value) {
      sorting.setSortBy('distance');
      pagination.goToFirstPage();
    }
  };

  // Watch for view mode changes and reset pagination
  watch(viewMode.currentViewMode, () => {
    pagination.goToFirstPage();
  });

  return {
    // Exposed composables for fine-grained control
    meetingData,
    filters,
    sorting,
    pagination,
    viewMode,

    // Additional state
    searchQuery,
    selectedMeeting,
    showMeetingModal,

    // Computed
    filteredMeetings,
    paginationResult,
    hasActiveFilters,

    // Actions
    handleSearch,
    handleMeetingSelect,
    closeMeetingModal,
    clearAllFilters,
    handleLocationChange,
    handleSortByDistance,
  };
}
