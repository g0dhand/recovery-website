/**
 * Props interface for EventSearchFilter component
 * Provides search and filter functionality for events
 */

export interface SearchContent {
  heading: string;
  description: string;
  placeholder: string;
  clearLabel?: string;
}

export interface FilterLabels {
  all: string;
  upcoming: string;
  workshops: string;
  speakers: string;
  conventions: string;
  fellowship: string;
}

export interface EventSearchFilterProps {
  search: SearchContent;
  filters: FilterLabels;
}
