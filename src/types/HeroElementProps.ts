import type { CallToActionElementProps } from './CallToActionElementProps';

export type HeroVariant = 'full' | 'small' | 'compact';
export type HeroTheme = 'light' | 'dark' | 'auto';

export interface HeroImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface HeroElementProps {
  headline: string;
  subheadline?: string;
  image?: HeroImage;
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
