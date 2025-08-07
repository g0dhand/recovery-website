


import { computed } from 'vue';
import { ColorBuilder } from '../utils/colorBuilder';
import { TextStyleBuilder } from '../utils/textStyles';
import type { SemanticColor, ColorVariant } from '../utils/colorBuilder';
import type {
  TextSize,
  TextWeight,
  ResponsiveTextSize,
  ResponsiveTextWeight,
  Theme,
} from '../utils/textStyles';

export type TextElementKind = 'body' | 'headline';

// Union of both prop types for flexibility
export type TextElementProps = {
  size?: TextSize;
  weight?: TextWeight;
  color?: SemanticColor | string;
  colorVariant?: ColorVariant;
  as?: string;
  responsiveSize?: ResponsiveTextSize;
  responsiveWeight?: ResponsiveTextWeight;
  theme?: Theme;
  themeColorVariant?: 'primary' | 'secondary' | 'muted' | 'accent';
};

export function useTextElement(props: TextElementProps, kind: TextElementKind) {
  // Color resolution
  const resolvedColor = computed(() => {
    if (props.themeColorVariant && props.theme) {
      return kind === 'body'
        ? TextStyleBuilder.getBodyColor(
            props.themeColorVariant as 'primary' | 'secondary' | 'muted',
            props.theme
          )
        : TextStyleBuilder.getHeadlineColor(
            props.themeColorVariant as 'primary' | 'secondary' | 'accent',
            props.theme
          );
    }
    if (props.themeColorVariant) {
      return kind === 'body'
        ? TextStyleBuilder.getBodyColor(
            props.themeColorVariant as 'primary' | 'secondary' | 'muted',
            'light'
          )
        : TextStyleBuilder.getHeadlineColor(
            props.themeColorVariant as 'primary' | 'secondary' | 'accent',
            'light'
          );
    }
    if (props.color) {
      return kind === 'body'
        ? ColorBuilder.getBodyColor(props.color, props.colorVariant)
        : ColorBuilder.getHeadlineColor(props.color, props.colorVariant);
    }
    return undefined;
  });

  // Text classes
  const textClasses = computed(() => {
    if (props.responsiveSize || props.responsiveWeight) {
      return kind === 'body'
        ? TextStyleBuilder.buildResponsiveBodyClasses(
            props.responsiveSize || props.size,
            props.responsiveWeight || props.weight,
            resolvedColor.value,
            props.theme
          )
        : TextStyleBuilder.buildResponsiveHeadlineClasses(
            props.responsiveSize || props.size,
            props.responsiveWeight || props.weight,
            resolvedColor.value,
            props.theme
          );
    }
    return kind === 'body'
      ? TextStyleBuilder.buildBodyClasses(
          props.size,
          props.weight,
          resolvedColor.value
        )
      : TextStyleBuilder.buildHeadlineClasses(
          props.size,
          props.weight,
          resolvedColor.value
        );
  });

  // Element type
  const elementType = computed(() => {
    if (props.as) return props.as;
    return kind === 'body'
      ? TextStyleBuilder.getDefaultBodyElement()
      : TextStyleBuilder.getDefaultHeadlineElement();
  });

  return { resolvedColor, textClasses, elementType };
}
