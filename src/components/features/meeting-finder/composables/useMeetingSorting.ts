import { ref, computed } from 'vue';
import { ServiceFactory } from '../factories/ServiceFactory';
import type { Meeting } from '../../../../types/meeting';
import type { Coordinates } from '../../../../utils/DistanceCalculator';
import type { SortOption } from '../interfaces';

export function useMeetingSorting() {
  const sortService = ServiceFactory.getMeetingSortService();

  const sortBy = ref<SortOption['id']>('day');
  const userLocation = ref<Coordinates | null>(null);

  const availableSortOptions = computed(() =>
    sortService.getAvailableSortOptions()
  );

  const currentSortOption = computed(() => {
    return (
      availableSortOptions.value.find((option) => option.id === sortBy.value) ||
      availableSortOptions.value[0]
    );
  });

  const sortMeetings = (meetings: Meeting[]): Meeting[] => {
    return sortService.sortMeetings(
      meetings,
      currentSortOption.value,
      userLocation.value || undefined
    );
  };

  const setSortBy = (sortOption: SortOption['id']): void => {
    sortBy.value = sortOption;
  };

  const setUserLocation = (location: Coordinates | null): void => {
    userLocation.value = location;
  };

  return {
    // State
    sortBy,
    userLocation,

    // Computed
    availableSortOptions,
    currentSortOption,

    // Actions
    sortMeetings,
    setSortBy,
    setUserLocation,
  };
}
