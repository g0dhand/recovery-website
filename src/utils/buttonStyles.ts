import type {
  ButtonVariant,
  ButtonSize,
} from '../types/CallToActionElementProps';

// Theme support for buttons
export type Theme = 'light' | 'dark' | 'auto';

export interface ThemeColors {
  light: string;
  dark: string;
}

export interface ButtonStyleConfig {
  base: string;
  hover: string;
  active: string;
  focus: string;
  darkBase?: string;
  darkHover?: string;
  darkActive?: string;
}

// Theme-aware button configuration
export interface ThemeButtonConfig {
  base: ThemeColors;
  hover: ThemeColors;
  active: ThemeColors;
  focus: ThemeColors;
}

export class ButtonStyleBuilder {
  private static readonly baseClasses =
    'rounded-lg font-bold transition-all duration-300 ease-out transform cursor-pointer select-none inline-flex items-center justify-center text-center relative overflow-hidden whitespace-nowrap';
  private static readonly focusClasses =
    'focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-50';
  private static readonly interactionClasses =
    'hover:scale-105 active:scale-95';
  private static readonly shimmerClasses =
    'before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700';

  // Size configurations
  private static readonly sizeConfigs: Record<ButtonSize, string> = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  // Theme-aware button configurations
  private static readonly themeConfigs: Record<
    'primary' | 'secondary' | 'outline' | 'ghost',
    ThemeButtonConfig
  > = {
    primary: {
      base: {
        light:
          'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-lg border-2 border-transparent',
        dark: 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg border-2 border-transparent',
      },
      hover: {
        light:
          'hover:from-teal-700 hover:to-blue-700 hover:shadow-xl hover:-translate-y-1 hover:border-teal-300',
        dark: 'hover:from-teal-600 hover:to-blue-600 hover:shadow-xl hover:-translate-y-1 hover:border-teal-400',
      },
      active: {
        light:
          'active:translate-y-0 active:shadow-lg active:from-teal-800 active:to-blue-800',
        dark: 'active:translate-y-0 active:shadow-lg active:from-teal-700 active:to-blue-700',
      },
      focus: {
        light: 'focus:ring-teal-300',
        dark: 'focus:ring-teal-400',
      },
    },
    secondary: {
      base: {
        light: 'bg-teal-500 text-white shadow-md border-2 border-teal-500',
        dark: 'bg-teal-400 text-white shadow-md border-2 border-teal-400',
      },
      hover: {
        light:
          'hover:bg-white hover:text-teal-500 hover:border-teal-500 hover:shadow-lg hover:-translate-y-0.5',
        dark: 'hover:bg-white hover:text-teal-500 hover:border-teal-500 hover:shadow-lg hover:-translate-y-0.5',
      },
      active: {
        light: 'active:translate-y-0 active:shadow-md',
        dark: 'active:translate-y-0 active:shadow-md',
      },
      focus: {
        light: 'focus:ring-teal-300',
        dark: 'focus:ring-teal-400',
      },
    },
    outline: {
      base: {
        light: 'bg-transparent border-2 border-teal-600 text-teal-600',
        dark: 'bg-transparent border-2 border-white text-white',
      },
      hover: {
        light:
          'hover:bg-teal-600 hover:text-white hover:shadow-md hover:-translate-y-0.5',
        dark: 'hover:bg-white hover:text-gray-900 hover:border-white hover:shadow-md hover:-translate-y-0.5',
      },
      active: {
        light: 'active:translate-y-0 active:shadow-sm',
        dark: 'active:translate-y-0 active:shadow-sm',
      },
      focus: {
        light: 'focus:ring-teal-300',
        dark: 'focus:ring-white',
      },
    },
    ghost: {
      base: {
        light: 'bg-transparent border border-teal-400 text-teal-700',
        dark: 'bg-transparent border border-white text-white',
      },
      hover: {
        light:
          'hover:bg-teal-600 hover:text-white hover:border-teal-600 hover:shadow-md hover:-translate-y-0.5',
        dark: 'hover:bg-white hover:text-teal-600 hover:border-white hover:shadow-md hover:-translate-y-0.5',
      },
      active: {
        light: 'active:translate-y-0 active:shadow-sm',
        dark: 'active:translate-y-0 active:shadow-sm',
      },
      focus: {
        light: 'focus:ring-teal-300',
        dark: 'focus:ring-white',
      },
    },
  };

