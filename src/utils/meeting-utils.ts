import { MeetingType, Language, DayOfWeek } from '../types/meeting';
import { DistanceCalculator, type Coordinates } from './DistanceCalculator';
import type { Meeting, MeetingSearchFilters } from '../types/meeting';

// Helper functions for working with meeting data
export const getMeetingsByDay = (
  meetings: Meeting[],
  day: DayOfWeek
): Meeting[] => {
  return meetings.filter((meeting) => meeting.dayOfWeek === day);
};

export const getMeetingsByType = (
  meetings: Meeting[],
  type: MeetingType
): Meeting[] => {
  return meetings.filter((meeting) => meeting.meetingTypes.includes(type));
};

export const getOnlineMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.formats.online);
};

export const getInPersonMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.formats.inPerson);
};

export const getHybridMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.formats.hybrid);
};

export const getPhoneMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.formats.phone);
};

export const getMeetingsByLanguage = (
  meetings: Meeting[],
  language: Language
): Meeting[] => {
  return meetings.filter(
    (meeting) =>
      meeting.primaryLanguage === language ||
      meeting.additionalLanguages?.includes(language)
  );
};

export const getMeetingsByTimeRange = (
  meetings: Meeting[],
  startTime: string,
  endTime: string
): Meeting[] => {
  return meetings.filter((meeting) => {
    const meetingStart = meeting.time.startTime;
    return meetingStart >= startTime && meetingStart <= endTime;
  });
};

export const getNewcomerFriendlyMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.newcomerFriendly);
};

export const getMeetingsWithChildcare = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.childcare);
};

export const getActiveMeetings = (meetings: Meeting[]): Meeting[] => {
  return meetings.filter((meeting) => meeting.isActive);
};

export const getMeetingsByCity = (
  meetings: Meeting[],
  city: string
): Meeting[] => {
  return meetings.filter(
    (meeting) =>
      meeting.locationInfo?.venue?.address?.city?.toLowerCase() ===
      city.toLowerCase()
  );
};

export const getMeetingsByState = (
  meetings: Meeting[],
  state: string
): Meeting[] => {
  return meetings.filter(
    (meeting) =>
      meeting.locationInfo?.venue?.address?.state?.toLowerCase() ===
      state.toLowerCase()
  );
};

// Get coordinates from a meeting's location information
export const getMeetingCoordinates = (meeting: Meeting): Coordinates | null => {
  // Try to get coordinates from Google Maps URL if available
  if (meeting.locationInfo?.venue?.googleMapsUrl) {
    const coords = DistanceCalculator.parseGoogleMapsUrl(
      meeting.locationInfo.venue.googleMapsUrl
    );
    if (coords) {
      return coords;
    }
  }

  // In a real application, you would geocode the address here
  // For now, return null if we can't extract coordinates from the URL
  return null;
};

// Filter meetings by distance from user location
export const getMeetingsByDistance = (
  meetings: Meeting[],
  userLocation: Coordinates,
  maxDistanceKm: number
): Meeting[] => {
  return meetings.filter((meeting) => {
    const coords = getMeetingCoordinates(meeting);
    if (!coords) return false;

    const distance = DistanceCalculator.calculateDistance(userLocation, coords);
    return distance.distanceKm <= maxDistanceKm;
  });
};

// Get meetings with distance information
export const getMeetingsWithDistance = (
  meetings: Meeting[],
  userLocation: Coordinates
): Array<
  Meeting & {
    distance?: ReturnType<typeof DistanceCalculator.calculateDistance>;
  }
> => {
  return meetings.map((meeting) => {
    const coords = getMeetingCoordinates(meeting);
    const distance = coords
      ? DistanceCalculator.calculateDistance(userLocation, coords)
      : undefined;

    return {
      ...meeting,
      distance,
    };
  });
};

