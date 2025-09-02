// Meeting Finder Interfaces - Following Interface Segregation Principle

// Import types from main meeting types
import type { Meeting, MeetingSearchFilters } from '../../../../types/meeting';
import type { Coordinates } from '../../../../utils/DistanceCalculator';

export interface IMeetingDataService {
  getAllMeetings(): Promise<Meeting[]>;
  getMeetingById(id: string): Promise<Meeting | null>;
  searchMeetings(query: string): Promise<Meeting[]>;
}

export interface IMeetingFilterService {
  applyFilters(meetings: Meeting[], filters: MeetingSearchFilters): Meeting[];
  getAvailableFilters(): FilterDefinition[];
}

export interface IMeetingSortService {
  sortMeetings(
    meetings: Meeting[],
    sortBy: SortOption,
    userLocation?: Coordinates
  ): Meeting[];
  getAvailableSortOptions(): SortOption[];
}

export interface IPaginationService {
  paginate<T>(items: T[], page: number, pageSize: number): PaginationResult<T>;
  calculateTotalPages(totalItems: number, pageSize: number): number;
}

export interface IViewModeService {
  getAvailableViewModes(): ViewMode[];
  validateViewMode(mode: string): boolean;
}

// Supporting types
export interface FilterDefinition {
  id: string;
  label: string;
  icon: string;
  type: 'toggle' | 'select' | 'range';
  category: 'format' | 'accessibility' | 'time' | 'location';
}

export interface PaginationResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ViewMode {
  id: 'list' | 'grid' | 'map';
  label: string;
  icon: string;
}

export interface SortOption {
  id: 'day' | 'time' | 'name' | 'distance';
  label: string;
  direction: 'asc' | 'desc';
}
