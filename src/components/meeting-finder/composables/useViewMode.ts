import { ref, computed } from 'vue';
import { ServiceFactory } from '../factories/ServiceFactory';
import type { ViewMode } from '../interfaces';

export function useViewMode() {
  const viewModeService = ServiceFactory.getViewModeService();

  const currentViewMode = ref<ViewMode['id']>('list');

  const availableViewModes = computed(() =>
    viewModeService.getAvailableViewModes()
  );

  const currentViewModeConfig = computed(() => {
    return availableViewModes.value.find(
      (mode) => mode.id === currentViewMode.value
    );
  });

  const setViewMode = (mode: ViewMode['id']): void => {
    if (viewModeService.validateViewMode(mode)) {
      currentViewMode.value = mode;
    }
  };

  const isListView = computed(() => currentViewMode.value === 'list');
  const isGridView = computed(() => currentViewMode.value === 'grid');
  const isMapView = computed(() => currentViewMode.value === 'map');

  return {
    // State
    currentViewMode,

    // Computed
    availableViewModes,
    currentViewModeConfig,
    isListView,
    isGridView,
    isMapView,

    // Actions
    setViewMode,
  };
}
