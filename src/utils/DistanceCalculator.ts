/**
 * DistanceCalculator - Utility for calculating distances between geographical points
 * Includes Haversine formula for great-circle distances and utility functions
 */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface DistanceResult {
  distanceKm: number;
  distanceMiles: number;
  distanceMeters: number;
}

export interface LocationWithDistance extends Coordinates {
  distance?: DistanceResult;
}

export class DistanceCalculator {
  // Earth's radius in kilometers
  private static readonly EARTH_RADIUS_KM = 6371;

  // Earth's radius in miles
  private static readonly EARTH_RADIUS_MILES = 3959;

  /**
   * Calculate the distance between two geographical points using the Haversine formula
   * @param point1 First coordinate point
   * @param point2 Second coordinate point
   * @returns Distance result with multiple units
   */
  public static calculateDistance(
    point1: Coordinates,
    point2: Coordinates
  ): DistanceResult {
    const distanceKm = this.haversineDistance(point1, point2);
    const distanceMiles = distanceKm * 0.621371;
    const distanceMeters = distanceKm * 1000;

    return {
      distanceKm: Math.round(distanceKm * 100) / 100, // Round to 2 decimal places
      distanceMiles: Math.round(distanceMiles * 100) / 100,
      distanceMeters: Math.round(distanceMeters),
    };
  }

  /**
   * Calculate distance using the Haversine formula
   * This gives great-circle distances between two points on Earth given their latitude and longitude
   * @param point1 First coordinate point
   * @param point2 Second coordinate point
   * @returns Distance in kilometers
   */
  private static haversineDistance(
    point1: Coordinates,
    point2: Coordinates
  ): number {
    const dLat = this.degreesToRadians(point2.latitude - point1.latitude);
    const dLon = this.degreesToRadians(point2.longitude - point1.longitude);

    const lat1Rad = this.degreesToRadians(point1.latitude);
    const lat2Rad = this.degreesToRadians(point2.latitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) *
        Math.sin(dLon / 2) *
        Math.cos(lat1Rad) *
        Math.cos(lat2Rad);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return this.EARTH_RADIUS_KM * c;
  }

  /**
   * Convert degrees to radians
   * @param degrees Angle in degrees
   * @returns Angle in radians
   */
  private static degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  /**
   * Sort an array of locations by their distance from a reference point
   * @param locations Array of locations with coordinates
   * @param referencePoint The point to calculate distances from
   * @param ascending Sort in ascending order (closest first) if true, descending if false
   * @returns Array of locations sorted by distance with distance information added
   */
  public static sortByDistance<T extends Coordinates>(
    locations: T[],
    referencePoint: Coordinates,
    ascending = true
  ): (T & LocationWithDistance)[] {
    const locationsWithDistance = locations.map((location) => ({
      ...location,
      distance: this.calculateDistance(referencePoint, location),
    }));

    return locationsWithDistance.sort((a, b) => {
      const distanceA = a.distance?.distanceKm ?? Infinity;
      const distanceB = b.distance?.distanceKm ?? Infinity;

      return ascending ? distanceA - distanceB : distanceB - distanceA;
    });
  }

  /**
   * Filter locations within a specified radius
   * @param locations Array of locations with coordinates
   * @param referencePoint The center point
   * @param radiusKm Radius in kilometers
   * @returns Filtered array of locations within the radius
   */
  public static filterByRadius<T extends Coordinates>(
    locations: T[],
    referencePoint: Coordinates,
    radiusKm: number
  ): (T & LocationWithDistance)[] {
    return locations
      .map((location) => ({
        ...location,
        distance: this.calculateDistance(referencePoint, location),
      }))
      .filter((location) => (location.distance?.distanceKm ?? 0) <= radiusKm);
  }

  /**
   * Find the closest location to a reference point
   * @param locations Array of locations with coordinates
   * @param referencePoint The point to find the closest location to
   * @returns The closest location with distance information, or null if no locations
   */
  public static findClosest<T extends Coordinates>(
    locations: T[],
    referencePoint: Coordinates
  ): (T & LocationWithDistance) | null {
    if (locations.length === 0) {
      return null;
    }

    const sorted = this.sortByDistance(locations, referencePoint, true);
    return sorted[0];
  }

