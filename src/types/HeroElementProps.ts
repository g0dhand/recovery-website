import type { CallToActionElementProps } from './CallToActionElementProps';

export type HeroVariant = 'full' | 'compact';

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
  }>;
}
