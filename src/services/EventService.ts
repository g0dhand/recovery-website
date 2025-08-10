import { getCollection } from 'astro:content';
import type { Event, EventCategory, ExternalSource } from '../types/Events';
import type { CollectionEntry } from 'astro:content';

// Extended Event type that includes slug for internal use
export type EventWithSlug = Event & {
  slug: string;
  url: string;
};

// Main event service - headless architecture for data abstraction
export class EventService {
  private static instance: EventService;
  private eventsCache: Map<string, EventWithSlug> = new Map();
  private lastCacheUpdate: Date | null = null;
  private cacheExpiry = 5 * 60 * 1000; // 5 minutes

  static getInstance(): EventService {
    if (!EventService.instance) {
      EventService.instance = new EventService();
    }
    return EventService.instance;
  }

  // Core data retrieval methods
  async getAllEvents(): Promise<EventWithSlug[]> {
    const events = await getCollection('events');
    return events
      .filter(
        (event: CollectionEntry<'events'>) => event.data.status === 'published'
      )
      .map(
        (event: CollectionEntry<'events'>): EventWithSlug => ({
          ...event.data,
          slug: event.id,
          url: `/events/${event.id}`,
        })
      )
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  }

  async getEventBySlug(slug: string): Promise<EventWithSlug | null> {
    const events = await this.getAllEvents();
    return events.find((event) => event.slug === slug) || null;
  }

  async getEventById(uid: string): Promise<EventWithSlug | null> {
    const events = await this.getAllEvents();
    return events.find((event) => event.uid === uid) || null;
  }

  // Filtering and querying methods
  async getEventsByCategory(category: EventCategory): Promise<EventWithSlug[]> {
    const events = await this.getAllEvents();
    return events.filter((event) => event.category === category);
  }

  async getEventsByDateRange(
    startDate: Date,
    endDate: Date
  ): Promise<EventWithSlug[]> {
    const events = await this.getAllEvents();
    return events.filter(
      (event) => event.startDate >= startDate && event.startDate <= endDate
    );
  }

  async getFeaturedEvents(): Promise<EventWithSlug[]> {
    const events = await this.getAllEvents();
    return events.filter((event) => event.featured);
  }

  async getUpcomingEvents(limit?: number): Promise<EventWithSlug[]> {
    const now = new Date();
    const events = await this.getAllEvents();
    const upcoming = events.filter((event) => event.startDate >= now);
    return limit ? upcoming.slice(0, limit) : upcoming;
  }

  async getEventsByTag(tag: string): Promise<EventWithSlug[]> {
    const events = await this.getAllEvents();
    return events.filter((event) => event.tags.includes(tag));
  }

  async getEventsByAudience(audience: string): Promise<EventWithSlug[]> {
    const events = await this.getAllEvents();
    return events.filter(
      (event) =>
        event.targetAudience.includes(audience as Event['targetAudience'][0]) ||
        event.targetAudience.includes('all')
    );
  }

  // Search functionality
  async searchEvents(query: string): Promise<EventWithSlug[]> {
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

  // Calendar-specific methods
  async getEventsForMonth(
    year: number,
    month: number
  ): Promise<EventWithSlug[]> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    return this.getEventsByDateRange(startDate, endDate);
  }

  async getEventsForWeek(date: Date): Promise<EventWithSlug[]> {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    return this.getEventsByDateRange(startOfWeek, endOfWeek);
  }