// Advanced search function that applies multiple filters
export const searchMeetings = (
  meetings: Meeting[],
  filters: MeetingSearchFilters
): Meeting[] => {
  let filteredMeetings = [...meetings];

  // Filter by active status
  if (filters.isActive !== undefined) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) => meeting.isActive === filters.isActive
    );
  }

  // Filter by days of week
  if (filters.dayOfWeek && filters.dayOfWeek.length > 0) {
    filteredMeetings = filteredMeetings.filter((meeting) =>
      filters.dayOfWeek?.includes(meeting.dayOfWeek)
    );
  }

  // Filter by meeting types
  if (filters.meetingTypes && filters.meetingTypes.length > 0) {
    filteredMeetings = filteredMeetings.filter((meeting) =>
      meeting.meetingTypes.some((type) => filters.meetingTypes?.includes(type))
    );
  }

  // Filter by languages
  if (filters.languages && filters.languages.length > 0) {
    filteredMeetings = filteredMeetings.filter((meeting) =>
      filters.languages?.some(
        (lang) =>
          meeting.primaryLanguage === lang ||
          meeting.additionalLanguages?.includes(lang)
      )
    );
  }

  // Filter by time range
  if (filters.timeRange) {
    filteredMeetings = filteredMeetings.filter((meeting) => {
      const meetingStart = meeting.time.startTime;
      const timeRange = filters.timeRange;
      return (
        timeRange &&
        meetingStart >= timeRange.start &&
        meetingStart <= timeRange.end
      );
    });
  }

  // Filter by format preferences
  if (filters.inPersonOnly) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) => meeting.formats.inPerson && !meeting.formats.online
    );
  }

  if (filters.onlineOnly) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) => meeting.formats.online && !meeting.formats.inPerson
    );
  }

  if (filters.phoneOnly) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) => meeting.formats.phone && !meeting.formats.inPerson
    );
  }

  if (filters.hybridAvailable) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) => meeting.formats.hybrid
    );
  }

  // Filter by location
  if (filters.city) {
    filteredMeetings = getMeetingsByCity(filteredMeetings, filters.city);
  }

  if (filters.state) {
    filteredMeetings = getMeetingsByState(filteredMeetings, filters.state);
  }

  if (filters.zipCode) {
    filteredMeetings = filteredMeetings.filter(
      (meeting) =>
        meeting.locationInfo?.venue?.address?.zipCode === filters.zipCode
    );
  }

  // Filter by accessibility features
  if (filters.wheelchairAccessible) {
    filteredMeetings = filteredMeetings.filter((meeting) => {
      // Check both meetingTypes for legacy support and venue accessibility notes
      return (
        meeting.meetingTypes.includes(MeetingType.WHEELCHAIR_ACCESS) ||
        (meeting.locationInfo?.venue?.accessibilityNotes &&
          meeting.locationInfo.venue.accessibilityNotes
            .toLowerCase()
            .includes('wheelchair'))
      );
    });
  }

  if (filters.newcomerFriendly) {
    filteredMeetings = getNewcomerFriendlyMeetings(filteredMeetings);
  }

  if (filters.childcare) {
    filteredMeetings = getMeetingsWithChildcare(filteredMeetings);
  }

  if (filters.fragranceFree) {
    filteredMeetings = filteredMeetings.filter((meeting) =>
      meeting.meetingTypes.includes(MeetingType.FRAGRANCE_FREE)
    );
  }

  // Filter by group information
  if (filters.groupName) {
    filteredMeetings = filteredMeetings.filter((meeting) => {
      if (meeting.contactInfo.type === 'group' && filters.groupName) {
        return meeting.contactInfo.groupName
          ?.toLowerCase()
          .includes(filters.groupName.toLowerCase());
      }
      return false;
    });
  }

  if (filters.district) {
    filteredMeetings = filteredMeetings.filter((meeting) => {
      if (meeting.contactInfo.type === 'group' && filters.district) {
        return meeting.contactInfo.district
          ?.toLowerCase()
          .includes(filters.district.toLowerCase());
      }
      return false;
    });
  }

  // Filter by last verified date
  if (filters.lastVerifiedAfter) {
    filteredMeetings = filteredMeetings.filter((meeting) => {
      if (!meeting.lastVerified || !filters.lastVerifiedAfter) return false;
      return meeting.lastVerified >= filters.lastVerifiedAfter;
    });
  }

  return filteredMeetings;
};

// Utility function to sort meetings
export const sortMeetings = (
  meetings: Meeting[],
  sortBy: 'day' | 'time' | 'name' | 'distance' = 'day',
  userLocation?: Coordinates
): Meeting[] => {
  const sorted = [...meetings];

  switch (sortBy) {
    case 'day':
      return sorted.sort((a, b) => {
        const dayOrder = [
          DayOfWeek.SUNDAY,
          DayOfWeek.MONDAY,
          DayOfWeek.TUESDAY,
          DayOfWeek.WEDNESDAY,
          DayOfWeek.THURSDAY,
          DayOfWeek.FRIDAY,
          DayOfWeek.SATURDAY,
        ];
        const dayA = dayOrder.indexOf(a.dayOfWeek);
        const dayB = dayOrder.indexOf(b.dayOfWeek);

        if (dayA !== dayB) {
          return dayA - dayB;
        }

        // If same day, sort by time
        return a.time.startTime.localeCompare(b.time.startTime);
      });

    case 'time':
      return sorted.sort((a, b) =>
        a.time.startTime.localeCompare(b.time.startTime)
      );

    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));

    case 'distance':
      if (!userLocation) {
        // Fallback to name sorting if no user location
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      }

      // Extract coordinates from meetings and sort by distance
      const meetingsWithCoords = sorted.map((meeting) => {
        // Try to get coordinates from venue address or Google Maps URL
        let coords: Coordinates | null = null;

        // First try to parse Google Maps URL if available
        if (meeting.locationInfo?.venue?.googleMapsUrl) {
          coords = DistanceCalculator.parseGoogleMapsUrl(
            meeting.locationInfo.venue.googleMapsUrl
          );
        }

        // If no coordinates found, we can't calculate distance
        // In a real app, you might geocode the address here
        return {
          meeting,
          coordinates: coords,
          distance: coords
            ? DistanceCalculator.calculateDistance(userLocation, coords)
            : null,
        };
      });

      // Sort by distance, putting meetings without coordinates at the end
      return meetingsWithCoords
        .sort((a, b) => {
          // If both have distances, sort by distance
          if (a.distance && b.distance) {
            return a.distance.distanceKm - b.distance.distanceKm;
          }
          // If only one has distance, prioritize it
          if (a.distance && !b.distance) return -1;
          if (!a.distance && b.distance) return 1;
          // If neither has distance, sort by name
          return a.meeting.name.localeCompare(b.meeting.name);
        })
        .map((item) => item.meeting);

    default:
      return sorted;
  }
};

