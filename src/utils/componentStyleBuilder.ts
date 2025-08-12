import { TextStyleBuilder } from './textStyles';
import type { Theme } from './textStyles';

// Core component theme configuration
export interface ComponentThemeConfig {
  theme?: Theme | 'auto';
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subheadlineThemeVariant?: 'primary' | 'secondary' | 'muted';
  copyThemeVariant?: 'primary' | 'secondary' | 'muted';
}

// Component variant configuration
export interface ComponentVariantConfig {
  variant?: 'full' | 'small' | 'compact';
  backgroundColor?: string;
  hasImage?: boolean;
}

// Animation state configuration
export interface AnimationConfig {
  isVisible?: boolean;
  staggerDelay?: number; // milliseconds
  duration?: number; // milliseconds
}

// Responsive container variants
export interface ResponsiveContainerVariants {
  mobile: {
    py: string;
    minH: string;
  };
  tablet: {
    py: string;
    minH: string;
  };
  desktop: {
    py: string;
    minH: string;
  };
}

/**
 * Centralized component style builder utility
 */
export class ComponentStyleBuilder {
  /**
   * Resolve theme based on context and props
   */
  static resolveTheme(
    theme: Theme | 'auto' | undefined,
    context: { hasImage?: boolean; defaultTheme?: Theme } = {}
  ): Theme {
    if (theme && theme !== 'auto') {
      return theme;
    }

    // Auto theme detection
    if (theme === 'auto' || !theme) {
      return context.hasImage ? 'dark' : context.defaultTheme || 'light';
    }

    return 'light';
  }

