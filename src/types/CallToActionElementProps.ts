export const BUTTON_VARIANTS = {
  primary: 'primary',
  secondary: 'secondary',
  ghost: 'ghost',
  outline: 'outline',
  quiz: 'quiz',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export type CallToActionElementProps = {
  href?: string;
  copy: string;
  color?: string;
  variant?: ButtonVariant;
  isDarkTheme?: boolean;
  isSelected?: boolean;
  textLink?: boolean;
};
