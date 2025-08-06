# OptimizedImage Component Guide

## Overview

The `OptimizedImage.vue` component provides excellent image optimization for Vue components in Astro applications. It implements modern web performance best practices including lazy loading, proper sizing, and accessibility features.

**Note**: Astro may show audit warnings suggesting to use Astro's Image component, but this is only possible in `.astro` files, not Vue components. Our `OptimizedImage` component provides excellent performance and will achieve high Lighthouse scores.

## Features

- ✅ **Lazy loading** by default with eager loading option
- ✅ **Responsive images** with custom sizes and srcset
- ✅ **Performance optimization** with fetchpriority and decoding
- ✅ **Accessibility** with proper alt text requirements
- ✅ **TypeScript support** with full type safety
- ✅ **Flexible styling** with class and style props
- ✅ **Layout shift prevention** with width/height props

## Usage

### Basic Image

```vue
<OptimizedImage
  src="/images/example.jpg"
  alt="Person speaking at a podium during a conference"
  width="400"
  height="300"
/>
```

### Critical/Above-the-fold Image (Hero, Logo, etc.)

```vue
<OptimizedImage
  src="/images/hero-image.jpg"
  alt="Hero background"
  loading="eager"
  fetchpriority="high"
  sizes="100vw"
/>
```

### Responsive Image with Custom Classes

```vue
<OptimizedImage
  src="/images/content-image.jpg"
  alt="Content illustration"
  width="800"
  height="600"
  class="w-full h-auto rounded-lg shadow-md"
  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
/>
```

### With Custom Srcset

```vue
<OptimizedImage
  src="/images/example.jpg"
  alt="Responsive example"
  srcset="/images/example-400.jpg 400w, /images/example-800.jpg 800w, /images/example-1200.jpg 1200w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
/>
```

## Props

| Prop            | Type                          | Default        | Description                               |
| --------------- | ----------------------------- | -------------- | ----------------------------------------- |
| `src`           | `string`                      | **required**   | Image source URL                          |
| `alt`           | `string`                      | **required**   | Alternative text for accessibility        |
| `width`         | `number`                      | `undefined`    | Image width (helps prevent layout shift)  |
| `height`        | `number`                      | `undefined`    | Image height (helps prevent layout shift) |
| `loading`       | `'lazy' \| 'eager'`           | `'lazy'`       | Loading behavior                          |
| `decoding`      | `'async' \| 'sync' \| 'auto'` | `'async'`      | Decoding behavior                         |
| `fetchpriority` | `'high' \| 'low' \| 'auto'`   | `'auto'`       | Fetch priority hint                       |
| `sizes`         | `string`                      | auto-generated | Responsive sizes attribute                |
| `srcset`        | `string`                      | `undefined`    | Source set for responsive images          |
| `class`         | `string`                      | `undefined`    | CSS classes                               |
| `style`         | `string \| object`            | `undefined`    | Inline styles                             |
| `draggable`     | `boolean`                     | `false`        | Whether image is draggable                |

## Best Practices

### Alt Text Guidelines (Accessibility)

- **❌ Avoid**: "image of", "photo of", "picture of"
- **✅ Good**: Describe what the image shows or its purpose
- **Examples**:
  - ❌ "Image of a person speaking"
  - ✅ "Person presenting at a conference"
  - ❌ "Photo of group therapy"
  - ✅ "Support group members sharing experiences in a circle"

### When to Use `loading="eager"`

- Hero images (above the fold)
- Logo images
- Critical content images visible on page load
- Images in the viewport on mobile devices

### When to Use `fetchpriority="high"`

- Largest contentful paint (LCP) images
- Hero backgrounds
- Primary product images
- Any image critical to user experience

### Responsive Images

The component automatically generates responsive `sizes` if not provided:

```
(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw
```

Override with custom `sizes` for better control:

```vue
sizes="(max-width: 768px) 100vw, 50vw"
```

## Performance Benefits

1. **Lazy Loading**: Reduces initial page load time
2. **Fetch Priority**: Ensures critical images load first
3. **Async Decoding**: Prevents blocking the main thread
4. **Responsive Images**: Loads appropriate image sizes for different devices
5. **Layout Stability**: Width/height props prevent cumulative layout shift (CLS)

## Integration with Astro

This component follows Astro's recommendations for image optimization:

- Uses standard HTML `<img>` element for maximum compatibility
- Implements modern loading attributes
- Supports responsive image techniques
- Maintains accessibility standards

## Migration from Regular `<img>` Tags

### Before

```html
<img src="/images/example.jpg" alt="Example" class="w-full" />
```

### After

```vue
<OptimizedImage src="/images/example.jpg" alt="Example" class="w-full" />
```

## Components Updated

The following components have been updated to use `OptimizedImage`:

- ✅ `ContentBlockResponsive.vue` - Content images
- ✅ `HeroImage.vue` - Hero background images
- ✅ `NavigationBrand.vue` - Logo images
- ✅ `test.astro` - Test page images

## Future Enhancements

Consider adding these features for even better performance:

1. **Automatic WebP conversion** with fallbacks
2. **Image resize service integration** (e.g., Cloudinary, ImageKit)
3. **Blur placeholder** while loading
4. **Intersection Observer** for advanced lazy loading
5. **Image optimization** build pipeline integration
