import type { CallToActionElementProps } from './CallToActionElementProps';
import type { UniversalThemeConfig, BaseContentProps } from './UniversalTheme';
import type { OptimizedImageProps } from '../components/common/OptimizedImage.vue';

export type HeroVariant = 'full' | 'small' | 'compact';
export type HeroTheme = 'light' | 'dark' | 'auto';

/**
 * Content-focused interface for HeroResponsive
 * All styling concerns are handled through the universal theme system
 */
export interface HeroElementProps extends BaseContentProps {
  headline: string;
  subheadline?: string;
  image?: OptimizedImageProps;
  overlayImage?: OptimizedImageProps;
  overlayText?: string;
  backgroundColor?: string;
  ctas?: Array<{
    copy: string;
    href: string;
    variant: CallToActionElementProps['variant'];
    themeVariant?: CallToActionElementProps['themeVariant'];
    theme?: CallToActionElementProps['theme'];
  }>;

  // Universal theming replaces all style-specific props
  theme?: UniversalThemeConfig;
}
