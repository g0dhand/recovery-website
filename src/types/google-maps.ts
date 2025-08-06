// Google Maps API basic types for TypeScript
// Simplified type definitions to avoid conflicts

export interface GoogleMapsConfig {
  apiKey: string;
  libraries?: string[];
  version?: string;
}

export interface MapCoordinates {
  lat: number;
  lng: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

// Extend Meeting type to include coordinates
export interface MeetingWithCoordinates {
  coordinates?: MapCoordinates;
  googleMapsUrl?: string;
}

// Simple global declaration for Google Maps
declare global {
  interface Window {
    google: any;
    MarkerClusterer: unknown;
  }
}

export {};
