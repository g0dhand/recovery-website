import type { ColorVariant, SemanticColor } from '../utils/colorBuilder';
import type {
  HeadlineElement,
  TextSize,
  TextWeight,
} from '../utils/textStyles';
import type { ButtonVariant } from './CallToActionElementProps';

export interface ContentBlockImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ContentBlockCTA {
  copy: string;
  href?: string;
  variant?: ButtonVariant;
}

export type ContentBlockLayout = 'image-left' | 'image-right';

export interface ContentBlockProps {
  id?: string;
  headline: string;
  headlineSize?: TextSize;
  headlineWeight?: TextWeight;
  headlineColor?: SemanticColor | string;
  headlineColorVariant?: ColorVariant;
  headlineAs?: HeadlineElement;

  subHeadline?: string;
  subHeadlineSize?: TextSize;
  subHeadlineWeight?: TextWeight;
  subHeadlineColor?: SemanticColor | string;
  subHeadlineColorVariant?: ColorVariant;

  copy: string;
  copySize?: TextSize;
  copyWeight?: TextWeight;
  copyColor?: SemanticColor | string;
  copyColorVariant?: ColorVariant;

  ctas?: ContentBlockCTA[];

  image?: ContentBlockImage;
  layout?: ContentBlockLayout;
  className?: string;
}