  /**
   * Get distance ranges for grouping locations
   * @param locations Array of locations with coordinates
   * @param referencePoint The reference point
   * @returns Object with locations grouped by distance ranges
   */
  public static groupByDistanceRanges<T extends Coordinates>(
    locations: T[],
    referencePoint: Coordinates
  ): {
    nearby: (T & LocationWithDistance)[]; // 0-5 km
    close: (T & LocationWithDistance)[]; // 5-15 km
    moderate: (T & LocationWithDistance)[]; // 15-50 km
    far: (T & LocationWithDistance)[]; // 50+ km
  } {
    const locationsWithDistance = locations.map((location) => ({
      ...location,
      distance: this.calculateDistance(referencePoint, location),
    }));

    return {
      nearby: locationsWithDistance.filter(
        (loc) => (loc.distance?.distanceKm ?? 0) <= 5
      ),
      close: locationsWithDistance.filter(
        (loc) =>
          (loc.distance?.distanceKm ?? 0) > 5 &&
          (loc.distance?.distanceKm ?? 0) <= 15
      ),
      moderate: locationsWithDistance.filter(
        (loc) =>
          (loc.distance?.distanceKm ?? 0) > 15 &&
          (loc.distance?.distanceKm ?? 0) <= 50
      ),
      far: locationsWithDistance.filter(
        (loc) => (loc.distance?.distanceKm ?? 0) > 50
      ),
    };
  }

  /**
   * Format distance for display
   * @param distance Distance result object
   * @param unit Preferred unit for display
   * @param precision Number of decimal places
   * @returns Formatted distance string
   */
  public static formatDistance(
    distance: DistanceResult,
    unit: 'km' | 'miles' | 'auto' = 'auto',
    precision = 1
  ): string {
    let value: number;
    let unitLabel: string;

    switch (unit) {
      case 'km':
        value = distance.distanceKm;
        unitLabel = 'km';
        break;
      case 'miles':
        value = distance.distanceMiles;
        unitLabel = value === 1 ? 'mile' : 'miles';
        break;
      case 'auto':
      default:
        // Use miles for US, km for most other places
        // This is a simple heuristic - in a real app you might use browser locale
        const useMetric = true; // You can detect this from user preferences or locale
        if (useMetric) {
          value = distance.distanceKm;
          unitLabel = 'km';
        } else {
          value = distance.distanceMiles;
          unitLabel = value === 1 ? 'mile' : 'miles';
        }
        break;
    }

    // For very short distances, show meters instead
    if (unit === 'auto' && distance.distanceMeters < 1000) {
      return `${distance.distanceMeters}m`;
    }

    return `${value.toFixed(precision)} ${unitLabel}`;
  }

  /**
   * Check if coordinates are valid
   * @param coordinates Coordinates to validate
   * @returns True if coordinates are valid
   */
  public static isValidCoordinates(coordinates: Partial<Coordinates>): boolean {
    const { latitude, longitude } = coordinates;

    return (
      typeof latitude === 'number' &&
      typeof longitude === 'number' &&
      latitude >= -90 &&
      latitude <= 90 &&
      longitude >= -180 &&
      longitude <= 180 &&
      !Number.isNaN(latitude) &&
      !Number.isNaN(longitude)
    );
  }

  /**
   * Parse coordinates from a Google Maps URL
   * @param googleMapsUrl Google Maps URL
   * @returns Parsed coordinates or null if parsing fails
   */
  public static parseGoogleMapsUrl(googleMapsUrl: string): Coordinates | null {
    try {
      // Handle different Google Maps URL formats
      // Check if URL constructor is available (browser environment)
      if (typeof window === 'undefined' || !window.URL) {
        return null;
      }

      const url = new window.URL(googleMapsUrl);

      // Format: https://maps.google.com/?q=lat,lng
      const qParam = url.searchParams.get('q');
      if (qParam) {
        const coords = qParam
          .split(',')
          .map((coord) => parseFloat(coord.trim()));
        if (
          coords.length === 2 &&
          coords.every((coord) => !Number.isNaN(coord))
        ) {
          const [latitude, longitude] = coords;
          if (this.isValidCoordinates({ latitude, longitude })) {
            return { latitude, longitude };
          }
        }
      }

      // Format: https://www.google.com/maps/@lat,lng,zoom
      const pathMatch = url.pathname.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
      if (pathMatch) {
        const latitude = parseFloat(pathMatch[1]);
        const longitude = parseFloat(pathMatch[2]);
        if (this.isValidCoordinates({ latitude, longitude })) {
          return { latitude, longitude };
        }
      }

      return null;
    } catch {
      return null;
    }
  }
}

// Export convenience functions
export const {
  calculateDistance,
  sortByDistance,
  filterByRadius,
  findClosest,
  groupByDistanceRanges,
  formatDistance,
  isValidCoordinates,
  parseGoogleMapsUrl,
} = DistanceCalculator;
