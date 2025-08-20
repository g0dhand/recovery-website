<script setup lang="ts">
import { computed, watch } from 'vue';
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

// Computed Classes with responsive design and dark mode support
const containerClasses = computed(() => [
  'location-control',
  'bg-white dark:bg-gray-800',
  'rounded-lg border border-gray-200 dark:border-gray-700',
  'p-3 sm:p-4 lg:p-6',
  'transition-all duration-200',
]);

const headerClasses = computed(() => [
  'flex items-center justify-between',
  'mb-3 sm:mb-4',
]);

const titleSectionClasses = computed(() => [
  'flex items-center',
  'space-x-2 sm:space-x-3',
]);

const iconClasses = computed(() => [
  'h-4 w-4 sm:h-5 sm:w-5',
  'text-blue-600 dark:text-blue-400',
  'flex-shrink-0',
]);

const titleClasses = computed(() => [
  'text-sm sm:text-base font-semibold',
  'text-gray-900 dark:text-white',
]);

const activeBadgeClasses = computed(() => [
  'inline-flex items-center',
  'px-2 sm:px-2.5 py-0.5',
  'rounded-full text-xs font-medium',
  'bg-green-100 text-green-800',
  'dark:bg-green-900 dark:text-green-200',
]);

const deniedBadgeClasses = computed(() => [
  'inline-flex items-center',
  'px-2 sm:px-2.5 py-0.5',
  'rounded-full text-xs font-medium',
  'bg-red-100 text-red-800',
  'dark:bg-red-900 dark:text-red-200',
]);

const inactiveBadgeClasses = computed(() => [
  'inline-flex items-center',
  'px-2 sm:px-2.5 py-0.5',
  'rounded-full text-xs font-medium',
  'bg-gray-100 text-gray-800',
  'dark:bg-gray-700 dark:text-gray-300',
]);

const loadingContainerClasses = computed(() => [
  'flex items-center space-x-2',
  'text-sm text-gray-600 dark:text-gray-300',
]);

const spinnerClasses = computed(() => [
  'animate-spin rounded-full',
  'h-4 w-4 border-b-2 border-blue-600',
]);

const contentSpacing = computed(() => ['space-y-2 sm:space-y-3']);

const locationInfoClasses = computed(() => [
  'text-sm text-gray-600 dark:text-gray-300',
]);

const locationTextClasses = computed(() => ['mb-1']);

const accuracyTextClasses = computed(() => [
  'text-xs text-gray-500 dark:text-gray-400',
]);

const buttonGroupClasses = computed(() => [
  'flex flex-col sm:flex-row',
  'space-y-2 sm:space-y-0 sm:space-x-2',
]);

const baseButtonClasses = computed(() => [
  'inline-flex items-center justify-center',
  'px-3 py-2 border shadow-sm',
  'text-xs sm:text-sm font-medium rounded-md',
  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
  'transition-colors duration-200',
  'disabled:opacity-50 disabled:cursor-not-allowed',
]);

const secondaryButtonClasses = computed(() => [
  ...baseButtonClasses.value,
  'flex-1',
  'border-gray-300 dark:border-gray-600',
  'text-gray-700 dark:text-gray-300',
  'bg-white dark:bg-gray-700',
  'hover:bg-gray-50 dark:hover:bg-gray-600',
]);

const primaryButtonClasses = computed(() => [
  ...baseButtonClasses.value,
  'w-full',
  'border-transparent text-white',
  'bg-blue-600 hover:bg-blue-700',
  'disabled:bg-gray-400',
]);

const retryButtonClasses = computed(() => [
  ...baseButtonClasses.value,
  'w-full',
  'border-gray-300 dark:border-gray-600',
  'text-gray-700 dark:text-gray-300',
  'bg-white dark:bg-gray-700',
  'hover:bg-gray-50 dark:hover:bg-gray-600',
]);

const errorContainerClasses = computed(() => [
  'text-sm text-red-600 dark:text-red-400',
]);

const errorMessageClasses = computed(() => ['font-medium']);

const errorHelpClasses = computed(() => [
  'text-xs mt-1 text-red-500 dark:text-red-300',
]);

const descriptionClasses = computed(() => [
  'text-sm text-gray-600 dark:text-gray-300',
]);

const footerClasses = computed(() => [
  'mt-3 sm:mt-4 pt-3 sm:pt-4',
  'border-t border-gray-200 dark:border-gray-700',
]);

const distanceInfoClasses = computed(() => [
  'flex flex-col sm:flex-row sm:items-center sm:justify-between',
  'space-y-2 sm:space-y-0',
]);

const distanceTextClasses = computed(() => [
  'text-xs text-gray-500 dark:text-gray-400',
]);

const sortButtonClasses = computed(() => [
  'text-xs text-blue-600 dark:text-blue-400',
  'hover:text-blue-800 dark:hover:text-blue-300',
  'underline transition-colors duration-200',
]);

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

<template>
  <div :class="containerClasses">
    <!-- Location Status Display -->
    <div :class="headerClasses">
      <div :class="titleSectionClasses">
        <svg
          :class="iconClasses"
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
        <h3 :class="titleClasses">Your Location</h3>
      </div>

      <!-- Location Status Badge -->
      <span v-if="hasLocationAccess" :class="activeBadgeClasses">
        <svg class="w-2 h-2 mr-1" fill="currentColor" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" />
        </svg>
        Active
      </span>
      <span v-else-if="permission === 'denied'" :class="deniedBadgeClasses">
        Denied
      </span>
      <span v-else :class="inactiveBadgeClasses"> Inactive </span>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" :class="loadingContainerClasses">
      <div :class="spinnerClasses"></div>
      <span>Getting your location...</span>
    </div>

    <!-- Location Active State -->
    <div v-else-if="hasLocationAccess && location" :class="contentSpacing">
      <div :class="locationInfoClasses">
        <p :class="locationTextClasses">
          Location detected for distance sorting
        </p>
        <p :class="accuracyTextClasses">
          Accuracy: ~{{ Math.round(location.accuracy || 0) }}m
        </p>
      </div>

      <div :class="buttonGroupClasses">
        <button :class="secondaryButtonClasses" @click="refresh">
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
        <button :class="secondaryButtonClasses" @click="disable">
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
    <div v-else-if="error" :class="contentSpacing">
      <div :class="errorContainerClasses">
        <p :class="errorMessageClasses">{{ getErrorMessage(error) }}</p>
        <p v-if="error.type === 'PERMISSION_DENIED'" :class="errorHelpClasses">
          You can enable location access in your browser settings to use
          distance sorting.
        </p>
      </div>

      <button :class="retryButtonClasses" @click="retry">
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
    <div v-else :class="contentSpacing">
      <p :class="descriptionClasses">
        Enable location access to sort meetings by distance from your current
        location.
      </p>
      <button
        :class="primaryButtonClasses"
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
    <div v-if="hasLocationAccess && showDistanceInfo" :class="footerClasses">
      <div :class="distanceInfoClasses">
        <p :class="distanceTextClasses">Distance sorting available</p>
        <button :class="sortButtonClasses" @click="$emit('sort-by-distance')">
          Sort by distance
        </button>
      </div>
    </div>
  </div>
</template>
