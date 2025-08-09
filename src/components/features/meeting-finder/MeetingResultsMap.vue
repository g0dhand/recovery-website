<template>
  <div class="meeting-map relative">
    <!-- Map Container (always present but conditionally visible) -->
    <div
      ref="mapContainer"
      class="h-96 w-full rounded-lg shadow-md"
      :class="{
        'opacity-0': !isMapReady,
        hidden: error,
      }"
    ></div>

    <!-- Loading State -->
    <div
      v-if="isLoading || !isMapReady"
      class="absolute top-0 right-0 bottom-0 left-0 h-96 bg-gray-100 flex items-center justify-center"
    >
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"
        ></div>
        <p class="text-gray-600">Loading map...</p>
      </div>
    </div>

    <!-- Error State -->
    <div
      v-if="error"
      class="absolute top-0 right-0 bottom-0 left-0 h-96 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center"
    >
      <div class="text-center">
        <p class="text-red-600 mb-2">{{ error }}</p>
        <button
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          @click="() => initializeMap()"
        >
          Retry
        </button>
      </div>
    </div>

    <!-- Map Controls -->
    <div
      v-if="isMapReady && !error"
      class="absolute top-4 right-4 bg-white rounded-lg shadow-md p-2 space-y-2"
    >
      <button
        class="w-full px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        title="Recenter map on your location"
        @click="recenterMap"
      >
        📍 Recenter
      </button>
      <button
        class="w-full px-3 py-2 text-sm bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
        title="Toggle marker clustering"
        @click="toggleClustering"
      >
        {{ useClustering ? '🔗 Ungroup' : '📍 Group' }}
      </button>
    </div>

    <!-- Meeting Info Panel -->
    <div
      v-if="selectedMeeting && isMapReady"
      class="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm"
    >
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-semibold text-gray-900 text-sm">
          {{ selectedMeeting.name }}
        </h3>
        <button
          class="text-gray-400 hover:text-gray-600"
          @click="emit('meeting-select', null)"
        >
          ✕
        </button>
      </div>
      <p class="text-gray-600 text-xs mb-2">
        {{ getLocationDisplay(selectedMeeting) }}
      </p>
      <p class="text-gray-800 text-xs mb-3">
        {{ formatMeetingTime(selectedMeeting) }}
      </p>
      <button
        class="w-full px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors"
        @click="selectMeeting(selectedMeeting)"
      >
        View Details
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import type { Meeting } from '../../types/meeting';

declare const google: any;

interface Props {
  meetings: Meeting[];
  selectedMeeting?: Meeting | null;
  showMobileView: boolean;
  zoom?: number;
  center?: { lat: number; lng: number };
  apiKey?: string;
  isVisible?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  selectedMeeting: null,
  zoom: 12,
  center: () => ({ lat: 40.7128, lng: -74.006 }), // Default to NYC
  apiKey: undefined,
  isVisible: true,
});

// Emits
const emit = defineEmits<{
  'meeting-select': [meeting: Meeting | null];
}>();

// Reactive state
const mapContainer = ref<HTMLElement>();
const isLoading = ref(true);
const isMapReady = ref(false);
const error = ref<string>('');
const useClustering = ref(true);

// Google Maps instances (using any to avoid type complexity)
let map: any = null;
let markers: any[] = [];
let infoWindow: any = null;

