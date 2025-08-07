// Text size options - aligned with Tailwind CSS classes
export const TEXT_SIZES = [
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
] as const;

export type TextSize = (typeof TEXT_SIZES)[number];

// Font weight options - aligned with Tailwind CSS classes
export const TEXT_WEIGHTS = [
  'thin',
  'extralight',
  'light',
  'normal',
  'medium',
  'semibold',
  'bold',
  'extrabold',
  'black',
] as const;

export type TextWeight = (typeof TEXT_WEIGHTS)[number];

// Semantic HTML elements for headlines
export const HEADLINE_ELEMENTS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'div',
  'span',
] as const;

export type HeadlineElement = (typeof HEADLINE_ELEMENTS)[number];

// Semantic HTML elements for body text
export const BODY_ELEMENTS = [
  'p',
  'div',
  'span',
  'section',
  'article',
] as const;

export type BodyElement = (typeof BODY_ELEMENTS)[number];

// Responsive breakpoints - aligned with Tailwind CSS breakpoints
export const BREAKPOINTS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;

export type Breakpoint = (typeof BREAKPOINTS)[number];

/**
 * Responsive text size configuration for different screen sizes
 */
export interface ResponsiveTextSize {
  xs?: TextSize;
  sm?: TextSize;
  md?: TextSize;
  lg?: TextSize;
  xl?: TextSize;
  '2xl'?: TextSize;
}

/**
 * Responsive text weight configuration for different screen sizes
 */
export interface ResponsiveTextWeight {
  xs?: TextWeight;
  sm?: TextWeight;
  md?: TextWeight;
  lg?: TextWeight;
  xl?: TextWeight;
  '2xl'?: TextWeight;
}

// Theme variants for light/dark mode support
export const THEMES = ['light', 'dark'] as const;

export type Theme = (typeof THEMES)[number];

/**
 * Theme-aware color configuration
 */
export interface ThemeColors {
  light: string;
  dark: string;
}

/**
 * Configuration interface for text styling system.
 * Provides mappings between semantic names and Tailwind CSS classes.
 */
export interface TextStyleConfig {
  /** Mapping of size names to Tailwind CSS text size classes */
  size: Record<TextSize, string>;
  /** Mapping of weight names to Tailwind CSS font weight classes */
  weight: Record<TextWeight, string>;
  /** Theme-aware color configurations */
  colors: {
    body: {
      primary: ThemeColors;
      secondary: ThemeColors;
      muted: ThemeColors;
    };
    headline: {
      primary: ThemeColors;
      secondary: ThemeColors;
      accent: ThemeColors;
    };
  };
  /** Default configurations for different text types */
  defaults: {
    /** Default styling for body text elements */
    body: {
      size: TextSize;
      weight: TextWeight;
      color: string;
      spacing: string;
      element: BodyElement;
    };
    /** Default styling for headline elements */
    headline: {
      size: TextSize;
      weight: TextWeight;
      color: string;
      spacing: string;
      element: HeadlineElement;
    };
  };
}

/**
 * Builder class for generating consistent text styling across the application.
 * Provides utilities for creating Tailwind CSS classes for different text types.
 * Supports responsive breakpoints and theme variants for enhanced flexibility.
 *
 * @example
 * ```typescript
 * // Basic usage - generate classes for a large, bold headline
 * const classes = TextStyleBuilder.buildHeadlineClasses('3xl', 'bold', 'text-blue-600');
 *
 * // Responsive usage - different sizes for different breakpoints
 * const responsiveClasses = TextStyleBuilder.buildResponsiveHeadlineClasses(
 *   { xs: 'xl', md: '2xl', lg: '4xl' },  // responsive sizes
 *   { xs: 'semibold', lg: 'bold' },      // responsive weights
 *   undefined,                           // use default theme colors
 *   'light'                              // light theme
 * );
 *
 * // Theme-aware colors
 * const darkColor = TextStyleBuilder.getHeadlineColor('accent', 'dark');
 * const lightColor = TextStyleBuilder.getBodyColor('secondary', 'light');
 *
 * // Helper utilities
 * const responsiveSize = TextStyleBuilder.createResponsiveSize({
 *   xs: 'lg',
 *   md: 'xl',
 *   lg: '2xl'
 * });
 *
 * // Get default elements
 * const element = TextStyleBuilder.getDefaultBodyElement(); // 'p'
 * ```
 */
