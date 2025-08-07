# Banner Component Enhanced Theming Guide

## Overview

The `BannerContent.vue` and `BannerElement.vue` components have been enhanced with the same responsive and theming capabilities as other components, providing a consistent design system and full headless architecture.

## Key Enhancements

### 🎨 **Theme-Aware Styling**

- Light and dark theme support with auto-detection
- Consistent color palette with brand guidelines
- High-contrast combinations for accessibility

### 📱 **Responsive Design**

- Adaptive text sizing across breakpoints
- Enhanced typography using TextStyleBuilder
- Flexible container layout

### 🎯 **Headless Architecture**

- All styling decisions controlled through JSON
- Zero hardcoded presentation logic
- Marketing team can control banners without code changes

## Component Structure

### BannerElement.vue

- **Purpose**: Container wrapper with visibility logic
- **Responsibilities**:
  - Banner visibility management
  - Legacy shimmer effects
  - Props distribution to BannerContent

### BannerContent.vue

- **Purpose**: Content rendering with enhanced theming
- **Responsibilities**:
  - Theme-aware text rendering via BodyElement
  - Enhanced CTA button implementation
  - Responsive layout management

## Props Reference

### Core Content Props

```typescript
{
  isActive?: boolean;           // Show/hide banner
  text?: string;               // Banner text content
  link?: BannerLink;           // Enhanced CTA configuration
}
```

### Enhanced Theme Props

```typescript
{
  theme?: 'light' | 'dark' | 'auto';              // Theme context
  textThemeVariant?: 'primary' | 'secondary' | 'muted';  // Text styling
  textSize?: TextSize;                             // Responsive text size
  textWeight?: TextWeight;                         // Font weight
  containerClasses?: string;                       // Custom container styling
  className?: string;                              // Additional CSS classes
}
```

### Legacy Props (Backward Compatible)

```typescript
{
  backgroundColor?: 'amber' | 'red' | 'blue' | 'green' | 'gray';
  textColor?: 'white' | 'black' | 'gray';
  priority?: 'high' | 'medium' | 'low';
}
```

### Enhanced CTA Link Props

```typescript
{
  text: string;                                    // Link text
  href: string;                                    // Link destination
  variant?: ButtonVariant;                         // Legacy button variant
  themeVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';  // Theme variant
  theme?: Theme;                                   // Theme context
  textLink?: boolean;                              // Render as text link vs button
}
```

## JSON Configuration Examples

### Basic Banner (Legacy Compatible)

```json
{
  "isActive": true,
  "text": "Book Sale Event Today!",
  "link": {
    "text": "Learn More",
    "href": "/events"
  },
  "backgroundColor": "blue"
}
```

### Enhanced Themed Banner

```json
{
  "isActive": true,
  "text": "Crisis Support Available 24/7. You're not alone.",
  "link": {
    "text": "Get Help Now",
    "href": "tel:1-866-783-7712",
    "variant": "primary",
    "themeVariant": "primary",
    "theme": "auto",
    "textLink": false
  },
  "backgroundColor": "red",
  "theme": "auto",
  "textThemeVariant": "primary",
  "textSize": "lg",
  "textWeight": "semibold",
  "containerClasses": "py-4"
}
```

### Text Link Style Banner

```json
{
  "isActive": true,
  "text": "Read inspiring recovery stories from our community.",
  "link": {
    "text": "Browse Stories",
    "href": "/stories",
    "themeVariant": "secondary",
    "theme": "light",
    "textLink": true
  },
  "backgroundColor": "amber",
  "theme": "dark",
  "textThemeVariant": "primary"
}
```

## Theme Resolution Logic

### Auto Theme Detection

```typescript
// Determines theme based on background color
if (backgroundColor === 'blue' || backgroundColor === 'red') {
  return 'dark'; // Light text on dark backgrounds
}
return 'light'; // Dark text on light backgrounds
```

### Text Styling

- Uses `BodyElement` with theme-aware colors
- Responsive sizing with TextStyleBuilder
- Maintains accessibility contrast ratios

### CTA Button Styling

- Inherits banner theme context
- Supports all button theme variants
- Text links styled consistently with theme

## Usage Examples

### Component Usage

```vue
<!-- Spread all props for full headless control -->
<BannerElement v-bind="bannerData" />

<!-- Or specific props -->
<BannerContent
  :text="bannerData.text"
  :link="bannerData.link"
  :theme="bannerData.theme"
  :text-theme-variant="bannerData.textThemeVariant"
/>
```

### Data-Driven Implementation

```typescript
// In your page/component
import bannerVariations from '../content/bannerVariations.json';

const activeBanner = computed(() =>
  bannerVariations.variations.find((banner) => banner.isActive)
);
```

## Migration Guide

### Existing Banners

All existing banner implementations continue to work without changes due to backward compatibility.

### Adopting Enhanced Theming

1. **Add theme props to JSON:**

   ```json
   {
     // Existing props...
     "theme": "auto",
     "textThemeVariant": "primary",
     "link": {
       "text": "Action",
       "href": "/path",
       "themeVariant": "outline",
       "theme": "auto"
     }
   }
   ```

2. **Component usage stays the same:**
   ```vue
   <BannerElement v-bind="bannerData" />
   ```

## Best Practices

### Theme Consistency

- Use `theme="auto"` for adaptive theming
- Match CTA theme to banner context
- Prefer semantic theme variants over legacy properties

### Content Management

- Store all banner configurations in JSON files
- Use descriptive IDs for banner variations
- Leverage TypeScript for configuration validation

### Accessibility

- High-contrast color combinations are enforced
- Text sizing adapts to screen size
- Focus states handled automatically

## Available Banner Variations

See `bannerVariations.json` for complete examples including:

- Emergency/crisis banners (red background, high priority)
- Event announcements (blue background, medium priority)
- Information banners (green/amber background, low priority)
- Text-link style banners for subtle promotion

## Architecture Benefits

1. **Maintainability**: Consistent theming system across all components
2. **Scalability**: Easy to add new banner types and themes
3. **Flexibility**: JSON-driven configuration for non-developers
4. **Accessibility**: Built-in high-contrast and responsive design
5. **Performance**: Efficient theme resolution and rendering

This enhancement brings the banner system in line with the advanced theming capabilities while maintaining full backward compatibility and adding powerful new customization options.
