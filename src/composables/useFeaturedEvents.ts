import { ref, onMounted } from 'vue';
import { getFeaturedEvents } from '../services/ClientEventService';
import type { Event } from '../types/Events';

/**
 * Composable for managing featured events data and state
 * Follows Single Responsibility Principle - only handles data management
 */
export function useFeaturedEvents(maxEvents = 3) {
  // Reactive state
  const featuredEvents = ref<Event[]>([]);
  const loading = ref(true);
  const error = ref(false);

  // Load featured events
  const loadEvents = async () => {
    try {
      loading.value = true;
      error.value = false;
      const events = await getFeaturedEvents();
      featuredEvents.value = events.slice(0, maxEvents);
    } catch (_err) {
      // Handle error silently
      error.value = true;
    } finally {
      loading.value = false;
    }
  };

  // Retry mechanism for error recovery
  const retryLoad = () => {
    loadEvents();
  };

  // Auto-load on mount
  onMounted(loadEvents);

  return {
    // State
    featuredEvents,
    loading,
    error,

    // Actions
    loadEvents,
    retryLoad,
  };
}
