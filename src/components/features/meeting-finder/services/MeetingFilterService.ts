import { searchMeetings } from '../../../../utils/meeting-utils';
import type { Meeting, MeetingSearchFilters } from '../../../../types/meeting';
import type { IMeetingFilterService, FilterDefinition } from '../interfaces';

export class MeetingFilterService implements IMeetingFilterService {
  applyFilters(meetings: Meeting[], filters: MeetingSearchFilters): Meeting[] {
    return searchMeetings(meetings, filters);
  }

  getAvailableFilters(): FilterDefinition[] {
    return [
      {
        id: 'online',
        label: 'Online',
        icon: 'video',
        type: 'toggle',
        category: 'format',
      },
      {
        id: 'inPerson',
        label: 'In Person',
        icon: 'users',
        type: 'toggle',
        category: 'format',
      },
      {
        id: 'newcomer',
        label: 'Newcomer Friendly',
        icon: 'heart',
        type: 'toggle',
        category: 'accessibility',
      },
      {
        id: 'wheelchair',
        label: 'Wheelchair Accessible',
        icon: 'wheelchair',
        type: 'toggle',
        category: 'accessibility',
      },
      {
        id: 'childcare',
        label: 'Childcare Available',
        icon: 'baby',
        type: 'toggle',
        category: 'accessibility',
      },
    ];
  }
}
