import { defineCollection, z } from 'astro:content';

// Core event schema - designed for headless architecture
const eventSchema = z.object({
  // Basic event information
  title: z.string(),
  description: z.string(),
  summary: z.string().optional(), // Short description for cards/lists

  // Date/Time information
  startDate: z.date(),
  endDate: z.date().optional(),
  timezone: z.string().default('America/New_York'),
  allDay: z.boolean().default(false),

  // Location information (flexible for in-person, online, hybrid)
  location: z.object({
    type: z.enum(['in-person', 'online', 'hybrid']),
    name: z.string(),
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zipCode: z.string().optional(),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .optional(),
    onlineDetails: z
      .object({
        platform: z.string().optional(), // Zoom, Teams, etc.
        url: z.string().url().optional(),
        meetingId: z.string().optional(),
        password: z.string().optional(),
      })
      .optional(),
  }),

  // Categorization and metadata
  category: z.enum([
    'area-11-meeting',
    'district-meeting',
    'workshop',
    'speaker-series',
    'fellowship-event',
    'service-event',
    'convention',
    'other',
  ]),
  tags: z.array(z.string()).default([]),
  targetAudience: z
    .array(
      z.enum([
        'newcomers',
        'young-people',
        'women',
        'men',
        'lgbtq',
        'spanish-speaking',
        'all',
      ])
    )
    .default(['all']),

  // Registration and capacity
  registrationRequired: z.boolean().default(false),
  registrationUrl: z.string().url().optional(),
  registrationDeadline: z.date().optional(),
  maxAttendees: z.number().optional(),
  cost: z
    .object({
      amount: z.number().default(0),
      currency: z.string().default('USD'),
      description: z.string().optional(), // "Suggested donation", "Free will offering"
    })
    .default({ amount: 0, currency: 'USD' }),

  // Recurring event information
  isRecurring: z.boolean().default(false),
  recurringPattern: z
    .object({
      frequency: z.enum(['daily', 'weekly', 'monthly', 'yearly']).optional(),
      interval: z.number().default(1), // Every X weeks/months
      daysOfWeek: z.array(z.number()).optional(), // 0-6 (Sunday-Saturday)
      dayOfMonth: z.number().optional(), // 1-31
      weekOfMonth: z.number().optional(), // 1-4, -1 (last)
      endDate: z.date().optional(),
      exceptions: z.array(z.date()).default([]), // Dates to skip
    })
    .optional(),

  // Organization and contact
  organizer: z
    .object({
      name: z.string(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      organization: z.string().optional(),
    })
    .optional(),

  // Content and media
  featured: z.boolean().default(false),
  featuredImage: z
    .object({
      src: z.string(),
      alt: z.string(),
      credit: z.string().optional(),
    })
    .optional(),
  attachments: z
    .array(
      z.object({
        name: z.string(),
        url: z.string().url(),
        type: z.enum(['pdf', 'doc', 'image', 'video', 'audio', 'other']),
      })
    )
    .default([]),

  // External integration fields (for headless architecture)
  externalId: z.string().optional(), // ID from external system
  externalSource: z
    .enum([
      'contentful',
      'strapi',
      'airtable',
      'google-calendar',
      'eventbrite',
      'manual',
    ])
    .default('manual'),
  lastSync: z.date().optional(),
  syncMetadata: z.record(z.any()).optional(), // Flexible metadata for external systems

  // iCal and export information
  uid: z.string(), // Unique identifier for calendar exports
  url: z.string().url().optional(), // Canonical URL for this event

  // Status and publishing
  status: z
    .enum(['draft', 'published', 'cancelled', 'postponed'])
    .default('published'),
  publishDate: z.date().optional(),
  lastModified: z.date().optional(),

  // SEO and discoverability
  seo: z
    .object({
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      keywords: z.array(z.string()).default([]),
    })
    .optional(),
});

export const collections = {
  // All collections now use headless JSON approach
  // No content collections defined to avoid auto-generation warnings
};

// Export types for use in components
export type Event = z.infer<typeof eventSchema>;
export type EventLocation = Event['location'];
export type EventCategory = Event['category'];
export type EventStatus = Event['status'];
export type ExternalSource = Event['externalSource'];
