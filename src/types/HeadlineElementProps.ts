import type { SemanticColor, ColorVariant } from '../utils/colorBuilder';
import type {
  TextSize,
  TextWeight,
  HeadlineElement,
  ResponsiveTextSize,
  ResponsiveTextWeight,
  Theme,
} from '../utils/textStyles';

export type HeadlineElementProps = {
  // Basic properties (backward compatible)
  size?: TextSize;
  weight?: TextWeight;
  color?: SemanticColor | string; // Semantic color or custom Tailwind class
  colorVariant?: ColorVariant;
  copy: string;
  as?: HeadlineElement;

  // Enhanced responsive and theme properties
  responsiveSize?: ResponsiveTextSize;
  responsiveWeight?: ResponsiveTextWeight;
  theme?: Theme;
  themeColorVariant?: 'primary' | 'secondary' | 'accent';
};
