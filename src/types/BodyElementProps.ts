import type { SemanticColor, ColorVariant } from '../utils/colorBuilder';
import type { TextSize, TextWeight, BodyElement } from '../utils/textStyles';

export type BodyElementProps = {
  size?: TextSize;
  weight?: TextWeight;
  color?: SemanticColor | string; // Semantic color or custom Tailwind class
  colorVariant?: ColorVariant;
  copy: string;
  as?: BodyElement;
};
