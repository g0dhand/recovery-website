export type SemanticColor =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'white';

export type ColorVariant = 'light' | 'normal' | 'dark';

export interface ColorConfig {
  semantic: Record<SemanticColor, Record<ColorVariant, string>>;
  defaults: {
    headline: SemanticColor;
    body: SemanticColor;
    button: SemanticColor;
  };
}

export class ColorBuilder {
  private static readonly config: ColorConfig = {
    semantic: {
      primary: {
        light: 'text-teal-400',
        normal: 'text-teal-600',
        dark: 'text-teal-800',
      },
      secondary: {
        light: 'text-gray-400',
        normal: 'text-gray-600',
        dark: 'text-gray-800',
      },
      muted: {
        light: 'text-gray-300',
        normal: 'text-gray-500',
        dark: 'text-gray-700',
      },
      accent: {
        light: 'text-blue-400',
        normal: 'text-blue-600',
        dark: 'text-blue-800',
      },
      success: {
        light: 'text-green-400',
        normal: 'text-green-600',
        dark: 'text-green-800',
      },
      warning: {
        light: 'text-yellow-400',
        normal: 'text-yellow-600',
        dark: 'text-yellow-800',
      },
      error: {
        light: 'text-red-400',
        normal: 'text-red-600',
        dark: 'text-red-800',
      },
      info: {
        light: 'text-cyan-400',
        normal: 'text-cyan-600',
        dark: 'text-cyan-800',
      },
      white: {
        light: 'text-white',
        normal: 'text-white',
        dark: 'text-white',
      },
    },
    defaults: {
      headline: 'primary',
      body: 'secondary',
      button: 'primary',
    },
  };

  static getColor(
    semantic?: SemanticColor | string,
    variant: ColorVariant = 'normal'
  ): string {
    // If it's already a Tailwind class, return as-is for backward compatibility
    if (semantic?.startsWith('text-')) {
      return semantic;
    }

    // If it's a semantic color, convert it
    if (semantic && this.isSemanticColor(semantic)) {
      return this.config.semantic[semantic][variant];
    }

    // Default fallback
    return this.config.semantic[this.config.defaults.body][variant];
  }

  static getHeadlineColor(
    semantic?: SemanticColor | string,
    variant: ColorVariant = 'dark'
  ): string {
    if (!semantic) {
      return this.config.semantic[this.config.defaults.headline][variant];
    }
    return this.getColor(semantic, variant);
  }

  static getBodyColor(
    semantic?: SemanticColor | string,
    variant: ColorVariant = 'normal'
  ): string {
    if (!semantic) {
      return this.config.semantic[this.config.defaults.body][variant];
    }
    return this.getColor(semantic, variant);
  }

  private static isSemanticColor(color: string): color is SemanticColor {
    return Object.keys(this.config.semantic).includes(color);
  }

  static getAvailableColors(): SemanticColor[] {
    return Object.keys(this.config.semantic) as SemanticColor[];
  }

  static getAvailableVariants(): ColorVariant[] {
    return ['light', 'normal', 'dark'];
  }
}
