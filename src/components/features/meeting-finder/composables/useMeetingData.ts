import { ref, computed } from 'vue';
import { ServiceFactory } from '../factories/ServiceFactory';
import type { Meeting } from '../../../../types/meeting';

export function useMeetingData() {
  const dataService = ServiceFactory.getMeetingDataService();

  const meetings = ref<Meeting[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadMeetings = async (): Promise<void> => {
    isLoading.value = true;
    error.value = null;

    try {
      meetings.value = await dataService.getAllMeetings();
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to load meetings';
    } finally {
      isLoading.value = false;
    }
  };

  const getMeetingById = async (id: string): Promise<Meeting | null> => {
    try {
      return await dataService.getMeetingById(id);
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to get meeting';
      return null;
    }
  };

  const searchMeetings = async (query: string): Promise<Meeting[]> => {
    isLoading.value = true;
    error.value = null;

    try {
      return await dataService.searchMeetings(query);
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Search failed';
      return [];
    } finally {
      isLoading.value = false;
    }
  };

  const meetingCount = computed(() => meetings.value.length);
  const hasError = computed(() => error.value !== null);

  return {
    // State
    meetings,
    isLoading,
    error,

    // Computed
    meetingCount,
    hasError,

    // Actions
    loadMeetings,
    getMeetingById,
    searchMeetings,
  };
}
