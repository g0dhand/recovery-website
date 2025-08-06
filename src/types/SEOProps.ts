export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product' | 'profile';
  ogUrl?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  twitterSite?: string;
  twitterCreator?: string;
  keywords?: string[];
  robots?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export interface PageSEOConfig extends SEOProps {
  siteName?: string;
  siteUrl?: string;
  defaultImage?: string;
  locale?: string;
}
