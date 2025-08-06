# SEO Implementation Guide

This project now includes comprehensive SEO support using modern best practices for Astro and Vue applications.

## 🎯 Features Implemented

### Core SEO Components

- **SEO.astro**: Reusable SEO component with all essential meta tags
- **Enhanced Layout**: Updated Layout.astro with SEO prop support
- **TypeScript Types**: Fully typed SEO props for better DX

### Meta Tags Included

- ✅ Primary meta tags (title, description, keywords, robots)
- ✅ Open Graph tags for social media sharing
- ✅ Twitter Card meta tags
- ✅ Canonical URLs for duplicate content prevention
- ✅ JSON-LD structured data for rich snippets

### Page-Specific SEO

- ✅ Home page with organization schema
- ✅ Meeting finder with web application schema
- ✅ Self-assessment with health application schema

## 📁 File Structure

```
src/
├── components/
│   └── SEO.astro                     # Reusable SEO component
├── config/
│   └── siteConfig.ts                 # Global site configuration
├── content/
│   └── seo/                         # SEO data for each page
│       ├── homeSEO.json
│       ├── meetingFinderSEO.json
│       └── selfAssessmentSEO.json
├── types/
│   └── SEOProps.ts                   # TypeScript interfaces
├── utils/
│   └── seoHelpers.ts                 # SEO utility functions
└── layouts/
    └── Layout.astro                  # Updated with SEO support
```

## 🚀 Usage

### Basic Page SEO

```astro
---
import Layout from '../layouts/Layout.astro';
import pageSEO from '../content/seo/pageSEO.json';
import type { SEOProps } from '../types/SEOProps';
---

<Layout seo={pageSEO as SEOProps}>
  <!-- Your page content -->
</Layout>
```

### Dynamic SEO with Helpers

```astro
---
import { generatePageSEO } from '../utils/seoHelpers';

const seoData = generatePageSEO(
  'Page Title',
  'Page description',
  '/page-path',
  { keywords: ['keyword1', 'keyword2'] }
);
---

<Layout seo={seoData}>
  <!-- Your page content -->
</Layout>
```

## 🛠 Configuration

### Update Site Settings

Edit `src/config/siteConfig.ts`:

```typescript
export const siteConfig = {
  siteName: 'Your Site Name',
  siteUrl: 'https://your-domain.com', // ⚠️ UPDATE THIS
  defaultImage: '/images/your-logo.png',
  twitterSite: '@YourHandle', // ⚠️ UPDATE THIS
  // ... other settings
};
```

### Customize robots.txt

Update `public/robots.txt` with your domain:

```
Sitemap: https://your-domain.com/sitemap.xml
```

## 📊 SEO Features by Page

### Home Page (`/`)

- Organization schema markup
- Primary brand keywords
- Social media optimization

### Meeting Finder (`/meeting-finder`)

- Web application schema
- Service directory schema
- Location-based keywords

### Self Assessment (`/self-assessment`)

- Health application schema
- Privacy-focused meta tags
- Assessment tool keywords

## 🔍 Testing Your SEO

### Recommended Tools

1. **Google Search Console** - Monitor search performance
2. **Rich Results Test** - Test structured data
3. **Facebook Sharing Debugger** - Test Open Graph tags
4. **Twitter Card Validator** - Test Twitter cards

### Quick Tests

```bash
# Test meta tags
curl -s "http://localhost:4321/" | grep -i "<meta"

# Test structured data
curl -s "http://localhost:4321/" | grep -i "application/ld+json"
```

## 🚨 Before Going Live

### Required Updates

1. **Domain**: Update `siteConfig.siteUrl` with your actual domain
2. **Social**: Update Twitter handle in `siteConfig.twitterSite`
3. **Images**: Ensure all image paths exist and are optimized
4. **Robots.txt**: Update sitemap URL with your domain

### Optional Enhancements

1. **Sitemap**: Consider adding Astro sitemap integration
2. **Analytics**: Add Google Analytics or similar
3. **Schema**: Add more specific schemas for your content
4. **Breadcrumbs**: Implement breadcrumb navigation

## 📈 Monitoring & Maintenance

### Regular Checks

- [ ] Monitor Google Search Console for errors
- [ ] Test structured data with Google's Rich Results Test
- [ ] Validate Open Graph tags when sharing on social media
- [ ] Check page load speeds (Core Web Vitals)

### Content Updates

- [ ] Review and update meta descriptions quarterly
- [ ] Add new keywords based on search performance
- [ ] Update structured data when content changes
- [ ] Refresh social media images periodically

## 🆘 Troubleshooting

### Common Issues

1. **Missing meta tags**: Check if SEO prop is passed to Layout
2. **Broken structured data**: Validate JSON-LD with Google's tool
3. **Wrong canonical URLs**: Verify siteConfig.siteUrl is correct
4. **Social sharing issues**: Test with platform-specific debuggers

---

_This SEO implementation follows current best practices and is compatible with Astro 4+ and Vue 3._