  private static readonly variantConfigs: Record<
    ButtonVariant,
    ButtonStyleConfig
  > = {
    primary: {
      base: 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-lg border-2 border-transparent text-lg font-extrabold',
      hover:
        'hover:from-teal-700 hover:to-blue-700 hover:shadow-xl hover:-translate-y-1 hover:border-teal-300',
      active:
        'active:translate-y-0 active:shadow-lg active:from-teal-800 active:to-blue-800 active:before:translate-x-full active:before:duration-300',
      focus: '',
    },
    secondary: {
      base: 'bg-teal-500 text-white shadow-md',
      hover:
        'hover:bg-white hover:text-teal-500 hover:border hover:border-teal-500 hover:shadow-lg hover:-translate-y-0.5',
      active: 'active:translate-y-0 active:shadow-md',
      focus: '',
    },
    ghost: {
      base: 'bg-transparent border border-teal-400 text-teal-700',
      hover:
        'hover:bg-teal-600 hover:text-white hover:border-teal-600 hover:shadow-md hover:-translate-y-0.5',
      active: 'active:translate-y-0 active:shadow-sm',
      focus: '',
      darkBase: 'bg-transparent border border-white text-white',
      darkHover:
        'hover:bg-white hover:text-teal-600 hover:border-white hover:shadow-md hover:-translate-y-0.5',
      darkActive: 'active:translate-y-0 active:shadow-sm',
    },
    outline: {
      base: 'bg-transparent border border-teal-600 text-teal-600',
      hover:
        'hover:bg-teal-600 hover:text-white hover:shadow-md hover:-translate-y-0.5',
      active: 'active:translate-y-0 active:shadow-sm',
      focus: '',
      darkBase: 'bg-transparent border border-white text-white',
      darkHover:
        'hover:bg-white hover:text-teal-600 hover:border-white hover:shadow-md hover:-translate-y-0.5',
      darkActive: 'active:translate-y-0 active:shadow-sm',
    },
    quiz: {
      base: 'bg-gray-100 border border-gray-300 text-gray-700 hover:bg-gray-200',
      hover: 'hover:border-gray-400 hover:shadow-sm',
      active: 'active:translate-y-0 active:shadow-sm',
      focus: '',
    },
    filter: {
      base: 'px-4 py-2 text-sm font-medium rounded-full border transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500',
      hover: 'hover:shadow-md',
      active: 'active:scale-100',
      focus: '',
    },
  };

  static buildClasses(
    variant: ButtonVariant = 'primary',
    customColor?: string,
    isDarkTheme = false,
    isSelected = false,
    size: ButtonSize = 'medium'
  ): string[] {
    const config = this.variantConfigs[variant];
    const sizeClasses = this.sizeConfigs[size];

    // Special handling for filter variant
    if (variant === 'filter') {
      const baseClasses = [
        'inline-flex',
        'items-center',
        'border',
        'font-medium',
        'rounded-full',
        'transition-all',
        'duration-300',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-offset-2',
        'focus:ring-teal-500',
        'transform',
        'hover:scale-105',
        'whitespace-nowrap',
        sizeClasses,
      ];

      if (isSelected) {
        return [
          ...baseClasses,
          'bg-gradient-to-r',
          'from-teal-600',
          'to-blue-600',
          'border-teal-600',
          'text-white',
          'hover:from-teal-700',
          'hover:to-blue-700',
          'shadow-lg',
        ];
      }

      return [
        ...baseClasses,
        'bg-white/80',
        'backdrop-blur-sm',
        'border-teal-200',
        'text-teal-700',
        'hover:bg-teal-50',
        'hover:border-teal-300',
        'hover:shadow-md',
      ];
    }

    const baseClass =
      isDarkTheme && config.darkBase ? config.darkBase : config.base;
    const hoverClass =
      isDarkTheme && config.darkHover ? config.darkHover : config.hover;
    const activeClass =
      isDarkTheme && config.darkActive ? config.darkActive : config.active;

    const classes = [
      this.baseClasses,
      sizeClasses,
      this.focusClasses,
      this.interactionClasses,
      baseClass,
      hoverClass,
      activeClass,
    ];

    // Add shimmer effect for primary buttons
    if (variant === 'primary') {
      classes.push(this.shimmerClasses);
    }

    // Add selected state for quiz variant
    if (variant === 'quiz' && isSelected) {
      classes.push(
        'bg-teal-600 text-white border-teal-600 shadow-md transform scale-105'
      );
    }

    if (customColor) {
      classes.push(customColor);
    }

    return classes.flat().filter(Boolean);
  }

  static getAvailableVariants(): ButtonVariant[] {
    return Object.keys(this.variantConfigs) as ButtonVariant[];
  }

  /**
   * Build theme-aware button classes using the new theming system
   */
  static buildThemeClasses(
    variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary',
    theme: Theme = 'light',
    isSelected = false,
    isDarkContext = false,
    size: ButtonSize = 'medium'
  ): string[] {
    const themeConfig = this.themeConfigs[variant];
    const sizeClasses = this.sizeConfigs[size];
    // Resolve theme: if "auto", use isDarkContext to determine light/dark
    const resolvedTheme =
      theme === 'auto' ? (isDarkContext ? 'dark' : 'light') : theme;

    const classes = [
      this.baseClasses,
      sizeClasses,
      'focus:outline-none focus:ring-4 focus:ring-opacity-50',
      this.interactionClasses,
      themeConfig.base[resolvedTheme],
      themeConfig.hover[resolvedTheme],
      themeConfig.active[resolvedTheme],
      themeConfig.focus[resolvedTheme],
    ];

    // Add shimmer effect for primary buttons
    if (variant === 'primary') {
      classes.push(this.shimmerClasses);
    }

    if (isSelected) {
      classes.push('transform scale-105 shadow-lg');
    }

    return classes.flat().filter(Boolean);
  }

  /**
   * Get button color for theme variant
   */
  static getButtonColor(
    variant: 'primary' | 'secondary' | 'outline' | 'ghost',
    theme: Theme
  ): string {
    const themeConfig = this.themeConfigs[variant];
    const resolvedTheme = theme === 'auto' ? 'light' : theme;
    return themeConfig.base[resolvedTheme];
  }
}
