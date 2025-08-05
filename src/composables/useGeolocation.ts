/**
 * useGeolocation - Vue composable for handling user location and location-based features
 * Integrates with the meeting finder to provide distance-based sorting and filtering
 */

import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  geolocationService,
  type UserLocation,
  type GeolocationError,
} from '../services/GeolocationService';
import type { Coordinates } from '../utils/DistanceCalculator';

export interface GeolocationState {
  isLoading: boolean;
  location: UserLocation | null;
  error: GeolocationError | null;
  isSupported: boolean;
  permission: 'granted' | 'denied' | 'prompt' | 'unknown';
  hasLocationAccess: boolean;
}

export function useGeolocation() {
  // Reactive state
  const isLoading = ref(false);
  const location = ref<UserLocation | null>(null);
  const error = ref<GeolocationError | null>(null);
  const permission = ref<'granted' | 'denied' | 'prompt' | 'unknown'>(
    'unknown'
  );
  const watchId = ref<number | null>(null);

  // Computed properties
  const isSupported = computed(() => geolocationService.isSupported());

  const hasLocationAccess = computed(
    () => permission.value === 'granted' && location.value !== null
  );

  const coordinates = computed<Coordinates | null>(() => {
    if (!location.value) return null;
    return {
      latitude: location.value.latitude,
      longitude: location.value.longitude,
    };
  });

  const state = computed<GeolocationState>(() => ({
    isLoading: isLoading.value,
    location: location.value,
    error: error.value,
    isSupported: isSupported.value,
    permission: permission.value,
    hasLocationAccess: hasLocationAccess.value,
  }));

  // Methods
  const requestLocation = async (options?: {
    enableHighAccuracy?: boolean;
    timeout?: number;
    maximumAge?: number;
  }) => {
    if (!isSupported.value) {
      error.value = {
        code: 0,
        message: 'Geolocation is not supported by this browser',
        type: 'NOT_SUPPORTED',
      };
      return false;
    }

    isLoading.value = true;
    error.value = null;

    try {
      const userLocation = await geolocationService.getCurrentLocation(options);
      location.value = userLocation;
      permission.value = 'granted';
      return true;
    } catch (err) {
      const geolocationError = err as GeolocationError;
      error.value = geolocationError;

      if (geolocationError.type === 'PERMISSION_DENIED') {
        permission.value = 'denied';
      }

      return false;
    } finally {
      isLoading.value = false;
    }
  };

  const requestPermission = async () => {
    if (!isSupported.value) {
      permission.value = 'denied';
      return 'denied';
    }

    try {
      const permissionState = await geolocationService.requestPermission();
      permission.value = permissionState;
      return permissionState;
    } catch {
      permission.value = 'denied';
      return 'denied';
    }
  };

  const startWatching = (options?: {
    enableHighAccuracy?: boolean;
    timeout?: number;
    maximumAge?: number;
  }) => {
    if (!isSupported.value || watchId.value !== null) {
      return false;
    }

    watchId.value = geolocationService.watchLocation((userLocation) => {
      location.value = userLocation;
      permission.value = 'granted';
      error.value = null;
    }, options);

    return watchId.value !== null;
  };

  const stopWatching = () => {
    if (watchId.value !== null) {
      geolocationService.clearWatch(watchId.value);
      watchId.value = null;
    }
  };

  const clearLocation = () => {
    location.value = null;
    error.value = null;
    permission.value = 'unknown';
    geolocationService.clearCache();
  };

  const retry = () => {
    error.value = null;
    return requestLocation();
  };

  // Set up location change subscription
  let unsubscribeLocationChange: (() => void) | null = null;
  let unsubscribeError: (() => void) | null = null;

  onMounted(() => {
    // Check if we already have a cached location
    const cachedLocation = geolocationService.getLastKnownLocation();
    if (cachedLocation) {
      location.value = cachedLocation;
      permission.value = 'granted';
    }

    // Subscribe to location changes
    unsubscribeLocationChange = geolocationService.onLocationChange(
      (newLocation) => {
        location.value = newLocation;
      }
    );

    // Subscribe to errors
    unsubscribeError = geolocationService.onError((geolocationError) => {
      error.value = geolocationError;
      isLoading.value = false;
    });
  });

  onUnmounted(() => {
    // Clean up subscriptions
    if (unsubscribeLocationChange) {
      unsubscribeLocationChange();
    }
    if (unsubscribeError) {
      unsubscribeError();
    }

    // Stop watching if active
    stopWatching();
  });

  return {
    // State
    state,
    isLoading,
    location,
    error,
    permission,
    isSupported,
    hasLocationAccess,
    coordinates,

    // Methods
    requestLocation,
    requestPermission,
    startWatching,
    stopWatching,
    clearLocation,
    retry,
  };
}
