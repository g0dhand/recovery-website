import type { Theme } from './CallToActionElementProps';
import type { TextSize, TextWeight } from '../utils/textStyles';

export interface BannerLink {
  text: string;
  href: string;
  // Enhanced theme properties for CTA
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  themeVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  theme?: Theme;
  textLink?: boolean;
}

export interface BannerElementProps {
  isActive?: boolean;
  text?: string;
  link?: BannerLink;

  // Legacy properties (backward compatible)
  backgroundColor?: 'amber' | 'red' | 'blue' | 'green' | 'gray';
  textColor?: 'white' | 'black' | 'gray';
  priority?: 'high' | 'medium' | 'low';

  // Enhanced theme properties
  theme?: Theme;
  textThemeVariant?: 'primary' | 'secondary' | 'muted';
  textSize?: TextSize;
  textWeight?: TextWeight;

  // Layout and styling
  className?: string;
  containerClasses?: string;
}
