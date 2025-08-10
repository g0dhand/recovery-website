import type { Event } from '../types/Events';

/**
 * Universal iCalendar Exporter
 * Handles both browser and server-side rendering environments
 * Note: Some methods are browser-only and will not work in SSR
 */

// iCalendar/ICS export utilities for cross-platform calendar compatibility
export class ICalendarExporter {
  private static formatDate(date: Date): string {
    // Format as YYYYMMDDTHHMMSSZ (UTC format)
    const utcDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return utcDate
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');
  }

  private static formatLocalDate(date: Date): string {
    // Format as YYYYMMDDTHHMMSS (local time)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}${month}${day}T${hours}${minutes}${seconds}`;
  }

  private static escapeText(text: string): string {
    // Escape special characters for iCal format
    return text
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '');
  }

  private static foldLine(line: string): string {
    // iCal spec requires lines to be folded at 75 characters
    if (line.length <= 75) return line;

    const folded = [];
    let start = 0;

    while (start < line.length) {
      if (start === 0) {
        folded.push(line.substring(0, 75));
        start = 75;
      } else {
        folded.push(' ' + line.substring(start, start + 74));
        start += 74;
      }
    }

    return folded.join('\r\n');
  }

  static generateICS(event: Event): string {
    const lines: string[] = [];

    // iCalendar header
    lines.push('BEGIN:VCALENDAR');
    lines.push('VERSION:2.0');
    lines.push('PRODID:-//Connecticut AA Area 11//Recovery Events//EN');
    lines.push('CALSCALE:GREGORIAN');
    lines.push('METHOD:PUBLISH');

    // Event component
    lines.push('BEGIN:VEVENT');

    // Required properties
    lines.push(`UID:${event.uid}`);
    lines.push(`DTSTART:${this.formatDate(event.startDate)}`);

    if (event.endDate) {
      lines.push(`DTEND:${this.formatDate(event.endDate)}`);
    }

    lines.push(`SUMMARY:${this.escapeText(event.title)}`);
    lines.push(`DESCRIPTION:${this.escapeText(event.description)}`);

    // Location
    if (event.location) {
      const locationStr = [
        event.location.name,
        event.location.address,
        event.location.city,
        event.location.state,
        event.location.zipCode,
      ]
        .filter(Boolean)
        .join(', ');

      lines.push(`LOCATION:${this.escapeText(locationStr)}`);

      // Add geographic coordinates if available
      if (event.location.coordinates) {
        lines.push(
          `GEO:${event.location.coordinates.lat};${event.location.coordinates.lng}`
        );
      }
    }

    // Categories and status
    lines.push(`CATEGORIES:${this.escapeText(event.category.toUpperCase())}`);
    lines.push(
      `STATUS:${event.status === 'published' ? 'CONFIRMED' : 'TENTATIVE'}`
    );

    // URL if available
    if (event.url) {
      lines.push(`URL:${event.url}`);
    }

    // Contact information
    if (event.organizer?.email) {
      lines.push(`ORGANIZER:MAILTO:${event.organizer.email}`);
    }

    if (event.organizer?.phone) {
      lines.push(`CONTACT:${this.escapeText(event.organizer.phone)}`);
    }

    // Creation and modification timestamps
    const now = new Date();
    lines.push(`DTSTAMP:${this.formatDate(now)}`);
    lines.push(`CREATED:${this.formatDate(event.publishDate || now)}`);
    lines.push(`LAST-MODIFIED:${this.formatDate(event.lastModified || now)}`); // Recurring events
    if (event.isRecurring && event.recurringPattern) {
      const rrule = this.buildRRule(event.recurringPattern);
      if (rrule) {
        lines.push(`RRULE:${rrule}`);
      }

      // Add exceptions if any
      if (event.recurringPattern.exceptions) {
        for (const exception of event.recurringPattern.exceptions) {
          lines.push(`EXDATE:${this.formatDate(exception)}`);
        }
      }
    }

    lines.push('END:VEVENT');
    lines.push('END:VCALENDAR');

    // Fold long lines and join with CRLF
    return lines.map((line) => this.foldLine(line)).join('\r\n');
  }

  static generateICSForMultiple(events: Event[]): string {
    const lines: string[] = [];

    // iCalendar header
    lines.push('BEGIN:VCALENDAR');
    lines.push('VERSION:2.0');
    lines.push('PRODID:-//Connecticut AA Area 11//Recovery Events//EN');
    lines.push('CALSCALE:GREGORIAN');
    lines.push('METHOD:PUBLISH');
    lines.push(`X-WR-CALNAME:AA Area 11 Events`);
    lines.push(`X-WR-CALDESC:Alcoholics Anonymous Connecticut Area 11 Events`);

    // Add each event
    for (const event of events) {
      const eventICS = this.generateICS(event);
      // Extract just the VEVENT part (remove VCALENDAR wrapper)
      const eventLines = eventICS.split('\r\n');
      const startIndex = eventLines.findIndex(
        (line) => line === 'BEGIN:VEVENT'
      );
      const endIndex = eventLines.findIndex((line) => line === 'END:VEVENT');

      if (startIndex !== -1 && endIndex !== -1) {
        lines.push(...eventLines.slice(startIndex, endIndex + 1));
      }
    }

    lines.push('END:VCALENDAR');

    return lines.map((line) => this.foldLine(line)).join('\r\n');
  }

  private static buildRRule(pattern: any): string | null {
    if (!pattern) return null;

    const parts: string[] = [];

    // Frequency
    switch (pattern.frequency) {
      case 'daily':
        parts.push('FREQ=DAILY');
        break;
      case 'weekly':
        parts.push('FREQ=WEEKLY');
        break;
      case 'monthly':
        parts.push('FREQ=MONTHLY');
        break;
      case 'yearly':
        parts.push('FREQ=YEARLY');
        break;
      default:
        return null;
    }

    // Interval
    if (pattern.interval && pattern.interval > 1) {
      parts.push(`INTERVAL=${pattern.interval}`);
    }

    // End date or count
    if (pattern.endDate) {
      parts.push(`UNTIL=${this.formatDate(pattern.endDate)}`);
    } else if (pattern.count) {
      parts.push(`COUNT=${pattern.count}`);
    }

    // Days of week for weekly recurrence
    if (pattern.frequency === 'weekly' && pattern.daysOfWeek) {
      const dayMap: Record<string, string> = {
        sunday: 'SU',
        monday: 'MO',
        tuesday: 'TU',
        wednesday: 'WE',
        thursday: 'TH',
        friday: 'FR',
        saturday: 'SA',
      };

      const days = pattern.daysOfWeek
        .map((day: string) => dayMap[day])
        .filter(Boolean);
      if (days.length > 0) {
        parts.push(`BYDAY=${days.join(',')}`);
      }
    }

    return parts.join(';');
  }

  // Generate download response for browsers
  static createDownloadResponse(
    icsContent: string,
    filename: string
  ): globalThis.Response | null {
    // Check if we're in a browser environment
    if (typeof globalThis.Response === 'undefined') {
      return null;
    }

    // Check if Blob is available
    if (typeof globalThis.Blob === 'undefined') {
      return null;
    }

    const blob = new globalThis.Blob([icsContent], {
      type: 'text/calendar;charset=utf-8',
    });

    return new globalThis.Response(blob, {
      headers: {
        'Content-Type': 'text/calendar;charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}.ics"`,
        'Cache-Control': 'no-cache',
      },
    });
  }
}

