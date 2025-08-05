import type { SemanticColor, ColorVariant } from '../utils/colorBuilder';
import type {
  TextSize,
  TextWeight,
  HeadlineElement,
} from '../utils/textStyles';

export type HeadlineElementProps = {
  size?: TextSize;
  weight?: TextWeight;
  color?: SemanticColor | string; // Semantic color or custom Tailwind class
  colorVariant?: ColorVariant;
  copy: string;
  as?: HeadlineElement;
};
