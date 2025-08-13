import type { CallToActionElementProps } from './CallToActionElementProps';
import type { OptimizedImageProps } from '../components/common/OptimizedImage.vue';

export type HeroVariant = 'full' | 'small' | 'compact';
export type HeroTheme = 'light' | 'dark' | 'auto';

export interface HeroElementProps {
  headline: string;
  subheadline?: string;
  image?: OptimizedImageProps;
  overlayImage?: OptimizedImageProps;
  overlayText?: string;
  variant?: HeroVariant;
  backgroundColor?: string;
  ctas?: Array<{
    copy: string;
    href: string;
    variant: CallToActionElementProps['variant'];
    themeVariant?: CallToActionElementProps['themeVariant'];
    theme?: CallToActionElementProps['theme'];
  }>;
  // Theme props for headless component flexibility
  theme?: HeroTheme;
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subheadlineThemeVariant?: 'primary' | 'secondary' | 'muted';
}
