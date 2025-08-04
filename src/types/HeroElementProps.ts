import type { HeadlineElementProps } from './HeadlineElementProps';
import type { BodyElementProps } from './BodyElementProps';

export type HeroElementProps = {
  headline: string;
  subheadline: string;
  cta: string;
  ctaHref?: string;
  headlineProps?: Omit<HeadlineElementProps, 'copy'>; // Use HeadlineElementProps for headline styling
  subheadlineProps?: Omit<BodyElementProps, 'copy'>;  // Use BodyElementProps for subheadline
}