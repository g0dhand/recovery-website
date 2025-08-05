export type TextSize =
  | 'sm'
  | 'base'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl';
export type TextWeight =
  | 'thin'
  | 'extralight'
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'extrabold'
  | 'black';
export type HeadlineElement =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'div'
  | 'span';
export type BodyElement = 'p' | 'div' | 'span' | 'section' | 'article';

export interface TextStyleConfig {
  size: Record<TextSize, string>;
  weight: Record<TextWeight, string>;
  defaults: {
    body: {
      size: TextSize;
      weight: TextWeight;
      color: string;
      spacing: string;
      element: BodyElement;
    };
    headline: {
      size: TextSize;
      weight: TextWeight;
      color: string;
      spacing: string;
      element: HeadlineElement;
    };
  };
}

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

  static getDefaultBodyElement(): BodyElement {
    return this.config.defaults.body.element;
  }

  static getDefaultHeadlineElement(): HeadlineElement {
    return this.config.defaults.headline.element;
  }

  static getAvailableSizes(): TextSize[] {
    return Object.keys(this.config.size) as TextSize[];
  }

  static getAvailableWeights(): TextWeight[] {
    return Object.keys(this.config.weight) as TextWeight[];
  }
}
