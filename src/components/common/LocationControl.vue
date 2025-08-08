<template>
  <div class="location-control bg-white rounded-lg border border-gray-200 p-4">
    <!-- Location Status Display -->
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center space-x-2">
        <svg
          class="h-5 w-5 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <h3 class="text-sm font-semibold text-gray-900">Your Location</h3>
      </div>

      <!-- Location Status Badge -->
      <span
        v-if="hasLocationAccess"
        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
      >
        <svg class="w-2 h-2 mr-1" fill="currentColor" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" />
        </svg>
        Active
      </span>
      <span
        v-else-if="permission === 'denied'"
        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"
      >
        Denied
      </span>
      <span
        v-else
        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
      >
        Inactive
      </span>
    </div>

    <!-- Loading State -->
    <div
      v-if="isLoading"
      class="flex items-center space-x-2 text-sm text-gray-600"
    >
      <div
        class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"
      ></div>
      <span>Getting your location...</span>
    </div>

    <!-- Location Active State -->
    <div v-else-if="hasLocationAccess && location" class="space-y-2">
      <div class="text-sm text-gray-600">
        <p class="mb-1">Location detected for distance sorting</p>
        <p class="text-xs text-gray-500">
          Accuracy: ~{{ Math.round(location.accuracy || 0) }}m
        </p>
      </div>

      <div class="flex space-x-2">
        <button
          class="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          @click="refresh"
        >
          <svg
            class="w-3 h-3 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Refresh
        </button>
        <button
          class="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          @click="disable"
        >
          <svg
            class="w-3 h-3 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          Disable
        </button>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="space-y-2">
      <div class="text-sm text-red-600">
        <p class="font-medium">{{ getErrorMessage(error) }}</p>
        <p
          v-if="error.type === 'PERMISSION_DENIED'"
          class="text-xs text-red-500 mt-1"
        >
          You can enable location access in your browser settings to use
          distance sorting.
        </p>
      </div>

      <button
        class="w-full inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
        @click="retry"
      >
        <svg
          class="w-3 h-3 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Try Again
      </button>
    </div>

    <!-- Default State - Enable Location -->
    <div v-else class="space-y-2">
      <p class="text-sm text-gray-600">
        Enable location access to sort meetings by distance from your current
        location.
      </p>
      <button
        class="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
        :disabled="!isSupported"
        @click="enable"
      >
        <svg
          class="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 616 0z"
          />
        </svg>
        {{ isSupported ? 'Enable Location' : 'Location Not Supported' }}
      </button>
    </div>

    <!-- Distance Sorting Info -->
    <div
      v-if="hasLocationAccess && showDistanceInfo"
      class="mt-3 pt-3 border-t border-gray-200"
    >
      <div class="flex items-center justify-between">
        <p class="text-xs text-gray-500">Distance sorting available</p>
        <button
          class="text-xs text-blue-600 hover:text-blue-800 underline"
          @click="$emit('sort-by-distance')"
        >
          Sort by distance
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useGeolocation } from '../../composables/useGeolocation';
import type { GeolocationError } from '../../services/GeolocationService';

// Props
interface Props {
  showDistanceInfo?: boolean;
}

withDefaults(defineProps<Props>(), {
  showDistanceInfo: true,
});

// Emits
const emit = defineEmits<{
  'location-change': [
    coordinates: { latitude: number; longitude: number } | null,
  ];
  'sort-by-distance': [];
}>();

// Use geolocation composable
const {
  isLoading,
  location,
  error,
  permission,
  isSupported,
  hasLocationAccess,
  coordinates,
  requestLocation,
  clearLocation,
  retry: retryLocation,
} = useGeolocation();

// Watch for location changes and emit them
watch(
  coordinates,
  (newCoordinates) => {
    emit('location-change', newCoordinates);
  },
  { immediate: true }
);

// Methods
const enable = async () => {
  await requestLocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 300000, // 5 minutes
  });
};

const refresh = async () => {
  await requestLocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0, // Force fresh location
  });
};

const disable = () => {
  clearLocation();
};

const retry = () => {
  retryLocation();
};

const getErrorMessage = (geolocationError: GeolocationError): string => {
  switch (geolocationError.type) {
    case 'PERMISSION_DENIED':
      return 'Location access denied';
    case 'POSITION_UNAVAILABLE':
      return 'Location unavailable';
    case 'TIMEOUT':
      return 'Location request timed out';
    case 'NOT_SUPPORTED':
      return 'Location not supported';
    default:
      return 'Location error occurred';
  }
};
</script>