// Initialize Google Maps
const initializeMap = async () => {
  try {
    error.value = '';
    isLoading.value = true;

    // Wait for the component to be fully mounted and DOM ready
    await nextTick();

    // Check that the container exists
    if (!mapContainer.value) {
      throw new Error('Map container element not found');
    }

    // Load Google Maps API if not already loaded
    if (!window.google) {
      await loadGoogleMapsAPI();
    }

    // Create map instance
    map = new google.maps.Map(mapContainer.value, {
      zoom: props.zoom,
      center: props.center,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      disableDefaultUI: false,
      zoomControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      mapTypeControl: false,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
        {
          featureType: 'transit',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    // Create info window
    infoWindow = new google.maps.InfoWindow();

    // Wait for map to be ready
    await new Promise<void>((resolve) => {
      google.maps.event.addListenerOnce(map, 'idle', () => {
        isMapReady.value = true;
        resolve();
      });
    });

    // Add markers for meetings
    await updateMarkers();

    isLoading.value = false;
  } catch (err) {
    console.error('Error initializing map:', err);
    error.value = err instanceof Error ? err.message : 'Failed to load map';
    isLoading.value = false;
  }
};

// Load Google Maps API dynamically
const loadGoogleMapsAPI = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.google) {
      resolve();
      return;
    }

    // For demo purposes, we'll show instructions instead of requiring API key
    // In production, you would get the API key from environment variables
    const apiKey = props.apiKey || import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      reject(
        new Error(`
        Google Maps API key required. 
        
        To use the map view:
        1. Get a free API key from Google Cloud Console
        2. Enable the Maps JavaScript API
        3. Set VITE_GOOGLE_MAPS_API_KEY in your .env file
        
        Free tier includes 28,000 map loads per month.
      `)
      );
      return;
    }

    // Create script element
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry`;
    script.async = true;
    script.defer = true;

    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google Maps API'));

    document.head.appendChild(script);
  });
};

// Update markers on the map
const updateMarkers = async () => {
  if (!map) return;

  // Clear existing markers
  clearMarkers();

  // Create markers for each meeting
  markers = props.meetings.map((meeting) => {
    // Generate coordinates based on location info
    const position = getCoordinatesForMeeting(meeting);

    const marker = new google.maps.Marker({
      position,
      map,
      title: meeting.name,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#3B82F6',
        fillOpacity: 0.8,
        strokeWeight: 2,
        strokeColor: '#1D4ED8',
      },
    });

    // Add click listener
    marker.addListener('click', () => {
      emit('meeting-select', meeting);

      // Show info window
      if (infoWindow) {
        infoWindow.setContent(`
          <div class="p-2">
            <h3 class="font-semibold text-sm">${meeting.name}</h3>
            <p class="text-xs text-gray-600">${getLocationDisplay(meeting)}</p>
            <p class="text-xs text-gray-800">${formatMeetingTime(meeting)}</p>
          </div>
        `);
        infoWindow.open(map, marker);
      }
    });

    return marker;
  });

  // Fit map to show all markers
  if (markers.length > 0) {
    const bounds = new google.maps.LatLngBounds();
    markers.forEach((marker) => {
      if (marker.getPosition()) {
        bounds.extend(marker.getPosition());
      }
    });
    map.fitBounds(bounds);
  }
};

// Get coordinates for a meeting (with fallback to demo data)
const getCoordinatesForMeeting = (meeting: Meeting) => {
  // If meeting has location info, try to derive coordinates
  if (meeting.locationInfo?.venue?.address) {
    // In a real app, you'd geocode the address
    // For demo, generate coordinates near the center
    return generateRandomCoordinates();
  }

  // Fallback to random coordinates for demo
  return generateRandomCoordinates();
};

// Generate random coordinates near center (for demo purposes)
const generateRandomCoordinates = () => {
  const offset = 0.05;
  return {
    lat: props.center.lat + (Math.random() - 0.5) * offset,
    lng: props.center.lng + (Math.random() - 0.5) * offset,
  };
};

// Get location display text
const getLocationDisplay = (meeting: Meeting) => {
  if (meeting.locationInfo?.venue?.name) {
    return meeting.locationInfo.venue.name;
  }
  if (meeting.locationInfo?.venue?.address) {
    const addr = meeting.locationInfo.venue.address;
    return `${addr.street}, ${addr.city}`;
  }
  return 'Location not specified';
};

// Format meeting time for display
const formatMeetingTime = (meeting: Meeting) => {
  if (meeting.dayOfWeek && meeting.time) {
    return `${meeting.dayOfWeek} at ${meeting.time.startTime}`;
  }
  return 'Time not specified';
};

// Clear all markers
const clearMarkers = () => {
  markers.forEach((marker) => marker.setMap(null));
  markers = [];
};

// Recenter map on user's location or default center
const recenterMap = () => {
  if (!map) return;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const center = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        map.setCenter(center);
        map.setZoom(props.zoom);
      },
      () => {
        // Fallback to default center
        map.setCenter(props.center);
        map.setZoom(props.zoom);
      }
    );
  } else {
    map.setCenter(props.center);
    map.setZoom(props.zoom);
  }
};

// Toggle marker clustering
const toggleClustering = () => {
  useClustering.value = !useClustering.value;
  // For now, just update markers
  // In production, you could implement actual clustering
  updateMarkers();
};

// Select meeting and emit event
const selectMeeting = (meeting: Meeting) => {
  emit('meeting-select', meeting);
};

// Watch for when component becomes visible
watch(
  () => props.isVisible,
  async (newVisible) => {
    if (newVisible && !map) {
      // Component became visible and map isn't initialized yet
      await nextTick();
      setTimeout(async () => {
        await initializeMap();
      }, 100);
    }
  }
);

// Watch for meeting changes
watch(() => props.meetings, updateMarkers, { deep: true });

// Watch for center changes
watch(
  () => props.center,
  (newCenter) => {
    if (map) {
      map.setCenter(newCenter);
    }
  }
);

// Lifecycle hooks
onMounted(async () => {
  // Add a small delay to ensure DOM is fully ready
  setTimeout(async () => {
    await nextTick();
    await initializeMap();
  }, 50);
});

onUnmounted(() => {
  clearMarkers();
  if (map && window.google) {
    google.maps.event.clearInstanceListeners(map);
  }
});

// Type declaration for Google Maps
declare global {
  interface Window {
    google: any;
  }
}
</script>

<style scoped>
.meeting-map {
  transition: opacity 0.3s ease-in-out;
}
</style>
