import type { ButtonVariant } from '../types/CallToActionElementProps';

export interface ButtonStyleConfig {
  base: string;
  hover: string;
  active: string;
  focus: string;
}

export class ButtonStyleBuilder {
  private static readonly baseClasses =
    'px-8 py-3 rounded-lg font-bold transition-all duration-300 ease-out transform cursor-pointer select-none';
  private static readonly focusClasses =
    'focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-50';
  private static readonly interactionClasses =
    'hover:scale-105 active:scale-95';

  private static readonly variantConfigs: Record<
    ButtonVariant,
    ButtonStyleConfig
  > = {
    primary: {
      base: 'bg-teal-600 text-white shadow-md',
      hover:
        'hover:bg-white hover:text-teal-600 hover:border hover:border-teal-600 hover:shadow-lg hover:-translate-y-0.5',
      active: 'active:translate-y-0 active:shadow-md',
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
    },
    outline: {
      base: 'bg-transparent border border-teal-600 text-teal-600',
      hover:
        'hover:bg-teal-600 hover:text-white hover:shadow-md hover:-translate-y-0.5',
      active: 'active:translate-y-0 active:shadow-sm',
      focus: '',
    },
  };

  static buildClasses(
    variant: ButtonVariant = 'primary',
    customColor?: string
  ): string[] {
    const config = this.variantConfigs[variant];

    const classes = [
      this.baseClasses,
      this.focusClasses,
      this.interactionClasses,
      config.base,
      config.hover,
      config.active,
    ];

    if (customColor) {
      classes.push(customColor);
    }

    return classes;
  }

  static getAvailableVariants(): ButtonVariant[] {
    return Object.keys(this.variantConfigs) as ButtonVariant[];
  }
}
