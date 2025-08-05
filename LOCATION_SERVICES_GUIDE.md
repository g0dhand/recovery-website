# Location-Based Services Integration Guide

This guide explains how to integrate location-based services into the MeetingFinderApp to enable distance-based sorting and filtering.

## Overview

The location-based services upgrade includes:

1. **GeolocationService** - Core service for accessing user location
2. **DistanceCalculator** - Utility for calculating distances between coordinates
3. **useGeolocation** - Vue composable for reactive location handling
4. **LocationControl** - UI component for managing location permissions
5. **Enhanced sorting** - Updated meeting utilities to support distance sorting

## Quick Integration

### 1. Add Location Control to MeetingFinderApp

```vue
<!-- In MeetingFinderAppRefactored.vue -->
<template>
  <div class="meeting-finder-app">
    <!-- Search and Filters Section -->
    <div
      class="bg-gradient-to-br from-teal-50 via-blue-50 to-white rounded-lg shadow-lg border border-teal-100/50 p-6 mb-8"
    >
      <h2 class="text-2xl font-bold text-teal-800 mb-6">Find Meetings</h2>

      <!-- Location Control -->
      <LocationControl
        class="mb-6"
        @location-change="handleLocationChange"
        @sort-by-distance="handleSortByDistance"
      />

      <!-- Existing components... -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import LocationControl from '../LocationControl.vue';
import type { Coordinates } from '../../utils/DistanceCalculator';

// Add location state
const userLocation = ref<Coordinates | null>(null);

// Handle location changes
const handleLocationChange = (coordinates: Coordinates | null) => {
  userLocation.value = coordinates;
  // Optionally re-sort meetings if distance sorting is active
  if (meetingFinder.sorting.sortBy.value === 'distance') {
    meetingFinder.handleSort('distance');
  }
};

// Handle distance sorting request
const handleSortByDistance = () => {
  meetingFinder.sorting.sortBy.value = 'distance';
  meetingFinder.handleSort('distance');
};
</script>
```

### 2. Update MeetingSortDropdown

```vue
<!-- Pass location access status to sort dropdown -->
<MeetingSortDropdown
  v-model:sort-by="meetingFinder.sorting.sortBy.value"
  :has-location-access="userLocation !== null"
  @sort-change="handleSort"
/>
```

### 3. Update Sort Handler

```typescript
// In your meeting finder composable or component
const handleSort = (sortBy: 'day' | 'time' | 'name' | 'distance') => {
  // Pass user location to sorting service when distance sorting
  if (sortBy === 'distance' && userLocation.value) {
    meetingFinder.sorting.sortMeetings(
      meetingFinder.filteredMeetings.value,
      { id: sortBy, label: 'Distance', direction: 'asc' },
      userLocation.value
    );
  } else {
    // Regular sorting
    meetingFinder.handleSort(sortBy);
  }
};
```

## Detailed Component Usage

### LocationControl Component

The `LocationControl` component provides a complete UI for managing user location:

```vue
<LocationControl
  :show-distance-info="true"
  @location-change="handleLocationChange"
  @sort-by-distance="handleSortByDistance"
/>
```

**Props:**

- `showDistanceInfo` (boolean, optional) - Show distance sorting info when location is active

**Events:**

- `location-change` - Emitted when user location changes or is disabled
- `sort-by-distance` - Emitted when user clicks "Sort by distance" button

### useGeolocation Composable

For custom implementations, use the `useGeolocation` composable directly:

```vue
<script setup lang="ts">
import { useGeolocation } from '../composables/useGeolocation';

const {
  isLoading,
  location,
  error,
  hasLocationAccess,
  coordinates,
  requestLocation,
  clearLocation,
} = useGeolocation();

// Request location with custom options
const enableLocation = async () => {
  await requestLocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 300000, // 5 minutes
  });
};
</script>
```

### Distance Calculation Utilities

Use the `DistanceCalculator` for custom distance operations:

```typescript
import { DistanceCalculator } from '../utils/DistanceCalculator';

// Calculate distance between two points
const distance = DistanceCalculator.calculateDistance(
  { latitude: 40.7128, longitude: -74.0060 }, // New York
  { latitude: 34.0522, longitude: -118.2437 }  // Los Angeles
);

console.log(\`Distance: \${distance.distanceKm} km\`);

// Sort meetings by distance
const sortedMeetings = DistanceCalculator.sortByDistance(
  meetings,
  userLocation,
  true // ascending order
);

// Filter meetings within radius
const nearbyMeetings = DistanceCalculator.filterByRadius(
  meetings,
  userLocation,
  10 // 10km radius
);
```

## Error Handling

The location services include comprehensive error handling:

```typescript
import { useGeolocation } from '../composables/useGeolocation';

const { error, requestLocation } = useGeolocation();

const handleLocationRequest = async () => {
  const success = await requestLocation();

  if (!success && error.value) {
    switch (error.value.type) {
      case 'PERMISSION_DENIED':
        // Show user instruction to enable location in browser
        break;
      case 'POSITION_UNAVAILABLE':
        // Location service is unavailable
        break;
      case 'TIMEOUT':
        // Request timed out, suggest trying again
        break;
      case 'NOT_SUPPORTED':
        // Browser doesn't support geolocation
        break;
    }
  }
};
```

## Meeting Data Requirements

For distance sorting to work, meetings need coordinate information. The system will:

1. First try to extract coordinates from `googleMapsUrl`
2. Fall back to regular sorting if no coordinates are available

To improve functionality, consider:

```typescript
// Add coordinate geocoding for addresses
const geocodeAddress = async (address: string) => {
  // Use a geocoding service to convert address to coordinates
  // Return { latitude, longitude } or null
};

// Enhance meeting data with coordinates
const enhanceMeetingWithCoordinates = (meeting: Meeting) => {
  if (meeting.locationInfo?.venue?.address) {
    // Geocode the address and store coordinates
  }
};
```

## Privacy Considerations

- Location access requires explicit user permission
- Location data is not stored permanently by default
- Users can easily disable location access
- Clear messaging about why location is requested
- Graceful fallbacks when location is unavailable

## Browser Compatibility

The location services work in all modern browsers that support:

- Geolocation API (widely supported)
- Permissions API (for better UX, has fallbacks)

## Performance Optimization

- Location requests are cached for 5 minutes by default
- Distance calculations use efficient Haversine formula
- Sorting includes intelligent fallbacks for meetings without coordinates

## Testing

Test the location features by:

1. Enabling location access and verifying distance sorting works
2. Denying location access and confirming graceful fallback
3. Testing with disabled location services
4. Verifying behavior on different devices and browsers

## Future Enhancements

Consider these future improvements:

1. **Address Geocoding** - Convert meeting addresses to coordinates
2. **Map Integration** - Enhanced map view with user location
3. **Radius Filtering** - Filter meetings within specific distance
4. **Location History** - Remember frequently used locations
5. **Offline Support** - Cache location data for offline use

## Security Notes

- Always use HTTPS for geolocation (required by browsers)
- Validate coordinate data before processing
- Consider rate limiting for location requests
- Implement proper error boundaries

This integration provides a solid foundation for location-based meeting discovery while maintaining user privacy and providing excellent user experience.
