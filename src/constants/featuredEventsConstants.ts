/**
 * Content constants for FeaturedEvents component
 * Follows Single Responsibility Principle - only handles static content
 */
export const FEATURED_EVENTS_CONTENT = {
  states: {
    loading: {
      ariaLabel: 'Loading featured events',
    },
    error: {
      heading: 'Unable to load featured events',
      description:
        'Please try again later or contact support if the problem persists.',
      icon: 'exclamation-triangle',
    },
    empty: {
      heading: 'No featured events at this time',
      description:
        'Check back soon for upcoming community events and gatherings.',
      icon: 'calendar',
    },
  },
  defaults: {
    heading: 'Featured Events',
    description: '',
  },
} as const;

/**
 * CSS class constants for FeaturedEvents component
 * Follows DRY principle - centralized styling constants
 */
export const FEATURED_EVENTS_CLASSES = {
  section: 'featured-events-section',
  loadingCard: 'bg-slate-200 rounded-xl h-96',
  stateContainer: 'text-center py-12',
  stateIcon: {
    error: 'mx-auto mb-4 text-amber-500',
    empty: 'mx-auto mb-4 text-slate-400',
  },
  stateText: {
    primary: 'mb-4',
    secondary: 'mb-2',
  },
} as const;