  // Recurring events processing
  async getRecurringEventInstances(
    event: EventWithSlug,
    startDate: Date,
    endDate: Date
  ): Promise<EventWithSlug[]> {
    if (!event.isRecurring || !event.recurringPattern) {
      return [];
    }

    const instances: EventWithSlug[] = [];
    const pattern = event.recurringPattern;
    const eventDuration = event.endDate
      ? event.endDate.getTime() - event.startDate.getTime()
      : 60 * 60 * 1000; // Default 1 hour

    // Generate recurring instances based on pattern
    const currentDate = new Date(event.startDate);
    let instanceCount = 0;
    const maxInstances = 100; // Safety limit

    while (currentDate <= endDate && instanceCount < maxInstances) {
      if (
        currentDate >= startDate &&
        !pattern.exceptions?.some(
          (exception) => exception.toDateString() === currentDate.toDateString()
        )
      ) {
        const instanceEndDate = new Date(currentDate.getTime() + eventDuration);

        instances.push({
          ...event,
          startDate: new Date(currentDate),
          endDate: instanceEndDate,
          uid: `${event.uid}-${currentDate.toISOString().split('T')[0]}`,
        });
      }

      // Calculate next occurrence
      switch (pattern.frequency) {
        case 'daily':
          currentDate.setDate(currentDate.getDate() + pattern.interval);
          break;
        case 'weekly':
          currentDate.setDate(currentDate.getDate() + pattern.interval * 7);
          break;
        case 'monthly':
          currentDate.setMonth(currentDate.getMonth() + pattern.interval);
          break;
        case 'yearly':
          currentDate.setFullYear(currentDate.getFullYear() + pattern.interval);
          break;
      }

      instanceCount++;
    }

    return instances;
  }

  // External data integration methods (for headless architecture)
  async syncFromExternalSource(source: ExternalSource): Promise<void> {
    // This method will be implemented to sync from external sources
    // Implementation will depend on the external source
    // Temporary placeholder for future implementation
    void source; // Acknowledge the parameter to avoid unused warning
  }

  async mergeExternalEvents(
    externalEvents: Partial<Event>[]
  ): Promise<EventWithSlug[]> {
    const localEvents = await this.getAllEvents();
    const merged: EventWithSlug[] = [];

    // Merge logic: external events with externalId take precedence
    for (const externalEvent of externalEvents) {
      if (externalEvent.externalId) {
        const existingEvent = localEvents.find(
          (local) => local.externalId === externalEvent.externalId
        );

        if (existingEvent) {
          // Update existing event with external data
          merged.push({ ...existingEvent, ...externalEvent } as EventWithSlug);
        } else {
          // Add new external event
          merged.push(externalEvent as EventWithSlug);
        }
      }
    }

    // Add local events that don't have external counterparts
    const localOnlyEvents = localEvents.filter(
      (local) =>
        !local.externalId ||
        !externalEvents.some((ext) => ext.externalId === local.externalId)
    );

    merged.push(...localOnlyEvents);

    return merged.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  }

  // Utility methods
  formatEventForExport(event: EventWithSlug): Record<string, unknown> {
    return {
      title: event.title,
      start: event.startDate.toISOString(),
      end: event.endDate?.toISOString() || event.startDate.toISOString(),
      description: event.description,
      location: `${event.location.name}${event.location.address ? ', ' + event.location.address : ''}`,
      url: event.url,
      category: event.category,
      uid: event.uid,
    };
  }

  async getEventStats(): Promise<{
    total: number;
    byCategory: Record<EventCategory, number>;
    bySource: Record<ExternalSource, number>;
    upcoming: number;
  }> {
    const events = await this.getAllEvents();
    const now = new Date();

    const stats = {
      total: events.length,
      byCategory: {} as Record<EventCategory, number>,
      bySource: {} as Record<ExternalSource, number>,
      upcoming: events.filter((event) => event.startDate >= now).length,
    };

    events.forEach((event) => {
      stats.byCategory[event.category] =
        (stats.byCategory[event.category] || 0) + 1;
      stats.bySource[event.externalSource] =
        (stats.bySource[event.externalSource] || 0) + 1;
    });

    return stats;
  }
}

// Convenience functions for use in components
export const eventService = EventService.getInstance();

// Helper functions for common operations
export async function getUpcomingEvents(limit = 10) {
  return eventService.getUpcomingEvents(limit);
}

export async function getFeaturedEvents() {
  return eventService.getFeaturedEvents();
}

export async function getEventsByCategory(category: EventCategory) {
  return eventService.getEventsByCategory(category);
}

export async function searchEvents(query: string) {
  return eventService.searchEvents(query);
}

export async function getEventForPage(slug: string) {
  return eventService.getEventBySlug(slug);
}
