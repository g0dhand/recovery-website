/**
 * Universal Theming Migration Examples
 *
 * These examples show how to apply the universal theming pattern
 * to different types of components in your application.
 */

import { createDefaultTheme } from '../types/UniversalTheme';
import type {
  UniversalThemeConfig,
  BaseContentProps,
} from '../types/UniversalTheme';
import type { HeadlineElement } from '../utils/textStyles';

// ==============================================
// HERO COMPONENT MIGRATION
// ==============================================

// Before: Style-heavy interface
interface LegacyHeroProps {
  id?: string;
  headline: string;
  headlineSize?: 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl';
  headlineWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  headlineAs?: HeadlineElement;

  subHeadline?: string;
  subHeadlineSize?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  subHeadlineWeight?: 'normal' | 'medium' | 'semibold';

  copy?: string;
  copySize?: 'sm' | 'base' | 'lg';
  copyWeight?: 'normal' | 'medium';

  backgroundImage?: string;
  overlayOpacity?: number;

  theme?: 'light' | 'dark' | 'auto';
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subHeadlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  copyThemeVariant?: 'primary' | 'secondary' | 'muted';

  className?: string;
}

// After: Content-focused interface
interface HeroProps extends BaseContentProps {
  headline: string;
  headlineAs?: HeadlineElement;
  subHeadline?: string;
  copy?: string;
  backgroundImage?: string;

  // Single universal theme prop
  theme?: UniversalThemeConfig;
}

// Usage example:
const heroUsage = `
<HeroSection
  headline="Transform Your Recovery Journey"
  subHeadline="Find strength, support, and hope in our community"
  copy="Join thousands who have found their path to lasting recovery through our comprehensive programs."
  backgroundImage="/images/hero-bg.jpg"
  :theme="{
    componentType: 'hero',
    mode: 'auto',
    variant: 'full',
    animation: {
      enabled: true,
      duration: 1200,
      staggerDelay: 200
    },
    elements: {
      headline: { variant: 'accent', emphasis: 'high' },
      subheadline: { variant: 'secondary', emphasis: 'medium' },
      body: { variant: 'muted', emphasis: 'medium' }
    }
  }"
/>
`;

// ==============================================
// CARD COMPONENT MIGRATION
// ==============================================

// Before: Many style props
interface LegacyCardProps {
  title: string;
  titleSize?: 'lg' | 'xl' | '2xl';
  titleWeight?: 'medium' | 'semibold' | 'bold';
  titleColor?: string;

  description?: string;
  descriptionSize?: 'sm' | 'base' | 'lg';
  descriptionColor?: string;

  image?: {
    src: string;
    alt: string;
  };

  padding?: 'sm' | 'md' | 'lg';
  borderRadius?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';

  theme?: 'light' | 'dark';
  backgroundColor?: string;
  borderColor?: string;

  className?: string;
}

// After: Content + universal theme
interface CardProps extends BaseContentProps {
  title: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
  };

  theme?: UniversalThemeConfig;
}

// Usage example:
const cardUsage = `
<CardComponent
  title="Daily Meditation"
  description="Start your day with mindfulness and intention through guided meditation sessions."
  :image="{ src: '/images/meditation.jpg', alt: 'Peaceful meditation scene' }"
  :theme="{
    componentType: 'card',
    mode: 'light',
    variant: 'small',
    animation: {
      enabled: true,
      duration: 600
    },
    elements: {
      headline: { variant: 'primary', emphasis: 'high' },
      body: { variant: 'muted', emphasis: 'medium' }
    }
  }"
/>
`;

// ==============================================
// BANNER COMPONENT MIGRATION
// ==============================================

// Before: Specific props for each element
interface LegacyBannerProps {
  message: string;
  messageSize?: 'sm' | 'base' | 'lg';
  messageWeight?: 'normal' | 'medium' | 'semibold';
  messageAlign?: 'left' | 'center' | 'right';

  actionText?: string;
  actionHref?: string;
  actionVariant?: 'primary' | 'secondary' | 'outline';

  dismissible?: boolean;
  position?: 'top' | 'bottom' | 'fixed-top' | 'fixed-bottom';

  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;

  theme?: 'light' | 'dark' | 'warning' | 'success' | 'error';
  className?: string;
}

// After: Simplified content interface
interface BannerProps extends BaseContentProps {
  message: string;
  actionText?: string;
  actionHref?: string;
  dismissible?: boolean;
  position?: 'top' | 'bottom' | 'fixed-top' | 'fixed-bottom';

  theme?: UniversalThemeConfig;
}

// Usage example:
const bannerUsage = `
<BannerComponent
  message="Join our next group session starting Monday!"
  actionText="Register Now"
  actionHref="/register"
  :dismissible="true"
  position="top"
  :theme="{
    componentType: 'banner',
    mode: 'light',
    variant: 'compact',
    animation: {
      enabled: false // Banners typically don't need animations
    },
    elements: {
      headline: { variant: 'primary', emphasis: 'medium' },
      cta: { variant: 'accent', emphasis: 'high' }
    }
  }"
/>
`;