// Utility function to group meetings by day
export const groupMeetingsByDay = (
  meetings: Meeting[]
): Record<DayOfWeek, Meeting[]> => {
  const grouped: Record<DayOfWeek, Meeting[]> = {
    [DayOfWeek.SUNDAY]: [],
    [DayOfWeek.MONDAY]: [],
    [DayOfWeek.TUESDAY]: [],
    [DayOfWeek.WEDNESDAY]: [],
    [DayOfWeek.THURSDAY]: [],
    [DayOfWeek.FRIDAY]: [],
    [DayOfWeek.SATURDAY]: [],
  };

  meetings.forEach((meeting) => {
    grouped[meeting.dayOfWeek].push(meeting);
  });

  // Sort meetings within each day by time
  Object.keys(grouped).forEach((day) => {
    grouped[day as DayOfWeek] = sortMeetings(grouped[day as DayOfWeek], 'time');
  });

  return grouped;
};

// Utility function to calculate meeting duration in minutes
export const calculateMeetingDuration = (meeting: Meeting): number => {
  if (meeting.time.duration) {
    return meeting.time.duration;
  }

  // Calculate from start and end time if duration not provided
  const [startHours, startMinutes] = meeting.time.startTime
    .split(':')
    .map(Number);
  const [endHours, endMinutes] = meeting.time.endTime.split(':').map(Number);

  const startTotalMinutes = startHours * 60 + startMinutes;
  const endTotalMinutes = endHours * 60 + endMinutes;

  return endTotalMinutes - startTotalMinutes;
};

// Utility function to format meeting time for display
export const formatMeetingTime = (meeting: Meeting): string => {
  const formatTime = (time: string): string => {
    const [hours, minutes] = time.split(':').map(Number);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  const startTime = formatTime(meeting.time.startTime);
  const endTime = formatTime(meeting.time.endTime);

  return `${startTime} - ${endTime}`;
};

// Utility function to check if a meeting is happening now
export const isMeetingActiveNow = (meeting: Meeting): boolean => {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;

  const dayMapping = {
    0: DayOfWeek.SUNDAY,
    1: DayOfWeek.MONDAY,
    2: DayOfWeek.TUESDAY,
    3: DayOfWeek.WEDNESDAY,
    4: DayOfWeek.THURSDAY,
    5: DayOfWeek.FRIDAY,
    6: DayOfWeek.SATURDAY,
  };

  const todayDayOfWeek = dayMapping[currentDay as keyof typeof dayMapping];

  return (
    meeting.dayOfWeek === todayDayOfWeek &&
    currentTime >= meeting.time.startTime &&
    currentTime <= meeting.time.endTime &&
    meeting.isActive
  );
};

// Helper functions for common meeting operations
export const getCurrentlyActiveMeetings = (meetings: Meeting[]) =>
  meetings.filter(isMeetingActiveNow);

export const getMeetingStats = (meetings: Meeting[]) => ({
  total: meetings.length,
  monday: getMeetingsByDay(meetings, DayOfWeek.MONDAY).length,
  tuesday: getMeetingsByDay(meetings, DayOfWeek.TUESDAY).length,
  wednesday: getMeetingsByDay(meetings, DayOfWeek.WEDNESDAY).length,
  thursday: getMeetingsByDay(meetings, DayOfWeek.THURSDAY).length,
  friday: getMeetingsByDay(meetings, DayOfWeek.FRIDAY).length,
  saturday: getMeetingsByDay(meetings, DayOfWeek.SATURDAY).length,
  sunday: getMeetingsByDay(meetings, DayOfWeek.SUNDAY).length,
  online: getOnlineMeetings(meetings).length,
  inPerson: getInPersonMeetings(meetings).length,
  hybrid: getHybridMeetings(meetings).length,
  phone: getPhoneMeetings(meetings).length,
  newcomerFriendly: getNewcomerFriendlyMeetings(meetings).length,
  withChildcare: getMeetingsWithChildcare(meetings).length,
  currentlyActive: getCurrentlyActiveMeetings(meetings).length,
});

export const getFormattedMeetingTime = (
  meetings: Meeting[],
  meetingId: string
): string | null => {
  const meeting = meetings.find((m) => m.id === meetingId);
  return meeting ? formatMeetingTime(meeting) : null;
};
