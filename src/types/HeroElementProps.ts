import type { HeadlineElementProps } from './HeadlineElementProps';
import type { BodyElementProps } from './BodyElementProps';
import type { CallToActionElementProps } from './CallToActionElementProps';

export type HeroElementProps = {
  headline: string;
  subheadline: string;
  ctas: CallToActionElementProps[]; // Array of CTA buttons
  headlineProps?: Omit<HeadlineElementProps, 'copy'>; // Use HeadlineElementProps for headline styling
  subheadlineProps?: Omit<BodyElementProps, 'copy'>; // Use BodyElementProps for subheadline
};
