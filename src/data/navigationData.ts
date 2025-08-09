// Navigation configuration data
export interface NavigationItem {
  href: string;
  label: string;
  title: string;
  isExternal?: boolean;
  submenu?: NavigationItem[];
  icon?: string;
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
    label: 'Find meetings',
    title: 'Find recovery meetings',
  },
  {
    href: '/self-assessment',
    label: 'Self Assessment',
    title: 'Take self assessment quiz',
    icon: 'check',
  },
  {
    href: '/resources',
    label: 'Resources',
    title: 'Explore recovery resources',
    submenu: [
      {
        href: '/resources/newcomers',
        label: 'Newcomers',
        title: 'Resources for newcomers to AA',
      },
      {
        href: '/resources/young-people',
        label: 'Young People',
        title: 'Resources for young people in AA',
      },
      {
        href: '/resources/sponsors',
        label: 'Sponsorship',
        title: 'Information about sponsorship',
      },
      {
        href: '/resources/daily-reflections',
        label: 'Daily Reflections',
        title: 'Daily Reflections and Meditation',
      },
      {
        href: '/resources/literature',
        label: 'Literature',
        title: 'AA Literature and Publications',
      },
      {
        href: '/resources/publications',
        label: 'Publications',
        title: 'Newsletters, announcements, and publications',
      },
      {
        href: '/resources/contributions',
        label: '7th Tradition',
        title: '7th Tradition Contributions - Support AA',
      },
    ],
  },
  {
    href: '/events',
    label: 'Events',
    title: 'View upcoming events',
    icon: 'calendar',
    submenu: [
      {
        href: '/events/event-form',
        label: 'Submit Event',
        title: 'Submit an event to the calendar',
      },
      {
        href: '/events/non-area-11',
        label: 'Non-Area 11 Events',
        title: 'Events outside of Area 11',
      },
      {
        href: '/events/event-submission-guidelines',
        label: 'Event Submission Guidelines',
        title: 'Guidelines for submitting events',
      },
    ],
  },
  {
    href: '/about',
    label: 'About',
    title: 'Learn about Connecticut AA Area 11',
    submenu: [
      {
        href: '/about/service',
        label: 'Service',
        title: 'Get involved in service',
      },
      {
        href: '/contact',
        label: 'Contact Us',
        title: 'Get in touch with us',
      },
      {
        href: '/about/area-11',
        label: 'Area 11',
        title: 'About Connecticut AA Area 11',
      },
      {
        href: '/about/districts',
        label: 'Districts',
        title: 'Area 11 Districts',
      },
      {
        href: '/about/history',
        label: 'History',
        title: 'History of AA in Connecticut',
      },
    ],
  },
  {
    href: 'https://www.aa.org/',
    label: 'AA Website',
    title: 'Visit the AA website',
    isExternal: true,
    icon: 'globe',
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
