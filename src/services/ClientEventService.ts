// Client-side compatible event service
// This service provides event data for client-side components without using astro:content

import type { Event, EventCategory } from '../types/Events';

// Client-side compatible event service
export class ClientEventService {
  private static instance: ClientEventService;
  private eventsCache: Event[] = [];
  private lastCacheUpdate: Date | null = null;
  private cacheExpiry = 5 * 60 * 1000; // 5 minutes

  static getInstance(): ClientEventService {
    if (!ClientEventService.instance) {
      ClientEventService.instance = new ClientEventService();
    }
    return ClientEventService.instance;
  }

  // Core data retrieval methods
  async getAllEvents(): Promise<Event[]> {
    // Check cache first
    if (this.isCacheValid()) {
      return this.eventsCache;
    }

    try {
      // Load events from JSON data file
      const eventsData = await import('../content/events/eventsData.json');

      // Transform the data to match our client-side types
      this.eventsCache = eventsData.events.map((event: any) => ({
        ...event,
        startDate: new Date(event.startDate),
        endDate: event.endDate ? new Date(event.endDate) : undefined,
        publishDate: event.publishDate
          ? new Date(event.publishDate)
          : undefined,
        lastModified: event.lastModified
          ? new Date(event.lastModified)
          : undefined,
        registrationDeadline: event.registrationDeadline
          ? new Date(event.registrationDeadline)
          : undefined,
        lastSync: event.lastSync ? new Date(event.lastSync) : undefined,
      })) as Event[];

      this.lastCacheUpdate = new Date();
      return this.eventsCache;
    } catch (error) {
      console.error('Failed to load events from JSON:', error);

      // Return empty array as fallback
      return [];
    }
  }

  async getEventBySlug(slug: string): Promise<Event | null> {
    const events = await this.getAllEvents();
    return events.find((event) => event.slug === slug) || null;
  }

  async getEventById(uid: string): Promise<Event | null> {
    const events = await this.getAllEvents();
    return events.find((event) => event.uid === uid) || null;
  }

  // Filtering and querying methods
  async getEventsByCategory(category: EventCategory): Promise<Event[]> {
    const events = await this.getAllEvents();
    return events.filter((event) => event.category === category);
  }

  async getEventsByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
    const events = await this.getAllEvents();
    return events.filter(
      (event) => event.startDate >= startDate && event.startDate <= endDate
    );
  }

  async getFeaturedEvents(): Promise<Event[]> {
    const events = await this.getAllEvents();
    return events
      .filter((event) => event.featured)
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())
      .slice(0, 3);
  }

  async getUpcomingEvents(limit?: number): Promise<Event[]> {
    const now = new Date();
    const events = await this.getAllEvents();
    const upcoming = events.filter((event) => event.startDate >= now);
    return limit ? upcoming.slice(0, limit) : upcoming;
  }

  // Search functionality
  async searchEvents(query: string): Promise<Event[]> {
    const events = await this.getAllEvents();
    const searchTerm = query.toLowerCase();

    return events.filter(
      (event) =>
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.name.toLowerCase().includes(searchTerm) ||
        event.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  }

  // Utility methods
  private isCacheValid(): boolean {
    return (
      this.lastCacheUpdate !== null &&
      Date.now() - this.lastCacheUpdate.getTime() < this.cacheExpiry &&
      this.eventsCache.length > 0
    );
  }

  private getMockEvents(): Event[] {
    // Mock events for development/fallback
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return [
      {
        title: 'Area 11 Monthly Meeting',
        description:
          'Monthly business meeting for Connecticut Area 11 GSRs and members. All are welcome to attend and participate in Area business.',
        summary: 'Monthly Area 11 business meeting',
        startDate: nextWeek,
        endDate: new Date(nextWeek.getTime() + 2 * 60 * 60 * 1000), // 2 hours
        timezone: 'America/Chicago',
        allDay: false,
        location: {
          type: 'in-person',
          name: 'Alano Club of Austin',
          address: '2529 S Lamar Blvd',
          city: 'Austin',
          state: 'TX',
          zipCode: '78704',
        },
        category: 'area-11-meeting',
        tags: ['business', 'gsr', 'monthly'],
        targetAudience: ['all'],
        registrationRequired: false,
        cost: { amount: 0, currency: 'USD' },
        isRecurring: true,
        featured: false,
        attachments: [],
        externalSource: 'manual',
        uid: 'area-11-meeting-' + nextWeek.toISOString().split('T')[0],
        status: 'published',
        slug: 'area-11-monthly-meeting',
      },
      {
        title: 'Big Book Study Workshop',
        description:
          'Deep dive into the Big Book with experienced members. Learn about the history, context, and practical application of the AA program.',
        summary: 'Interactive Big Book study session',
        startDate: nextMonth,
        endDate: new Date(nextMonth.getTime() + 3 * 60 * 60 * 1000), // 3 hours
        timezone: 'America/Chicago',
        allDay: false,
        location: {
          type: 'hybrid',
          name: 'Triangle Club',
          address: '2601 E 2nd St',
          city: 'Austin',
          state: 'TX',
          zipCode: '78702',
          onlineDetails: {
            platform: 'Zoom',
            url: 'https://zoom.us/j/123456789',
            meetingId: '123 456 789',
          },
        },
        category: 'workshop',
        tags: ['big-book', 'study', 'literature'],
        targetAudience: ['all'],
        registrationRequired: true,
        registrationUrl: 'https://example.com/register',
        cost: {
          amount: 10,
          currency: 'USD',
          description: 'Suggested donation',
        },
        isRecurring: false,
        featured: true,
        attachments: [],
        externalSource: 'manual',
        uid: 'big-book-workshop-' + nextMonth.toISOString().split('T')[0],
        status: 'published',
        slug: 'big-book-study-workshop',
      },
    ];
  }
}

// Convenience functions for use in components
export const clientEventService = ClientEventService.getInstance();

// Helper functions for common operations
export async function getUpcomingEvents(limit = 10) {
  return clientEventService.getUpcomingEvents(limit);
}

export async function getFeaturedEvents() {
  return clientEventService.getFeaturedEvents();
}

export async function getEventsByCategory(category: EventCategory) {
  return clientEventService.getEventsByCategory(category);
}

export async function searchEvents(query: string) {
  return clientEventService.searchEvents(query);
}

export async function getEventForPage(slug: string) {
  return clientEventService.getEventBySlug(slug);
}
