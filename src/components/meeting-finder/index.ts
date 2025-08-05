// Meeting Finder - Refactored using SOLID Principles
// Main exports for the refactored meeting finder system

// Interfaces (Interface Segregation Principle)
export * from './interfaces';

// Services (Single Responsibility Principle)
export { MeetingDataService } from './services/MeetingDataService';
export { MeetingFilterService } from './services/MeetingFilterService';
export { MeetingSortService } from './services/MeetingSortService';
export { PaginationService } from './services/PaginationService';
export { ViewModeService } from './services/ViewModeService';

// Factory (Dependency Inversion Principle)
export { ServiceFactory } from './factories/ServiceFactory';

// Composables (Single Responsibility + Composition)
export { useMeetingData } from './composables/useMeetingData';
export { useMeetingFilters } from './composables/useMeetingFilters';
export { useMeetingSorting } from './composables/useMeetingSorting';
export { usePagination } from './composables/usePagination';
export { useViewMode } from './composables/useViewMode';
export { useMeetingFinder } from './composables/useMeetingFinder';

// Refactored Components (following SOLID principles)
// Note: Import these directly when needed
// import MeetingFinderAppRefactored from './MeetingFinderAppRefactored.vue';
