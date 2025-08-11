export const BUTTON_VARIANTS = {
  primary: 'primary',
  secondary: 'secondary',
  ghost: 'ghost',
  outline: 'outline',
  quiz: 'quiz',
  filter: 'filter',
} as const;

export const BUTTON_SIZES = {
  small: 'small',
  medium: 'medium',
  large: 'large',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;
export type ButtonSize = keyof typeof BUTTON_SIZES;

export type Theme = 'light' | 'dark' | 'auto';

export type CallToActionElementProps = {
  href?: string;
  copy: string;
  color?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isDarkTheme?: boolean;
  isSelected?: boolean;
  textLink?: boolean;
  // Filter button specific props
  id?: string;
  icon?: string;
  onClick?: (id?: string) => void;
  target?: string;

  // Enhanced theme properties
  theme?: Theme;
  themeVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
};