  /**
   * Get predefined container variants for different component types
   */
  static getContainerVariants(
    componentType:
      | 'hero'
      | 'contentBlock'
      | 'banner'
      | 'card'
      | 'featuredEvents'
      | 'dailyReflections'
  ): Record<string, ResponsiveContainerVariants> {
    const variants = {
      hero: {
        full: {
          mobile: { py: 'py-12', minH: 'min-h-[80vh]' },
          tablet: { py: 'py-16', minH: 'min-h-[85vh]' },
          desktop: { py: 'py-20', minH: 'min-h-screen' },
        },
        small: {
          mobile: { py: 'py-6', minH: 'min-h-[30vh]' },
          tablet: { py: 'py-8', minH: 'min-h-[35vh]' },
          desktop: { py: 'py-10', minH: 'min-h-[40vh]' },
        },
        compact: {
          mobile: { py: 'py-4', minH: 'min-h-[20vh]' },
          tablet: { py: 'py-6', minH: 'min-h-[25vh]' },
          desktop: { py: 'py-8', minH: 'min-h-[30vh]' },
        },
      },
      contentBlock: {
        full: {
          mobile: { py: 'py-8', minH: 'min-h-[50vh]' },
          tablet: { py: 'py-12', minH: 'min-h-[60vh]' },
          desktop: { py: 'py-16', minH: 'min-h-[70vh]' },
        },
        small: {
          mobile: { py: 'py-4', minH: 'min-h-[20vh]' },
          tablet: { py: 'py-6', minH: 'min-h-[25vh]' },
          desktop: { py: 'py-8', minH: 'min-h-[30vh]' },
        },
        compact: {
          mobile: { py: 'py-3', minH: 'min-h-[15vh]' },
          tablet: { py: 'py-4', minH: 'min-h-[18vh]' },
          desktop: { py: 'py-6', minH: 'min-h-[20vh]' },
        },
      },
      banner: {
        full: {
          mobile: { py: 'py-3', minH: 'min-h-[8vh]' },
          tablet: { py: 'py-4', minH: 'min-h-[10vh]' },
          desktop: { py: 'py-6', minH: 'min-h-[12vh]' },
        },
        small: {
          mobile: { py: 'py-2', minH: 'min-h-[6vh]' },
          tablet: { py: 'py-3', minH: 'min-h-[8vh]' },
          desktop: { py: 'py-4', minH: 'min-h-[10vh]' },
        },
        compact: {
          mobile: { py: 'py-1', minH: 'min-h-[4vh]' },
          tablet: { py: 'py-2', minH: 'min-h-[6vh]' },
          desktop: { py: 'py-3', minH: 'min-h-[8vh]' },
        },
      },
      card: {
        full: {
          mobile: { py: 'py-6', minH: 'min-h-[25vh]' },
          tablet: { py: 'py-8', minH: 'min-h-[30vh]' },
          desktop: { py: 'py-10', minH: 'min-h-[35vh]' },
        },
        small: {
          mobile: { py: 'py-4', minH: 'min-h-[15vh]' },
          tablet: { py: 'py-6', minH: 'min-h-[20vh]' },
          desktop: { py: 'py-8', minH: 'min-h-[25vh]' },
        },
        compact: {
          mobile: { py: 'py-3', minH: 'min-h-[10vh]' },
          tablet: { py: 'py-4', minH: 'min-h-[12vh]' },
          desktop: { py: 'py-6', minH: 'min-h-[15vh]' },
        },
      },
      featuredEvents: {
        full: {
          mobile: { py: 'py-8', minH: 'min-h-[40vh]' },
          tablet: { py: 'py-12', minH: 'min-h-[50vh]' },
          desktop: { py: 'py-16', minH: 'min-h-[60vh]' },
        },
        small: {
          mobile: { py: 'py-6', minH: 'min-h-[30vh]' },
          tablet: { py: 'py-8', minH: 'min-h-[35vh]' },
          desktop: { py: 'py-10', minH: 'min-h-[40vh]' },
        },
        compact: {
          mobile: { py: 'py-4', minH: 'min-h-[20vh]' },
          tablet: { py: 'py-6', minH: 'min-h-[25vh]' },
          desktop: { py: 'py-8', minH: 'min-h-[30vh]' },
        },
      },
      dailyReflections: {
        full: {
          mobile: { py: 'py-8', minH: 'min-h-[50vh]' },
          tablet: { py: 'py-12', minH: 'min-h-[60vh]' },
          desktop: { py: 'py-16', minH: 'min-h-[70vh]' },
        },
        small: {
          mobile: { py: 'py-4', minH: 'min-h-[40vh]' },
          tablet: { py: 'py-6', minH: 'min-h-[45vh]' },
          desktop: { py: 'py-8', minH: 'min-h-[50vh]' },
        },
        compact: {
          mobile: { py: 'py-2', minH: 'min-h-[30vh]' },
          tablet: { py: 'py-3', minH: 'min-h-[35vh]' },
          desktop: { py: 'py-4', minH: 'min-h-[40vh]' },
        },
      },
    };

    return variants[componentType];
  }

