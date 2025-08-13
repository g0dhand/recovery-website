/**
 * Universal theming system for headless component architecture
 * Separates content from presentation concerns
 */

// Core component types supported by the theming system
export type ComponentType =
  | 'hero'
  | 'contentBlock'
  | 'banner'
  | 'card'
  | 'featuredEvents'
  | 'dailyReflections'
  | 'navigation'
  | 'footer';

// Component size variants
export type ComponentVariant = 'full' | 'small' | 'compact';

// Theme modes
export type ThemeMode = 'light' | 'dark' | 'auto';

// Element types for granular theming
export type ElementType =
  | 'headline'
  | 'subheadline'
  | 'body'
  | 'caption'
  | 'cta';

// Element theme variants
export type ElementVariant = 'primary' | 'secondary' | 'accent' | 'muted';

// Element emphasis levels
export type ElementEmphasis = 'low' | 'medium' | 'high';

// Responsive breakpoints
export type ResponsiveBreakpoint = 'sm' | 'md' | 'lg' | 'xl';

// Responsive behaviors
export type ResponsiveBehavior = 'stack' | 'side-by-side' | 'hide' | 'collapse';

// Animation easing options
export type AnimationEasing =
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'linear';

/**
 * Element-specific theme configuration
 */
export interface ElementThemeConfig {
  variant?: ElementVariant;
  emphasis?: ElementEmphasis;
}

/**
 * Animation configuration
 */
export interface UniversalAnimationConfig {
  enabled?: boolean;
  duration?: number; // milliseconds
  delay?: number; // milliseconds
  staggerDelay?: number; // milliseconds for multiple elements
  easing?: AnimationEasing;
}

/**
 * Responsive behavior configuration
 */
export interface ResponsiveConfig {
  breakpoint?: ResponsiveBreakpoint;
  behavior?: ResponsiveBehavior;
  customBreakpoints?: {
    tablet?: number;
    desktop?: number;
  };
}

/**
 * Universal theme configuration interface
 * This is the single theming prop that replaces all style-based props
 */
export interface UniversalThemeConfig {
  // Core theming
  mode?: ThemeMode;
  componentType: ComponentType;
  variant?: ComponentVariant;

  // Animation preferences
  animation?: UniversalAnimationConfig;

  // Responsive behavior
  responsive?: ResponsiveConfig;

  // Element-specific theme overrides
  elements?: Partial<Record<ElementType, ElementThemeConfig>>;

  // Layout context (component-specific)
  layout?: string;
  hasImage?: boolean;

  // Background customization
  backgroundColor?: string;

  // Layout alignment
  alignment?: 'center' | 'left' | 'right';
}

/**
 * Content-only interface helpers
 * These interfaces ensure components only receive content, not styling
 */

// Base content interface that all components should extend
export interface BaseContentProps {
  id?: string;
  className?: string; // Only for CSS class overrides in headless mode
  theme?: UniversalThemeConfig;
}

// Content block specific content
export interface ContentBlockContent {
  headline: string;
  headlineAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  subHeadline?: string;
  copy: string;
}

/**
 * Utility type to extract content-only props from existing interfaces
 * Use this during migration to identify which props are content vs styling
 */
export type ContentOnly<T> = Omit<
  T,
  | 'headlineSize'
  | 'headlineWeight'
  | 'headlineColor'
  | 'headlineColorVariant'
  | 'subHeadlineSize'
  | 'subHeadlineWeight'
  | 'subHeadlineColor'
  | 'subHeadlineColorVariant'
  | 'copySize'
  | 'copyWeight'
  | 'copyColor'
  | 'copyColorVariant'
  | 'headlineThemeVariant'
  | 'subHeadlineThemeVariant'
  | 'copyThemeVariant'
  | 'theme' // Remove old theme prop to replace with UniversalThemeConfig
>;

/**
 * Helper to create default theme configurations for different component types
 */
