export const siteConfig = {
  siteName: 'CT Area 11 Recovery',
  siteUrl: 'https://your-domain.com', // Update this with your actual domain
  defaultImage: '/images/ct-aa-area-11-logo.png',
  twitterSite: '@YourTwitterHandle', // Update with your Twitter handle
  locale: 'en_US',
  defaultRobots: 'index, follow',

  // Default structured data for organization
  organizationSchema: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CT Area 11 Recovery',
    description:
      'Alcoholics Anonymous support and resources for Connecticut Area 11',
    url: 'https://your-domain.com',
    logo: 'https://your-domain.com/images/ct-aa-area-11-logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'support',
      areaServed: 'Connecticut',
    },
    areaServed: {
      '@type': 'State',
      name: 'Connecticut',
    },
  },
} as const;