  /**
   * Get responsive text configurations for common patterns
   */
  static getTextConfigurations() {
    return {
      hero: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: '2xl',
            sm: '3xl',
            md: '4xl',
            lg: '5xl',
            xl: '6xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'bold',
            lg: 'extrabold',
          }),
        },
        subheadline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'base',
            sm: 'lg',
            md: 'xl',
            lg: 'xl',
          }),
          weight: 'normal' as const,
        },
      },
      contentBlock: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'xl',
            sm: '2xl',
            md: '3xl',
            lg: '4xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'semibold',
            md: 'bold',
          }),
        },
        subheadline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'sm',
            sm: 'base',
            md: 'lg',
          }),
          weight: 'normal' as const,
        },
        body: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'sm',
            md: 'base',
          }),
          weight: 'normal' as const,
        },
      },
      banner: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'base',
            sm: 'lg',
            md: 'xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'medium',
            md: 'semibold',
          }),
        },
      },
      card: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'lg',
            sm: 'xl',
            md: '2xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'semibold',
            md: 'bold',
          }),
        },
        body: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'sm',
            md: 'base',
          }),
          weight: 'normal' as const,
        },
      },
      featuredEvents: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: '2xl',
            sm: '3xl',
            md: '4xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'bold',
            md: 'extrabold',
          }),
        },
        subheadline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'base',
            sm: 'lg',
            md: 'xl',
          }),
          weight: 'normal' as const,
        },
        body: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'sm',
            md: 'base',
          }),
          weight: 'normal' as const,
        },
      },
      dailyReflections: {
        headline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: '3xl',
            sm: '4xl',
            md: '5xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'bold',
            md: 'extrabold',
          }),
        },
        subheadline: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'lg',
            sm: 'xl',
            md: '2xl',
          }),
          weight: TextStyleBuilder.createResponsiveWeight({
            xs: 'semibold',
            md: 'bold',
          }),
        },
        body: {
          size: TextStyleBuilder.createResponsiveSize({
            xs: 'base',
            md: 'lg',
          }),
          weight: 'normal' as const,
        },
      },
    };
  }

  /**
   * Get common animation class patterns
   */
  static getAnimationClasses(config: AnimationConfig = {}) {
    const { isVisible = true, staggerDelay = 0, duration = 1000 } = config;

    const baseDuration =
      duration === 1000 ? 'duration-1000' : `duration-[${duration}ms]`;
    const delayClass = staggerDelay > 0 ? `delay-[${staggerDelay}ms]` : '';

    return {
      base: [
        'transition-all',
        baseDuration,
        'ease-out',
        'transform',
        'relative',
        delayClass,
      ].filter(Boolean),

      fadeIn: [isVisible ? 'opacity-100' : 'opacity-0'],

      slideUp: [isVisible ? 'translate-y-0' : 'translate-y-8'],

      slideUpSubtle: [isVisible ? 'translate-y-0' : 'translate-y-4'],

      slideUpGentle: [isVisible ? 'translate-y-0' : 'translate-y-6'],

      scale: [isVisible ? 'scale-100' : 'scale-95'],

      scaleSubtle: [isVisible ? 'scale-100' : 'scale-98'],

      zIndex: ['z-20'],

      shadow: ['drop-shadow-2xl'],

      shadowSubtle: ['drop-shadow-xl'],
    };
  }

  /**
   * Get common layout patterns
   */
  static getLayoutClasses() {
    return {
      flexCenter: [
        'flex',
        'flex-col',
        'items-center',
        'justify-center',
        'text-center',
      ],

      flexLeft: [
        'flex',
        'flex-col',
        'items-start',
        'justify-start',
        'text-left',
      ],

      flexCenterRow: ['flex', 'flex-row', 'items-center', 'justify-center'],

      flexLeftRow: ['flex', 'flex-row', 'items-start', 'justify-start'],

      flexCenterRowWrap: [
        'flex',
        'flex-row',
        'flex-wrap',
        'items-center',
        'justify-center',
      ],

      flexLeftRowWrap: [
        'flex',
        'flex-row',
        'flex-wrap',
        'items-start',
        'justify-start',
      ],

      position: ['relative', 'overflow-hidden'],

      spacing: {
        mobile: {
          gap: 'gap-3',
          marginBottom: {
            small: 'mb-4',
            medium: 'mb-6',
            large: 'mb-8',
          },
        },
        tablet: {
          gap: 'gap-4',
          marginBottom: {
            small: 'mb-6',
            medium: 'mb-8',
            large: 'mb-10',
          },
        },
        desktop: {
          gap: 'gap-6',
          marginBottom: {
            small: 'mb-6',
            medium: 'mb-8',
            large: 'mb-12',
          },
        },
      },

      background: {
        overlay: ['absolute', 'inset-0'],
        gradient: [
          'bg-gradient-to-br',
          'from-teal-50',
          'via-blue-50',
          'to-white',
        ],
      },
    };
  }
}
