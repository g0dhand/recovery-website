import type { UseComponentStylesOptions } from '../composables/useComponentStyles';
import type {
  UniversalThemeConfig,
  ElementVariant,
} from '../types/UniversalTheme';
import type {
  ComponentThemeConfig,
  ComponentVariantConfig,
  AnimationConfig,
} from '../utils/componentStyleBuilder';

/**
 * Compatibility adapter to bridge universal theme config with existing styling system
 * This allows gradual migration while maintaining backward compatibility
 */

// Map universal theme element variants to existing theme variants
const mapElementToThemeVariant = (
  variant: ElementVariant | undefined,
  fallback: 'primary' | 'secondary' | 'accent' = 'primary'
): 'primary' | 'secondary' | 'accent' => {
  switch (variant) {
    case 'primary':
      return 'primary';
    case 'secondary':
      return 'secondary';
    case 'accent':
      return 'accent';
    case 'muted':
      return 'secondary'; // Map muted to secondary for compatibility
    default:
      return fallback;
  }
};

// Map universal theme element variants to copy theme variants
const mapElementToCopyVariant = (
  variant: ElementVariant | undefined,
  fallback: 'primary' | 'secondary' | 'muted' = 'primary'
): 'primary' | 'secondary' | 'muted' => {
  switch (variant) {
    case 'primary':
      return 'primary';
    case 'secondary':
      return 'secondary';
    case 'accent':
      return 'primary'; // Map accent to primary for copy
    case 'muted':
      return 'muted';
    default:
      return fallback;
  }
};

/**
 * Convert universal theme config to existing useComponentStyles options
 */
export const adaptUniversalTheme = (
  universalTheme: UniversalThemeConfig
): UseComponentStylesOptions => {
  // Map component type (filter out unsupported types)
  const supportedComponentTypes = [
    'hero',
    'contentBlock',
    'banner',
    'card',
    'featuredEvents',
    'dailyReflections',
  ] as const;

  type SupportedComponentType = (typeof supportedComponentTypes)[number];

  const componentType = supportedComponentTypes.includes(
    universalTheme.componentType as SupportedComponentType
  )
    ? (universalTheme.componentType as
        | 'hero'
        | 'contentBlock'
        | 'banner'
        | 'card'
        | 'featuredEvents'
        | 'dailyReflections')
    : 'contentBlock';

  // Build theme config
  const theme: ComponentThemeConfig = {
    theme: universalTheme.mode || 'light',
    headlineThemeVariant: mapElementToThemeVariant(
      universalTheme.elements?.headline?.variant,
      'primary'
    ),
    subheadlineThemeVariant: mapElementToCopyVariant(
      universalTheme.elements?.subheadline?.variant,
      'secondary'
    ),
    copyThemeVariant: mapElementToCopyVariant(
      universalTheme.elements?.body?.variant,
      'primary'
    ),
  };

  // Build variant config
  const variant: ComponentVariantConfig = {
    variant: universalTheme.variant || 'small',
    hasImage: universalTheme.hasImage,
    backgroundColor: universalTheme.backgroundColor,
  };

  // Build animation config
  const animation: AnimationConfig = {
    isVisible: true, // This will be set by the component
    duration: universalTheme.animation?.duration || 800,
    staggerDelay: universalTheme.animation?.staggerDelay || 0,
  };

  // Map layout
  const layout = universalTheme.alignment === 'left' ? 'left' : 'center';

  // Map custom breakpoints
  const customBreakpoints = universalTheme.responsive?.customBreakpoints;

  return {
    componentType,
    theme,
    variant,
    animation,
    layout,
    customBreakpoints,
  };
};

/**
 * Helper to create adapted styling from universal theme
 */
export const useUniversalThemeAdapter = (
  universalTheme: UniversalThemeConfig,
  overrides: Partial<{
    isVisible: boolean;
    duration: number;
  }> = {}
) => {
  const adapted = adaptUniversalTheme(universalTheme);

  // Apply overrides to animation
  if (adapted.animation) {
    adapted.animation.isVisible = overrides.isVisible ?? true;
    adapted.animation.duration =
      overrides.duration ?? adapted.animation.duration;
  }

  return adapted;
};