export class TextStyleBuilder {
  private static readonly config: TextStyleConfig = {
    size: {
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
    },
    weight: {
      thin: 'font-thin',
      extralight: 'font-extralight',
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
      black: 'font-black',
    },
    colors: {
      body: {
        primary: {
          light: 'text-gray-700',
          dark: 'dark:text-gray-300',
        },
        secondary: {
          light: 'text-gray-600',
          dark: 'dark:text-gray-400',
        },
        muted: {
          light: 'text-gray-500',
          dark: 'dark:text-gray-500',
        },
      },
      headline: {
        primary: {
          light: 'text-gray-900',
          dark: 'dark:text-white',
        },
        secondary: {
          light: 'text-gray-800',
          dark: 'dark:text-gray-100',
        },
        accent: {
          light: 'text-teal-600',
          dark: 'dark:text-teal-400',
        },
      },
    },
    defaults: {
      body: {
        size: 'lg',
        weight: 'normal',
        color: 'text-gray-600',
        spacing: 'mb-6',
        element: 'p',
      },
      headline: {
        size: '3xl',
        weight: 'bold',
        color: 'text-gray-900',
        spacing: 'mb-4',
        element: 'h1',
      },
    },
  };

  static buildBodyClasses(
    size?: TextSize,
    weight?: TextWeight,
    color?: string
  ): string[] {
    const defaults = this.config.defaults.body;

    return [
      this.config.size[size ?? defaults.size],
      this.config.weight[weight ?? defaults.weight],
      color ?? defaults.color,
      defaults.spacing,
    ];
  }

  static buildHeadlineClasses(
    size?: TextSize,
    weight?: TextWeight,
    color?: string
  ): string[] {
    const defaults = this.config.defaults.headline;

    return [
      this.config.size[size ?? defaults.size],
      this.config.weight[weight ?? defaults.weight],
      color ?? defaults.color,
      defaults.spacing,
    ];
  }

  /**
   * Build responsive body text classes
   * @param responsiveSize - Responsive size configuration
   * @param responsiveWeight - Responsive weight configuration
   * @param color - Text color (can be theme-aware)
   * @param theme - Theme variant for color selection
   */
  static buildResponsiveBodyClasses(
    responsiveSize?: ResponsiveTextSize | TextSize,
    responsiveWeight?: ResponsiveTextWeight | TextWeight,
    color?: string,
    theme: Theme = 'light'
  ): string[] {
    const defaults = this.config.defaults.body;
    const classes: string[] = [];

    // Handle size - if it's a string, treat as single size, otherwise responsive
    if (typeof responsiveSize === 'string') {
      classes.push(this.config.size[responsiveSize]);
    } else if (responsiveSize) {
      // Add responsive size classes
      Object.entries(responsiveSize).forEach(([breakpoint, size]) => {
        if (size) {
          const prefix = breakpoint === 'xs' ? '' : `${breakpoint}:`;
          classes.push(`${prefix}${this.config.size[size as TextSize]}`);
        }
      });
    } else {
      classes.push(this.config.size[defaults.size]);
    }

    // Handle weight - similar logic
    if (typeof responsiveWeight === 'string') {
      classes.push(this.config.weight[responsiveWeight]);
    } else if (responsiveWeight) {
      Object.entries(responsiveWeight).forEach(([breakpoint, weight]) => {
        if (weight) {
          const prefix = breakpoint === 'xs' ? '' : `${breakpoint}:`;
          classes.push(`${prefix}${this.config.weight[weight as TextWeight]}`);
        }
      });
    } else {
      classes.push(this.config.weight[defaults.weight]);
    }

    // Handle color with theme support
    if (color) {
      classes.push(color);
    } else {
      const themeColor = this.config.colors.body.secondary[theme];
      classes.push(themeColor);
      // Add dark mode class if light theme selected
      if (theme === 'light') {
        classes.push(this.config.colors.body.secondary.dark);
      }
    }

    classes.push(defaults.spacing);
    return classes;
  }

