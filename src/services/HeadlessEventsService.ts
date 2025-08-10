// Headless Events Service - loads from JSON data
import eventsData from '../content/events/eventsData.json';
import type { Event, EventCategory } from '../types/Events';

export class EventsService {
  private static instance: EventsService;
  private eventsCache: Event[] = [];
  private cacheInitialized = false;

  static getInstance(): EventsService {
    if (!EventsService.instance) {
      EventsService.instance = new EventsService();
    }
    return EventsService.instance;
  }

  // Initialize and transform data
  private initializeEvents(): Event[] {
    if (this.cacheInitialized) {
      return this.eventsCache;
    }

    // Transform JSON data to Event objects with proper Date types
    this.eventsCache = eventsData.events.map((event) => ({
      ...event,
      startDate: new Date(event.startDate),
      endDate: event.endDate ? new Date(event.endDate) : undefined,
    })) as Event[];

    this.cacheInitialized = true;
    return this.eventsCache;
  }

  // Core data retrieval methods
  getAllEvents(): Event[] {
    return this.initializeEvents().filter(
      (event) => event.status === 'published'
    );
  }

  getEventBySlug(slug: string): Event | null {
    const events = this.getAllEvents();
    return events.find((event) => event.slug === slug) || null;
  }

  getEventById(uid: string): Event | null {
    const events = this.getAllEvents();
    return events.find((event) => event.uid === uid) || null;
  }

  // Filtering and querying methods
  getEventsByCategory(category: EventCategory): Event[] {
    const events = this.getAllEvents();
    return events.filter((event) => event.category === category);
  }

  getEventsByDateRange(startDate: Date, endDate: Date): Event[] {
    const events = this.getAllEvents();
    return events.filter(
      (event) => event.startDate >= startDate && event.startDate <= endDate
    );
  }

  getFeaturedEvents(): Event[] {
    const events = this.getAllEvents();
    return events.filter((event) => event.featured);
  }

  getUpcomingEvents(limit?: number): Event[] {
    const now = new Date();
    const events = this.getAllEvents();
    const upcoming = events
      .filter((event) => event.startDate >= now)
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
    return limit ? upcoming.slice(0, limit) : upcoming;
  }

  getEventsByTag(tag: string): Event[] {
    const events = this.getAllEvents();
    return events.filter((event) => event.tags.includes(tag));
  }

  getEventsByAudience(audience: string): Event[] {
    const events = this.getAllEvents();
    return events.filter(
      (event) =>
        event.targetAudience.includes(audience as any) ||
        event.targetAudience.includes('all')
    );
  }

  // Search functionality
  searchEvents(query: string): Event[] {
    const events = this.getAllEvents();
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
  getEventsForMonth(year: number, month: number): Event[] {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    return this.getEventsByDateRange(startDate, endDate);
  }

  getEventsForWeek(date: Date): Event[] {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    return this.getEventsByDateRange(startOfWeek, endOfWeek);
  }
}

// Convenience functions for use in components
export const eventsService = EventsService.getInstance();

// Helper functions for common operations
export function getUpcomingEvents(limit = 10): Event[] {
  return eventsService.getUpcomingEvents(limit);
}

export function getFeaturedEvents(): Event[] {
  return eventsService.getFeaturedEvents();
}

export function getEventsByCategory(category: EventCategory): Event[] {
  return eventsService.getEventsByCategory(category);
}

export function searchEvents(query: string): Event[] {
  return eventsService.searchEvents(query);
}

export function getEventForPage(slug: string): Event | null {
  return eventsService.getEventBySlug(slug);
}

export function getAllEvents(): Event[] {
  return eventsService.getAllEvents();
}
