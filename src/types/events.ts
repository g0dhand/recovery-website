// Client-side compatible type definitions for events
// These types mirror the content config but don't depend on astro:content

export type EventCategory =
  | 'area-11-meeting'
  | 'district-meeting'
  | 'workshop'
  | 'speaker-series'
  | 'fellowship-event'
  | 'service-event'
  | 'convention'
  | 'other';

export type EventStatus = 'draft' | 'published' | 'cancelled' | 'postponed';

export type ExternalSource =
  | 'contentful'
  | 'strapi'
  | 'airtable'
  | 'google-calendar'
  | 'eventbrite'
  | 'manual';

export type EventAudience =
  | 'newcomers'
  | 'young-people'
  | 'women'
  | 'men'
  | 'lgbtq'
  | 'spanish-speaking'
  | 'all';

export interface EventLocation {
  type: 'in-person' | 'online' | 'hybrid';
  name: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  onlineDetails?: {
    platform?: string;
    url?: string;
    meetingId?: string;
    password?: string;
  };
}

export interface EventCost {
  amount: number;
  currency: string;
  description?: string;
}

export interface EventRecurringPattern {
  frequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  daysOfWeek?: number[];
  dayOfMonth?: number;
  weekOfMonth?: number;
  endDate?: Date;
  exceptions: Date[];
}

export interface EventOrganizer {
  name: string;
  email?: string;
  phone?: string;
  organization?: string;
}

export interface EventFeaturedImage {
  src: string;
  alt: string;
  credit?: string;
}

export interface EventAttachment {
  name: string;
  url: string;
  type: 'pdf' | 'doc' | 'image' | 'video' | 'audio' | 'other';
}

export interface EventSEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords: string[];
}

export interface Event {
  // Basic information
  title: string;
  description: string;
  summary?: string;

  // Dates and timing
  startDate: Date;
  endDate?: Date;
  timezone: string;
  allDay: boolean;

  // Location
  location: EventLocation;

  // Categorization and metadata
  category: EventCategory;
  tags: string[];
  targetAudience: EventAudience[];

  // Registration and capacity
  registrationRequired: boolean;
  registrationUrl?: string;
  registrationDeadline?: Date;
  maxAttendees?: number;
  cost: EventCost;

  // Recurring event information
  isRecurring: boolean;
  recurringPattern?: EventRecurringPattern;

  // Organization and contact
  organizer?: EventOrganizer;

  // Content and media
  featured: boolean;
  featuredImage?: EventFeaturedImage;
  attachments: EventAttachment[];

  // External integration fields
  externalId?: string;
  externalSource: ExternalSource;
  lastSync?: Date;
  syncMetadata?: Record<string, unknown>;

  // iCal and export information
  uid: string;
  url?: string;

  // Status and publishing
  status: EventStatus;
  publishDate?: Date;
  lastModified?: Date;

  // SEO and discoverability
  seo?: EventSEO;

  // Additional properties added by Astro
  slug?: string;
}
