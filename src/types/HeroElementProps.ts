import type { CallToActionElementProps } from './CallToActionElementProps';

export interface HeroImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface HeroElementProps {
  headline: string;
  subheadline: string;
  image?: HeroImage;
  ctas: Array<{
    copy: string;
    href: string;
    variant: CallToActionElementProps['variant'];
  }>;
}