// Utility functions for common use cases
export function downloadEventAsICS(event: Event): void {
  // Check browser environment
  if (
    typeof window === 'undefined' ||
    typeof globalThis.Blob === 'undefined' ||
    typeof globalThis.URL === 'undefined'
  ) {
    return;
  }

  const icsContent = ICalendarExporter.generateICS(event);
  const filename = `${event.slug || event.title.replace(/\s+/g, '-').toLowerCase()}`;

  // Create download link
  const blob = new globalThis.Blob([icsContent], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = globalThis.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  globalThis.URL.revokeObjectURL(url);
}

export function downloadEventsAsICS(
  events: Event[],
  filename = 'aa-area11-events'
): void {
  // Check browser environment
  if (
    typeof window === 'undefined' ||
    typeof globalThis.Blob === 'undefined' ||
    typeof globalThis.URL === 'undefined'
  ) {
    return;
  }

  const icsContent = ICalendarExporter.generateICSForMultiple(events);

  // Create download link
  const blob = new globalThis.Blob([icsContent], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = globalThis.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  globalThis.URL.revokeObjectURL(url);
}

// Apple Calendar specific optimizations
export function generateAppleCalendarLink(event: Event): string {
  // Apple Calendar can import ICS files via data URLs
  const icsContent = ICalendarExporter.generateICS(event);
  const encoded = encodeURIComponent(icsContent);
  return `data:text/calendar;charset=utf8,${encoded}`;
}

// Google Calendar integration
export function generateGoogleCalendarLink(event: Event): string {
  // Check if URLSearchParams is available
  if (typeof globalThis.URLSearchParams === 'undefined') {
    return '';
  }

  const startDate = event.startDate
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
  const endDate = event.endDate
    ? event.endDate
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}Z$/, 'Z')
    : startDate;

  const params = new globalThis.URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${startDate}/${endDate}`,
    details: event.description,
    location: `${event.location.name}${event.location.address ? ', ' + event.location.address : ''}`,
    sf: 'true',
    output: 'xml',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Outlook integration
export function generateOutlookLink(event: Event): string {
  // Check if URLSearchParams is available
  if (typeof globalThis.URLSearchParams === 'undefined') {
    return '';
  }

  const startDate = event.startDate.toISOString();
  const endDate = event.endDate ? event.endDate.toISOString() : startDate;

  const params = new globalThis.URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: event.title,
    startdt: startDate,
    enddt: endDate,
    body: event.description,
    location: `${event.location.name}${event.location.address ? ', ' + event.location.address : ''}`,
  });

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}
