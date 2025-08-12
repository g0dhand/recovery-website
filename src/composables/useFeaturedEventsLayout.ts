import { computed } from 'vue';
import { useResponsiveDesign } from './useResponsiveDesign';

/**
 * Configuration object for FeaturedEvents component layout
 * Follows Open/Closed Principle - extensible without modification
 */
export interface FeaturedEventsConfig {
  responsive: {
    breakpoints: {
      tablet: number;
      desktop: number;
    };
  };
  layout: {
    maxEvents: number;
    showStates: {
      loading: boolean;
      error: boolean;
    };
  };
  content: {
    defaultHeading: string;
    defaultDescription: string;
  };
}

/**
 * Default configuration for FeaturedEvents component
 */
export const defaultFeaturedEventsConfig: FeaturedEventsConfig = {
  responsive: {
    breakpoints: {
      tablet: 768,
      desktop: 1024,
    },
  },
  layout: {
    maxEvents: 3,
    showStates: {
      loading: true,
      error: true,
    },
  },
  content: {
    defaultHeading: 'Featured Events',
    defaultDescription: '',
  },
};

/**
 * Composable for FeaturedEvents responsive layout classes
 * Follows Single Responsibility Principle - only handles styling
 */
export function useFeaturedEventsLayout(
  config: FeaturedEventsConfig = defaultFeaturedEventsConfig
) {
  const { getResponsiveClasses } = useResponsiveDesign({
    breakpoints: config.responsive.breakpoints,
  });

  // Container responsive classes
  const containerClasses = computed(() =>
    getResponsiveClasses({
      mobile: ['py-8', 'px-4', 'max-w-7xl', 'mx-auto'],
      desktop: ['py-16', 'px-6', 'max-w-7xl', 'mx-auto'],
    })
  );

  // Header responsive classes
  const headerClasses = computed(() =>
    getResponsiveClasses({
      mobile: ['text-center', 'mb-8'],
      desktop: ['text-left', 'mb-12'],
    })
  );

  // Grid responsive classes
  const gridClasses = computed(() =>
    getResponsiveClasses({
      mobile: ['grid', 'gap-4', 'grid-cols-1'],
      tablet: ['grid', 'gap-6', 'md:grid-cols-2'],
      desktop: ['grid', 'gap-6', 'lg:grid-cols-3', 'items-start'],
    })
  );

  // Loading state classes
  const loadingClasses = computed(() => [
    ...gridClasses.value,
    'animate-pulse',
  ]);

  return {
    containerClasses,
    headerClasses,
    gridClasses,
    loadingClasses,
    config,
  };
}