  /**
   * Build responsive headline classes
   * @param responsiveSize - Responsive size configuration
   * @param responsiveWeight - Responsive weight configuration
   * @param color - Text color (can be theme-aware)
   * @param theme - Theme variant for color selection
   */
  static buildResponsiveHeadlineClasses(
    responsiveSize?: ResponsiveTextSize | TextSize,
    responsiveWeight?: ResponsiveTextWeight | TextWeight,
    color?: string,
    theme: Theme = 'light'
  ): string[] {
    const defaults = this.config.defaults.headline;
    const classes: string[] = [];

    // Handle size
    if (typeof responsiveSize === 'string') {
      classes.push(this.config.size[responsiveSize]);
    } else if (responsiveSize) {
      Object.entries(responsiveSize).forEach(([breakpoint, size]) => {
        if (size) {
          const prefix = breakpoint === 'xs' ? '' : `${breakpoint}:`;
          classes.push(`${prefix}${this.config.size[size as TextSize]}`);
        }
      });
    } else {
      classes.push(this.config.size[defaults.size]);
    }

    // Handle weight
    if (typeof responsiveWeight === 'string') {
      classes.push(this.config.weight[responsiveWeight]);
    } else if (responsiveWeight) {
      Object.entries(responsiveWeight).forEach(([breakpoint, weight]) => {
        if (weight) {
          const prefix = breakpoint === 'xs' ? '' : `${breakpoint}:`;
          classes.push(`${prefix}${this.config.weight[weight as TextWeight]}`);
        }
      });
    } else {
      classes.push(this.config.weight[defaults.weight]);
    }

    // Handle color with theme support
    if (color) {
      classes.push(color);
    } else {
      const themeColor = this.config.colors.headline.primary[theme];
      classes.push(themeColor);
      // Add dark mode class if light theme selected
      if (theme === 'light') {
        classes.push(this.config.colors.headline.primary.dark);
      }
    }

    classes.push(defaults.spacing);
    return classes;
  }

  /**
   * Get theme-aware color for body text
   */
  static getBodyColor(
    variant: 'primary' | 'secondary' | 'muted' = 'secondary',
    theme: Theme = 'light'
  ): string {
    const colors = this.config.colors.body[variant];
    return theme === 'light' ? `${colors.light} ${colors.dark}` : colors.dark;
  }

  /**
   * Get theme-aware color for headlines
   */
  static getHeadlineColor(
    variant: 'primary' | 'secondary' | 'accent' = 'primary',
    theme: Theme = 'light'
  ): string {
    const colors = this.config.colors.headline[variant];
    return theme === 'light' ? `${colors.light} ${colors.dark}` : colors.dark;
  }

  static getDefaultBodyElement(): BodyElement {
    return this.config.defaults.body.element;
  }

  static getDefaultHeadlineElement(): HeadlineElement {
    return this.config.defaults.headline.element;
  }

  /**
   * Type guards and validation utilities
   */
  static isValidTextSize(value: string): value is TextSize {
    return TEXT_SIZES.includes(value as TextSize);
  }

  static isValidTextWeight(value: string): value is TextWeight {
    return TEXT_WEIGHTS.includes(value as TextWeight);
  }

  static isValidHeadlineElement(value: string): value is HeadlineElement {
    return HEADLINE_ELEMENTS.includes(value as HeadlineElement);
  }

  static isValidBodyElement(value: string): value is BodyElement {
    return BODY_ELEMENTS.includes(value as BodyElement);
  }

  static getAvailableSizes(): readonly TextSize[] {
    return TEXT_SIZES;
  }

  static getAvailableWeights(): readonly TextWeight[] {
    return TEXT_WEIGHTS;
  }

  static getAvailableHeadlineElements(): readonly HeadlineElement[] {
    return HEADLINE_ELEMENTS;
  }

  static getAvailableBodyElements(): readonly BodyElement[] {
    return BODY_ELEMENTS;
  }

  /**
   * Theme and responsive utilities
   */
  static getAvailableThemes(): readonly Theme[] {
    return THEMES;
  }

  static getAvailableBreakpoints(): readonly Breakpoint[] {
    return BREAKPOINTS;
  }

  static isValidTheme(value: string): value is Theme {
    return THEMES.includes(value as Theme);
  }

  static isValidBreakpoint(value: string): value is Breakpoint {
    return BREAKPOINTS.includes(value as Breakpoint);
  }

  /**
   * Helper to create responsive text size configuration
   */
  static createResponsiveSize(
    config: Partial<ResponsiveTextSize>
  ): ResponsiveTextSize {
    return config;
  }

  /**
   * Helper to create responsive text weight configuration
   */
  static createResponsiveWeight(
    config: Partial<ResponsiveTextWeight>
  ): ResponsiveTextWeight {
    return config;
  }
}
