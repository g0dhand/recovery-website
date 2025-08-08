import { ref, computed } from 'vue';
import { ServiceFactory } from '../factories/ServiceFactory';
import type { Meeting, MeetingSearchFilters } from '../../../../types/meeting';

export function useMeetingFilters() {
  const filterService = ServiceFactory.getMeetingFilterService();

  const activeFilters = ref<string[]>([]);
  const advancedFilters = ref<MeetingSearchFilters>({});

  const availableFilters = computed(() => filterService.getAvailableFilters());

  const hasActiveFilters = computed(() => {
    return (
      activeFilters.value.length > 0 ||
      Object.keys(advancedFilters.value).length > 0
    );
  });

  const applyFilters = (meetings: Meeting[]): Meeting[] => {
    // Convert simple filters to advanced filters format
    const combinedFilters: MeetingSearchFilters = { ...advancedFilters.value };

    if (activeFilters.value.includes('online')) {
      combinedFilters.onlineOnly = true;
    }
    if (activeFilters.value.includes('inPerson')) {
      combinedFilters.inPersonOnly = true;
    }
    if (activeFilters.value.includes('newcomer')) {
      combinedFilters.newcomerFriendly = true;
    }
    if (activeFilters.value.includes('wheelchair')) {
      combinedFilters.wheelchairAccessible = true;
    }
    if (activeFilters.value.includes('childcare')) {
      combinedFilters.childcare = true;
    }

    return filterService.applyFilters(meetings, combinedFilters);
  };

  const toggleFilter = (filterId: string): void => {
    const index = activeFilters.value.indexOf(filterId);
    if (index > -1) {
      activeFilters.value.splice(index, 1);
    } else {
      activeFilters.value.push(filterId);
    }
  };

  const setAdvancedFilters = (filters: MeetingSearchFilters): void => {
    advancedFilters.value = filters;
  };

  const clearAllFilters = (): void => {
    activeFilters.value = [];
    advancedFilters.value = {};
  };

  const getFiltersByCategory = (category: string) => {
    return availableFilters.value.filter(
      (filter) => filter.category === category
    );
  };

  return {
    // State
    activeFilters,
    advancedFilters,

    // Computed
    availableFilters,
    hasActiveFilters,

    // Actions
    applyFilters,
    toggleFilter,
    setAdvancedFilters,
    clearAllFilters,
    getFiltersByCategory,
  };
}