// ==============================================
// NAVIGATION COMPONENT MIGRATION
// ==============================================

// Before: Complex styling props
interface LegacyNavigationProps {
  logo?: {
    src: string;
    alt: string;
    href?: string;
  };

  navigationItems: Array<{
    label: string;
    href: string;
    children?: Array<{ label: string; href: string }>;
  }>;

  ctaButton?: {
    text: string;
    href: string;
    variant: 'primary' | 'secondary' | 'outline';
  };

  backgroundColor?: string;
  textColor?: string;
  linkHoverColor?: string;

  sticky?: boolean;
  transparent?: boolean;
  borderBottom?: boolean;

  mobileBreakpoint?: 'sm' | 'md' | 'lg';
  mobileMenuPosition?: 'left' | 'right' | 'full';

  theme?: 'light' | 'dark';
  className?: string;
}

// After: Content-focused with universal theming
interface NavigationProps extends BaseContentProps {
  logo?: {
    src: string;
    alt: string;
    href?: string;
  };

  navigationItems: Array<{
    label: string;
    href: string;
    children?: Array<{ label: string; href: string }>;
  }>;

  ctaButton?: {
    text: string;
    href: string;
  };

  sticky?: boolean;
  transparent?: boolean;

  theme?: UniversalThemeConfig;
}

// Usage example:
const navigationUsage = `
<NavigationComponent
  :logo="{ src: '/logo.svg', alt: 'Company Logo', href: '/' }"
  :navigationItems="[
    { label: 'Home', href: '/' },
    { label: 'Programs', href: '/programs' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact', href: '/contact' }
  ]"
  :ctaButton="{ text: 'Get Help Now', href: '/contact' }"
  :sticky="true"
  :theme="{
    componentType: 'navigation',
    mode: 'light',
    variant: 'compact',
    responsive: {
      breakpoint: 'lg',
      behavior: 'collapse'
    },
    elements: {
      headline: { variant: 'primary', emphasis: 'medium' },
      cta: { variant: 'accent', emphasis: 'high' }
    }
  }"
/>
`;

// ==============================================
// MIGRATION UTILITIES
// ==============================================

/**
 * Helper function to convert legacy theme props to universal theme config
 */
export const migrateLegacyTheme = (
  componentType: string,
  legacyProps: Record<string, any>
): UniversalThemeConfig => {
  return {
    componentType: componentType as any,
    mode: legacyProps.theme || 'light',
    variant: legacyProps.size || 'small',
    elements: {
      headline: {
        variant: legacyProps.headlineThemeVariant || 'primary',
        emphasis: legacyProps.headlineWeight === 'bold' ? 'high' : 'medium',
      },
      subheadline: {
        variant: legacyProps.subHeadlineThemeVariant || 'secondary',
        emphasis: 'medium',
      },
      body: {
        variant: legacyProps.copyThemeVariant || 'muted',
        emphasis: 'medium',
      },
    },
    animation: {
      enabled: legacyProps.animated !== false,
      duration: legacyProps.animationDuration || 800,
    },
  };
};

/**
 * Component-specific default theme creators
 */
export const componentDefaults = {
  hero: () => createDefaultTheme('hero'),
  contentBlock: () => createDefaultTheme('contentBlock'),
  card: () => createDefaultTheme('card'),
  banner: () => createDefaultTheme('banner'),
  navigation: () => createDefaultTheme('navigation'),
  footer: () => createDefaultTheme('footer'),
};

/**
 * Example of a complete component migration
 */
export const MIGRATION_CHECKLIST = `
## Component Migration Checklist

### 1. Update Types
- [ ] Create new content-focused interface extending BaseContentProps
- [ ] Add theme?: UniversalThemeConfig prop
- [ ] Keep legacy interface for backward compatibility
- [ ] Remove all style-specific props from new interface

### 2. Update Component Implementation
- [ ] Import createDefaultTheme and useUniversalThemeAdapter
- [ ] Set up default theme in defineProps
- [ ] Create resolved theme config with merged defaults
- [ ] Use useUniversalThemeAdapter to convert to existing styling system
- [ ] Update component template to use adapted styling

### 3. Update Usage
- [ ] Replace style props with theme configuration
- [ ] Use createDefaultTheme() for sensible defaults
- [ ] Override specific elements as needed
- [ ] Test responsive behavior and animations

### 4. Documentation
- [ ] Update component documentation
- [ ] Add theme configuration examples
- [ ] Document available variants and options
- [ ] Create migration guide for existing usage

### 5. Testing
- [ ] Test all theme variants (light, dark, auto)
- [ ] Test all component variants (full, small, compact)
- [ ] Test responsive behavior at different breakpoints
- [ ] Test animation configurations
- [ ] Verify backward compatibility with legacy props
`;

export { heroUsage, cardUsage, bannerUsage, navigationUsage };
