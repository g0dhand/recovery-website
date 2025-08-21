<script setup lang="ts">
import { computed, watch } from 'vue';
import { useGeolocation } from '../../composables/useGeolocation';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { ColorBuilder } from '../../utils/colorBuilder';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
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

// Use responsive design system
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: { tablet: 768, desktop: 1024 },
});

// Universal status badge utility
const getStatusBadgeClasses = (type: 'active' | 'denied' | 'inactive') => {
  const baseClasses = [
    'inline-flex items-center',
    'px-2 sm:px-2.5 py-0.5',
    'rounded-full text-xs font-medium',
  ];

  switch (type) {
    case 'active':
      return [
        ...baseClasses,
        'bg-green-100 text-green-800',
        'dark:bg-green-900 dark:text-green-200',
      ];
    case 'denied':
      return [
        ...baseClasses,
        'bg-red-100 text-red-800',
        'dark:bg-red-900 dark:text-red-200',
      ];
    case 'inactive':
      return [
        ...baseClasses,
        'bg-gray-100 text-gray-800',
        'dark:bg-gray-700 dark:text-gray-300',
      ];
  }
};

// Responsive container classes using universal patterns
const containerClasses = computed(() => [
  'bg-white',
  'rounded-lg border border-gray-200',
  'transition-all duration-200',
  ...getResponsiveClasses({
    mobile: ['p-3'],
    tablet: ['p-4'],
    desktop: ['p-6'],
  }),
]);

// Header section with responsive spacing
const headerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex items-center justify-between', 'mb-3'],
    tablet: ['mb-4'],
    desktop: ['mb-4'],
  })
);

// Simple computed classes for basic styling
const titleSectionClasses = computed(() => [
  'flex items-center space-x-2 sm:space-x-3',
]);

const iconClasses = computed(() => [
  'h-4 w-4 sm:h-5 sm:w-5',
  ColorBuilder.getColor('primary'),
  'flex-shrink-0',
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

const errorContainerClasses = computed(() => [
  ColorBuilder.getColor('error'),
  'text-sm',
]);

const footerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['mt-3 pt-3', 'border-t border-gray-200 dark:border-gray-700'],
    tablet: ['mt-4 pt-4'],
    desktop: ['mt-4 pt-4'],
  })
);

// Status badge computed classes
const activeBadgeClasses = computed(() => getStatusBadgeClasses('active'));
const deniedBadgeClasses = computed(() => getStatusBadgeClasses('denied'));
const inactiveBadgeClasses = computed(() => getStatusBadgeClasses('inactive'));

// Additional simple text styling classes
const locationTextClasses = computed(() => ['mb-1']);

const errorHelpClasses = computed(() => [
  'text-xs mt-1 text-red-500 dark:text-red-300',
]);

const distanceInfoClasses = computed(() => [
  'flex flex-col sm:flex-row sm:items-center sm:justify-between',
  'space-y-2 sm:space-y-0',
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
    timeout: 15000, // Longer timeout for better accuracy
    maximumAge: 60000, // 1 minute - shorter cache for more accurate reads
  });
};

const refresh = async () => {
  await requestLocation({
    enableHighAccuracy: true,
    timeout: 15000, // Longer timeout for better accuracy
    maximumAge: 0, // Force fresh location
  });
};

const disable = () => {
  clearLocation();
};

const retry = () => {
  retryLocation();
};

const getAccuracyColor = (accuracy: number) => {
  if (accuracy <= 20) return 'text-green-600 dark:text-green-400';
  if (accuracy <= 100) return 'text-yellow-600 dark:text-yellow-400';
  return 'text-red-600 dark:text-red-400';
};

const getAccuracyLabel = (accuracy: number) => {
  if (accuracy <= 20) return 'Excellent';
  if (accuracy <= 50) return 'Good';
  if (accuracy <= 100) return 'Fair';
  return 'Poor';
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
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <HeadlineElement
          copy="Your Location"
          as="h3"
          size="sm"
          weight="semibold"
          theme-color-variant="primary"
        />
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
      <BodyElement
        copy="Getting your location..."
        as="span"
        size="sm"
        theme-color-variant="secondary"
      />
    </div>

    <!-- Location Active State -->
    <div v-else-if="hasLocationAccess && location" :class="contentSpacing">
      <!-- Location Information Card -->
      <div :class="locationInfoClasses">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <p :class="locationTextClasses">
              Location detected for distance sorting
            </p>
            <div class="mt-1 flex items-center space-x-2">
              <p :class="['text-xs', getAccuracyColor(location.accuracy || 0)]">
                Accuracy: ~{{ Math.round(location.accuracy || 0) }}m ({{
                  getAccuracyLabel(location.accuracy || 0)
                }})
              </p>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="flex items-center space-x-2 ml-4">
            <button
              v-if="(location.accuracy || 0) > 100"
              :class="[
                'text-xs px-2 py-1 rounded text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors',
              ]"
              @click="refresh"
            >
              Improve
            </button>
            <button
              :class="[
                'text-xs px-2 py-1 rounded text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900/20 transition-colors',
              ]"
              @click="refresh"
            >
              Refresh
            </button>
            <button
              :class="[
                'text-xs px-2 py-1 rounded text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors',
              ]"
              @click="disable"
            >
              Disable
            </button>
          </div>
        </div>

        <!-- Poor accuracy tip -->
        <div
          v-if="(location.accuracy || 0) > 100"
          :class="[
            'mt-3 p-2 rounded-md bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800',
          ]"
        >
          <p :class="['text-xs text-yellow-800 dark:text-yellow-200']">
            💡 For better accuracy: Enable location services, move to an open
            area, or wait a few moments for GPS to stabilize.
          </p>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" :class="contentSpacing">
      <div :class="errorContainerClasses">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <BodyElement
              :copy="getErrorMessage(error)"
              as="p"
              size="sm"
              weight="medium"
              color="error"
            />
            <BodyElement
              v-if="error.type === 'PERMISSION_DENIED'"
              copy="You can enable location access in your browser settings to use distance sorting."
              as="p"
              size="sm"
              color="error"
              :class="errorHelpClasses"
            />
          </div>

          <!-- Error Action -->
          <div class="ml-4">
            <button
              :class="[
                'text-xs px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 transition-colors',
              ]"
              @click="retry"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Default State - Enable Location -->
    <div v-else :class="contentSpacing">
      <div :class="locationInfoClasses">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <BodyElement
              copy="Enable location access to sort meetings by distance from your current location."
              as="p"
              size="sm"
              theme-color-variant="secondary"
            />
          </div>

          <!-- Enable Action -->
          <div class="ml-4">
            <button
              :class="[
                'px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed',
              ]"
              :disabled="!isSupported"
              @click="enable"
            >
              Enable Location
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Distance Sorting Info -->
    <div v-if="hasLocationAccess && showDistanceInfo" :class="footerClasses">
      <div :class="distanceInfoClasses">
        <BodyElement
          copy="Distance sorting available"
          as="p"
          size="sm"
          theme-color-variant="muted"
        />
        <button :class="sortButtonClasses" @click="$emit('sort-by-distance')">
          Sort by distance
        </button>
      </div>
    </div>
  </div>
</template>
