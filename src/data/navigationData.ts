// Navigation configuration data
export interface NavigationItem {
  href: string;
  label: string;
  title: string;
  isExternal?: boolean;
}

export interface BrandConfig {
  logo: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  text: string;
  homeUrl: string;
  homeTitle: string;
}

// Main navigation items
export const navigationItems: NavigationItem[] = [
  {
    href: '/meeting-finder',
    label: 'Meeting Finder',
    title: 'Find recovery meetings',
  },
  {
    href: '/self-assessment',
    label: 'Self Assessment',
    title: 'Take self assessment quiz',
  },
];

// Brand/Logo configuration
export const brandConfig: BrandConfig = {
  logo: {
    src: '/images/ct-aa-area-11-logo.png',
    alt: 'Connecticut AA Area 11 Logo',
    height: 40, // in pixels for reference
  },
  text: 'Connecticut AA',
  homeUrl: '/',
  homeTitle: 'Go to Home page',
};

// Navigation configuration
export const navigationConfig = {
  ariaLabel: 'Main navigation',
  mobileBreakpoint: 768, // px
} as const;
