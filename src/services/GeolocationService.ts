/**
 * GeolocationService - Handles user location detection and permissions
 * Provides a clean interface for accessing browser geolocation features
 */

export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface GeolocationError {
  code: number;
  message: string;
  type:
    | 'PERMISSION_DENIED'
    | 'POSITION_UNAVAILABLE'
    | 'TIMEOUT'
    | 'NOT_SUPPORTED';
}

export interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

// Define types since DOM types might not be available in all environments
interface GeolocationPositionOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

interface GeolocationPositionError {
  readonly PERMISSION_DENIED: number;
  readonly POSITION_UNAVAILABLE: number;
  readonly TIMEOUT: number;
  readonly code: number;
  readonly message: string;
}

export class GeolocationService {
  private currentLocation: UserLocation | null = null;

  private locationCallbacks: Set<(location: UserLocation | null) => void> =
    new Set();

  private errorCallbacks: Set<(error: GeolocationError) => void> = new Set();

  constructor() {
    this.checkSupport();
  }

  /**
   * Check if geolocation is supported by the browser
   */
  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'geolocation' in window.navigator;
  }

  /**
   * Check browser support and log warnings if not available
   */
  private checkSupport(): void {
    if (!this.isSupported()) {
      // eslint-disable-next-line no-console
      console.warn('Geolocation is not supported by this browser');
    }
  }

  /**
   * Get the current user location
   * @param options Geolocation options
   * @returns Promise that resolves to UserLocation or rejects with GeolocationError
   */
  async getCurrentLocation(
    options: GeolocationOptions = {}
  ): Promise<UserLocation> {
    if (!this.isSupported()) {
      throw this.createError('NOT_SUPPORTED', 'Geolocation is not supported');
    }

    const defaultOptions: GeolocationPositionOptions = {
      enableHighAccuracy: options.enableHighAccuracy ?? true,
      timeout: options.timeout ?? 15000, // 15 seconds - longer for better accuracy
      maximumAge: options.maximumAge ?? 60000, // 1 minute - shorter cache
    };

    return new Promise((resolve, reject) => {
      window.navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: UserLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          };

          this.currentLocation = location;
          this.notifyLocationCallbacks(location);
          resolve(location);
        },
        (error) => {
          // eslint-disable-next-line no-console
          console.error('❌ Location error:', {
            code: error.code,
            message: error.message,
            PERMISSION_DENIED: error.PERMISSION_DENIED,
            POSITION_UNAVAILABLE: error.POSITION_UNAVAILABLE,
            TIMEOUT: error.TIMEOUT,
          });

          const geolocationError = this.mapPositionError(error);
          this.notifyErrorCallbacks(geolocationError);
          reject(geolocationError);
        },
        defaultOptions
      );
    });
  }

  /**
   * Watch user location changes
   * @param callback Function to call when location changes
   * @param options Geolocation options
   * @returns Watch ID that can be used to clear the watch
   */
  public watchLocation(
    callback: (location: UserLocation) => void,
    options: GeolocationOptions = {}
  ): number | null {
    if (!this.isSupported()) {
      return null;
    }

    const defaultOptions: GeolocationPositionOptions = {
      enableHighAccuracy: options.enableHighAccuracy ?? true,
      timeout: options.timeout ?? 10000,
      maximumAge: options.maximumAge ?? 60000, // 1 minute for watching
    };

    return window.navigator.geolocation.watchPosition(
      (position) => {
        const location: UserLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        };

        this.currentLocation = location;
        this.notifyLocationCallbacks(location);
        callback(location);
      },
      (error) => {
        const geolocationError = this.mapPositionError(error);
        this.notifyErrorCallbacks(geolocationError);
      },
      defaultOptions
    );
  }

  /**
   * Clear location watching
   */
  public clearWatch(watchId: number): void {
    if (this.isSupported()) {
      window.navigator.geolocation.clearWatch(watchId);
    }
  }

  /**
   * Get the last known location (cached)
   */
  public getLastKnownLocation(): UserLocation | null {
    return this.currentLocation;
  }

  /**
   * Subscribe to location updates
   */
  public onLocationChange(
    callback: (location: UserLocation | null) => void
  ): () => void {
    this.locationCallbacks.add(callback);

    // Immediately call with current location if available
    if (this.currentLocation) {
      callback(this.currentLocation);
    }

    // Return unsubscribe function
    return () => {
      this.locationCallbacks.delete(callback);
    };
  }

  /**
   * Subscribe to location errors
   */
  public onError(callback: (error: GeolocationError) => void): () => void {
    this.errorCallbacks.add(callback);

    // Return unsubscribe function
    return () => {
      this.errorCallbacks.delete(callback);
    };
  }

  /**
   * Request permission for location access
   * Note: This is primarily for browsers that support the Permissions API
   */
  public async requestPermission(): Promise<'granted' | 'denied' | 'prompt'> {
    if (typeof window !== 'undefined' && 'permissions' in window.navigator) {
      try {
        const permission = await window.navigator.permissions.query({
          name: 'geolocation',
        });
        return permission.state;
      } catch (error) {
        // eslint-disable-next-line no-console
        console.warn('Could not query geolocation permission:', error);
      }
    }

    // Fallback: Try to get location to trigger permission prompt
    try {
      await this.getCurrentLocation({ timeout: 1000 });
      return 'granted';
    } catch (error) {
      const geolocationError = error as GeolocationError;
      if (geolocationError.type === 'PERMISSION_DENIED') {
        return 'denied';
      }
      return 'prompt';
    }
  }

  /**
   * Clear cached location data
   */
  public clearCache(): void {
    this.currentLocation = null;
    this.notifyLocationCallbacks(null);
  }

  /**
   * Map browser GeolocationPositionError to our custom error format
   */
  private mapPositionError(error: GeolocationPositionError): GeolocationError {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return this.createError(
          'PERMISSION_DENIED',
          'Location access denied by user'
        );
      case error.POSITION_UNAVAILABLE:
        return this.createError(
          'POSITION_UNAVAILABLE',
          'Location information unavailable'
        );
      case error.TIMEOUT:
        return this.createError('TIMEOUT', 'Location request timed out');
      default:
        return this.createError(
          'POSITION_UNAVAILABLE',
          error.message || 'Unknown location error'
        );
    }
  }

  /**
   * Create a standardized error object
   */
  private createError(
    type: GeolocationError['type'],
    message: string
  ): GeolocationError {
    return {
      code:
        type === 'PERMISSION_DENIED'
          ? 1
          : type === 'POSITION_UNAVAILABLE'
            ? 2
            : 3,
      message,
      type,
    };
  }

  /**
   * Notify all location change callbacks
   */
  private notifyLocationCallbacks(location: UserLocation | null): void {
    this.locationCallbacks.forEach((callback) => {
      try {
        callback(location);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error in location callback:', error);
      }
    });
  }

  /**
   * Notify all error callbacks
   */
  private notifyErrorCallbacks(error: GeolocationError): void {
    this.errorCallbacks.forEach((callback) => {
      try {
        callback(error);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error in error callback:', err);
      }
    });
  }
}

// Export a singleton instance
export const geolocationService = new GeolocationService();