export const createDefaultTheme = (
  componentType: ComponentType,
  overrides: Partial<UniversalThemeConfig> = {}
): UniversalThemeConfig => {
  const defaults: Record<ComponentType, Partial<UniversalThemeConfig>> = {
    hero: {
      mode: 'auto',
      variant: 'full',
      animation: { enabled: true, duration: 1200, staggerDelay: 200 },
      responsive: { breakpoint: 'md', behavior: 'stack' },
      elements: {
        headline: { variant: 'primary', emphasis: 'high' },
        subheadline: { variant: 'secondary', emphasis: 'medium' },
        body: { variant: 'muted', emphasis: 'medium' },
        cta: { variant: 'accent', emphasis: 'high' },
      },
    },
    contentBlock: {
      mode: 'light',
      variant: 'small',
      animation: { enabled: true, duration: 800, staggerDelay: 100 },
      responsive: { breakpoint: 'md', behavior: 'stack' },
      elements: {
        headline: { variant: 'primary', emphasis: 'high' },
        subheadline: { variant: 'secondary', emphasis: 'medium' },
        body: { variant: 'primary', emphasis: 'medium' },
        cta: { variant: 'accent', emphasis: 'high' },
      },
    },
    banner: {
      mode: 'light',
      variant: 'compact',
      animation: { enabled: false },
      responsive: { breakpoint: 'sm', behavior: 'collapse' },
      elements: {
        headline: { variant: 'primary', emphasis: 'medium' },
        body: { variant: 'muted', emphasis: 'low' },
      },
    },
    card: {
      mode: 'light',
      variant: 'small',
      animation: { enabled: true, duration: 600 },
      responsive: { breakpoint: 'sm', behavior: 'stack' },
      elements: {
        headline: { variant: 'primary', emphasis: 'high' },
        body: { variant: 'muted', emphasis: 'medium' },
        cta: { variant: 'primary', emphasis: 'medium' },
      },
    },
    featuredEvents: {
      mode: 'light',
      variant: 'full',
      animation: { enabled: true, duration: 1000, staggerDelay: 150 },
      responsive: { breakpoint: 'lg', behavior: 'side-by-side' },
      elements: {
        headline: { variant: 'primary', emphasis: 'high' },
        subheadline: { variant: 'secondary', emphasis: 'medium' },
        body: { variant: 'muted', emphasis: 'medium' },
      },
    },
    dailyReflections: {
      mode: 'light',
      variant: 'small',
      animation: { enabled: true, duration: 800 },
      responsive: { breakpoint: 'md', behavior: 'stack' },
      elements: {
        headline: { variant: 'primary', emphasis: 'medium' },
        body: { variant: 'muted', emphasis: 'medium' },
      },
    },
    navigation: {
      mode: 'light',
      variant: 'compact',
      animation: { enabled: false },
      responsive: { breakpoint: 'lg', behavior: 'collapse' },
      elements: {
        headline: { variant: 'primary', emphasis: 'medium' },
      },
    },
    footer: {
      mode: 'dark',
      variant: 'full',
      animation: { enabled: false },
      responsive: { breakpoint: 'md', behavior: 'stack' },
      elements: {
        headline: { variant: 'primary', emphasis: 'medium' },
        body: { variant: 'muted', emphasis: 'low' },
      },
    },
  };

  return {
    componentType,
    ...defaults[componentType],
    ...overrides,
  };
};

/**
 * Type guard to check if a theme config is valid
 */
export const isValidThemeConfig = (
  config: unknown
): config is UniversalThemeConfig => {
  const validComponentTypes = [
    'hero',
    'contentBlock',
    'banner',
    'card',
    'featuredEvents',
    'dailyReflections',
    'navigation',
    'footer',
  ] as const;

  return Boolean(
    config &&
      typeof config === 'object' &&
      'componentType' in config &&
      typeof (config as Record<string, unknown>).componentType === 'string' &&
      validComponentTypes.includes(
        (config as Record<string, unknown>).componentType as ComponentType
      )
  );
};
