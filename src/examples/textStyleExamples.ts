/**
 * Examples demonstrating the enhanced text styling system
 * with responsive and theme support
 */

import { TextStyleBuilder } from '../utils/textStyles';
import type {
  ResponsiveTextSize,
  ResponsiveTextWeight,
} from '../utils/textStyles';

// Example 1: Basic responsive headline
export const heroHeadlineExample = () => {
  const responsiveSize: ResponsiveTextSize = {
    xs: '2xl', // Mobile: text-2xl
    md: '4xl', // Tablet: md:text-4xl
    lg: '5xl', // Desktop: lg:text-5xl
  };

  const responsiveWeight: ResponsiveTextWeight = {
    xs: 'bold', // Mobile: font-bold
    lg: 'extrabold', // Desktop: lg:font-extrabold
  };

  return TextStyleBuilder.buildResponsiveHeadlineClasses(
    responsiveSize,
    responsiveWeight,
    undefined, // Use theme colors
    'light'
  );
  // Result: ['text-2xl', 'md:text-4xl', 'lg:text-5xl', 'font-bold', 'lg:font-extrabold', 'text-gray-900', 'dark:text-white', 'mb-4']
};

// Example 2: Theme-aware body text
export const bodyTextExample = () => {
  // Light theme body text
  const lightBodyClasses = TextStyleBuilder.buildResponsiveBodyClasses(
    'lg',
    'normal',
    TextStyleBuilder.getBodyColor('secondary', 'light'),
    'light'
  );

  // Dark theme body text
  const darkBodyClasses = TextStyleBuilder.buildResponsiveBodyClasses(
    'lg',
    'normal',
    TextStyleBuilder.getBodyColor('secondary', 'dark'),
    'dark'
  );

  return { lightBodyClasses, darkBodyClasses };
};

// Example 3: Complex responsive configuration
export const articleHeadlineExample = () => {
  const complexResponsive = TextStyleBuilder.createResponsiveSize({
    xs: 'xl', // Small mobile
    sm: '2xl', // Large mobile
    md: '3xl', // Tablet
    lg: '4xl', // Desktop
    xl: '5xl', // Large desktop
  });

  return TextStyleBuilder.buildResponsiveHeadlineClasses(
    complexResponsive,
    'bold',
    TextStyleBuilder.getHeadlineColor('accent', 'light'),
    'light'
  );
};

// Example 4: Card content with theme support
export const cardContentExample = () => {
  const cardTitle = TextStyleBuilder.buildResponsiveHeadlineClasses(
    { xs: 'lg', md: 'xl' },
    'semibold',
    TextStyleBuilder.getHeadlineColor('primary', 'light'),
    'light'
  );

  const cardDescription = TextStyleBuilder.buildResponsiveBodyClasses(
    { xs: 'sm', md: 'base' },
    'normal',
    TextStyleBuilder.getBodyColor('muted', 'light'),
    'light'
  );

  return { cardTitle, cardDescription };
};

// Example 5: Using with Vue component props
export interface ResponsiveTextProps {
  size?: ResponsiveTextSize;
  weight?: ResponsiveTextWeight;
  theme?: 'light' | 'dark';
  variant?: 'headline' | 'body';
  colorVariant?: 'primary' | 'secondary' | 'muted' | 'accent';
}

export const generateResponsiveTextClasses = (props: ResponsiveTextProps) => {
  const {
    size,
    weight,
    theme = 'light',
    variant = 'body',
    colorVariant = 'secondary',
  } = props;

  if (variant === 'headline') {
    const color = TextStyleBuilder.getHeadlineColor(
      colorVariant as 'primary' | 'secondary' | 'accent',
      theme
    );
    return TextStyleBuilder.buildResponsiveHeadlineClasses(
      size,
      weight,
      color,
      theme
    );
  } else {
    const color = TextStyleBuilder.getBodyColor(
      colorVariant as 'primary' | 'secondary' | 'muted',
      theme
    );
    return TextStyleBuilder.buildResponsiveBodyClasses(
      size,
      weight,
      color,
      theme
    );
  }
};
