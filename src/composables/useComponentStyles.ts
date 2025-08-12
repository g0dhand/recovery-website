import { computed } from 'vue';
import {
  ComponentStyleBuilder,
  type ComponentThemeConfig,
  type ComponentVariantConfig,
  type AnimationConfig,
} from '../utils/componentStyleBuilder';
import { useResponsiveDesign } from './useResponsiveDesign';
import type { Theme } from '../utils/textStyles';

export interface UseComponentStylesOptions {
  componentType:
    | 'hero'
    | 'contentBlock'
    | 'banner'
    | 'card'
    | 'featuredEvents'
    | 'dailyReflections';
  theme?: ComponentThemeConfig;
  variant?: ComponentVariantConfig;
  animation?: AnimationConfig;
  layout?: 'center' | 'left';
  customBreakpoints?: {
    tablet?: number;
    desktop?: number;
  };
}

/**
 * Centralized composable for component styling
 * Replaces repetitive styling logic across components
 */
export function useComponentStyles(options: UseComponentStylesOptions) {
  const {
    componentType,
    theme = {},
    variant = {},
    animation = {},
    layout = 'center',
    customBreakpoints = {},
  } = options;

  // Setup responsive design system
  const { getResponsiveClasses } = useResponsiveDesign({
    breakpoints: {
      tablet: customBreakpoints.tablet || 768,
      desktop: customBreakpoints.desktop || 1024,
    },
  });

  // Resolve theme
  const resolvedTheme = computed<Theme>(() => {
    return ComponentStyleBuilder.resolveTheme(theme.theme, {
      hasImage: variant.hasImage,
      defaultTheme: 'light',
    });
  });

  // Get text configurations
  const textConfigs =
    ComponentStyleBuilder.getTextConfigurations()[componentType];
  const layoutClasses = ComponentStyleBuilder.getLayoutClasses();
  const animationClasses = ComponentStyleBuilder.getAnimationClasses(animation);

  // Choose flex classes based on layout preference
  const flexClasses =
    layout === 'left' ? layoutClasses.flexLeft : layoutClasses.flexCenter;

  // Get container variants
  const containerVariants =
    ComponentStyleBuilder.getContainerVariants(componentType);
  const selectedVariant = variant.variant || 'small';

  // Container classes
  const containerClasses = computed(() => {
    const variantConfig = containerVariants[selectedVariant];

    // Hero components should be full-width, others should be constrained
    const isHero = componentType === 'hero';
    const widthClasses = isHero ? [] : ['max-w-7xl', 'mx-auto'];
    const paddingClasses = isHero ? [] : ['px-4']; // Mobile padding
    const tabletPaddingClasses = isHero ? [] : ['px-6']; // Tablet padding
    const desktopPaddingClasses = isHero ? [] : ['px-8']; // Desktop padding

    if (!variantConfig) {
      return getResponsiveClasses({
        mobile: [
          ...flexClasses,
          ...layoutClasses.position,
          ...widthClasses,
          ...paddingClasses,
        ],
        tablet: [
          ...flexClasses,
          ...layoutClasses.position,
          ...widthClasses,
          ...tabletPaddingClasses,
        ],
        desktop: [
          ...flexClasses,
          ...layoutClasses.position,
          ...widthClasses,
          ...desktopPaddingClasses,
        ],
      });
    }

    return getResponsiveClasses({
      mobile: [
        ...flexClasses,
        ...layoutClasses.position,
        ...animationClasses.base,
        variantConfig.mobile.py,
        variantConfig.mobile.minH,
        variant.backgroundColor || '',
        ...animationClasses.fadeIn,
        ...widthClasses,
        ...paddingClasses,
      ],
      tablet: [
        ...flexClasses,
        ...layoutClasses.position,
        ...animationClasses.base,
        variantConfig.tablet.py,
        variantConfig.tablet.minH,
        variant.backgroundColor || '',
        ...animationClasses.fadeIn,
        ...widthClasses,
        ...tabletPaddingClasses,
      ],
      desktop: [
        ...flexClasses,
        ...layoutClasses.position,
        ...animationClasses.base,
        variantConfig.desktop.py,
        variantConfig.desktop.minH,
        variant.backgroundColor || '',
        ...animationClasses.fadeIn,
        ...widthClasses,
        ...desktopPaddingClasses,
      ],
    });
  });

  // Headline classes
  const headlineClasses = computed(() =>
    getResponsiveClasses({
      mobile: [
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.shadow,
        layoutClasses.spacing.mobile.marginBottom.small,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUp,
        ...animationClasses.scale,
      ],
      desktop: [
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.shadow,
        layoutClasses.spacing.desktop.marginBottom.medium,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUp,
        ...animationClasses.scale,
      ],
    })
  );

  // Subheadline classes
  const subheadlineClasses = computed(() =>
    getResponsiveClasses({
      mobile: [
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.shadowSubtle,
        layoutClasses.spacing.mobile.marginBottom.medium,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUpGentle,
        ...animationClasses.scaleSubtle,
      ],
      desktop: [
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.shadowSubtle,
        layoutClasses.spacing.desktop.marginBottom.large,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUpGentle,
        ...animationClasses.scaleSubtle,
      ],
    })
  );

  // CTA/Action classes
  const ctaClasses = computed(() =>
    getResponsiveClasses({
      mobile: [
        'flex',
        'flex-col',
        layoutClasses.spacing.mobile.gap,
        'items-center',
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUpSubtle,
        ...animationClasses.scale,
      ],
      tablet: [
        'flex',
        'flex-row',
        'flex-wrap',
        'items-start',
        layoutClasses.spacing.tablet.gap,
        ...animationClasses.base,
        ...animationClasses.zIndex,
        ...animationClasses.fadeIn,
        ...animationClasses.slideUpSubtle,
        ...animationClasses.scale,
      ],
    })
  );

  // Background classes for components with animated backgrounds
  const backgroundClasses = computed(() => [
    ...layoutClasses.background.overlay,
    ...animationClasses.base,
    ...layoutClasses.background.gradient,
    ...animationClasses.fadeIn,
    ...animationClasses.scale,
  ]);

  // Theme variant computeds
  const headlineThemeVariant = computed(
    () => theme.headlineThemeVariant || 'primary'
  );
  const subheadlineThemeVariant = computed(
    () => theme.subheadlineThemeVariant || 'secondary'
  );
  const copyThemeVariant = computed(() => theme.copyThemeVariant || 'primary');

  return {
    // Resolved values
    resolvedTheme,
    headlineThemeVariant,
    subheadlineThemeVariant,
    copyThemeVariant,

    // CSS classes
    containerClasses,
    headlineClasses,
    subheadlineClasses,
    ctaClasses,
    backgroundClasses,

    // Text configurations
    textConfigs,

    // Utility functions
    getResponsiveClasses,
    ComponentStyleBuilder,
  };
}
