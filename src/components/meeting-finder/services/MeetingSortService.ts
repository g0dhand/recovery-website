import { sortMeetings } from '../../../utils/meeting-utils';
import type { Meeting } from '../../../types/meeting';
import type { IMeetingSortService, SortOption } from '../interfaces';

export class MeetingSortService implements IMeetingSortService {
  sortMeetings(meetings: Meeting[], sortBy: SortOption): Meeting[] {
    return sortMeetings(meetings, sortBy.id);
  }

  getAvailableSortOptions(): SortOption[] {
    return [
      { id: 'day', label: 'Day of Week', direction: 'asc' },
      { id: 'time', label: 'Meeting Time', direction: 'asc' },
      { id: 'name', label: 'Meeting Name', direction: 'asc' },
      { id: 'distance', label: 'Distance', direction: 'asc' },
    ];
  }
}
