import { siteConfig } from '../config/siteConfig';
import type { SEOProps } from '../types/SEOProps';

interface GenerateSEOOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

export function generateSEO(options: GenerateSEOOptions): SEOProps {
  const {
    title,
    description,
    path = '',
    keywords = [],
    ogImage,
    jsonLd,
    noIndex = false,
  } = options;

  const fullUrl = `${siteConfig.siteUrl}${path}`;
  const imageUrl = ogImage
    ? `${siteConfig.siteUrl}${ogImage}`
    : `${siteConfig.siteUrl}${siteConfig.defaultImage}`;

  return {
    title,
    description,
    canonical: fullUrl,
    ogTitle: title,
    ogDescription: description,
    ogImage: imageUrl,
    ogUrl: fullUrl,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterSite: siteConfig.twitterSite,
    keywords,
    robots: noIndex ? 'noindex, nofollow' : siteConfig.defaultRobots,
    structuredData: jsonLd,
  };
}

export function generatePageSEO(
  title: string,
  description: string,
  path?: string,
  additionalOptions?: Partial<GenerateSEOOptions>
): SEOProps {
  return generateSEO({
    title: `${title} | ${siteConfig.siteName}`,
    description,
    path,
    ...additionalOptions,
  });
}

export function generateMeetingListingSchema(meetings: unknown[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AA Meetings in Connecticut Area 11',
    description: 'List of Alcoholics Anonymous meetings in Connecticut Area 11',
    numberOfItems: meetings.length,
    itemListElement: meetings.map((meeting, index) => ({
      '@type': 'Event',
      position: index + 1,
      name: (meeting as { name: string }).name,
      description: 'Alcoholics Anonymous meeting',
      eventStatus: 'https://schema.org/EventScheduled',
    })),
  };
}
