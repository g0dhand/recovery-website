import { mockMeetings } from '../../../../data/mockMeetings';
import type { Meeting } from '../../../../types/meeting';
import type { IMeetingDataService } from '../interfaces';

export class MeetingDataService implements IMeetingDataService {
  private meetings: Meeting[] = [];

  constructor() {
    // In a real app, this would come from an API or database
    this.meetings = mockMeetings;
  }

  async getAllMeetings(): Promise<Meeting[]> {
    // Simulate async API call
    return new Promise((resolve) => {
      setTimeout(() => resolve([...this.meetings]), 100);
    });
  }

  async getMeetingById(id: string): Promise<Meeting | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const meeting = this.meetings.find((m) => m.id === id) || null;
        resolve(meeting);
      }, 50);
    });
  }

  async searchMeetings(query: string): Promise<Meeting[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!query.trim()) {
          resolve([...this.meetings]);
          return;
        }

        const searchTerm = query.toLowerCase();
        const filtered = this.meetings.filter(
          (meeting) =>
            meeting.name.toLowerCase().includes(searchTerm) ||
            meeting.description?.toLowerCase().includes(searchTerm) ||
            meeting.notes?.toLowerCase().includes(searchTerm) ||
            meeting.locationInfo?.venue?.name
              ?.toLowerCase()
              .includes(searchTerm) ||
            meeting.locationInfo?.venue?.address?.city
              ?.toLowerCase()
              .includes(searchTerm)
        );

        resolve(filtered);
      }, 100);
    });
  }
}
