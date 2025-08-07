import type { ButtonVariant, Theme } from './CallToActionElementProps';
import type { ColorVariant, SemanticColor } from '../utils/colorBuilder';
import type {
  HeadlineElement,
  TextSize,
  TextWeight,
} from '../utils/textStyles';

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
  themeVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  theme?: Theme;
}

export type ContentBlockLayout = 'image-left' | 'image-right';
export type ContentBlockTheme = 'light' | 'dark' | 'auto';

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

  // Theme props for headless component flexibility
  theme?: ContentBlockTheme;
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subHeadlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  copyThemeVariant?: 'primary' | 'secondary' | 'muted';
}
