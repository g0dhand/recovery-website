import type { UniversalThemeConfig, BaseContentProps } from './UniversalTheme';

/**
 * Content-focused interface for FeaturedEvents
 * All styling concerns are handled through the universal theme system
 */
export interface FeaturedEventsProps extends BaseContentProps {
  heading?: string;
  description?: string;
  maxEvents?: number;
  showLoadingState?: boolean;
  showErrorState?: boolean;

  // Universal theming replaces all style-specific props
  theme?: UniversalThemeConfig;
}
