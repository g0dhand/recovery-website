# Enhanced Text Styling System

This document outlines the responsive and theme-aware enhancements to the text styling system in your Astro.js/Vue.js project.

## 🚀 New Features

### 1. **Responsive Variants**

Control text sizes and weights across different breakpoints for better responsive design.

### 2. **Theme Variants**

Automatic light/dark mode support with semantic color mapping.

## 📖 Usage Examples

### Basic Responsive Usage

```typescript
import { TextStyleBuilder } from '../utils/textStyles';

// Responsive headline that scales from mobile to desktop
const responsiveHeadline = TextStyleBuilder.buildResponsiveHeadlineClasses(
  { xs: 'xl', md: '3xl', lg: '5xl' }, // Sizes: mobile → tablet → desktop
  { xs: 'semibold', lg: 'bold' }, // Weights: mobile → desktop
  undefined, // Use default theme colors
  'light' // Light theme
);

// Result: ['text-xl', 'md:text-3xl', 'lg:text-5xl', 'font-semibold', 'lg:font-bold', 'text-gray-900', 'dark:text-white', 'mb-4']
```

### Theme-Aware Colors

```typescript
// Get theme-aware colors
const lightHeadline = TextStyleBuilder.getHeadlineColor('primary', 'light');
// Returns: "text-gray-900 dark:text-white"

const darkBody = TextStyleBuilder.getBodyColor('secondary', 'dark');
// Returns: "dark:text-gray-400"

// Build classes with theme colors
const themedClasses = TextStyleBuilder.buildResponsiveBodyClasses(
  'lg',
  'normal',
  TextStyleBuilder.getBodyColor('muted', 'light'),
  'light'
);
```

### Vue Component Integration

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { TextStyleBuilder } from '../utils/textStyles';
import type { HeadlineElementProps } from '../types/HeadlineElementProps';

const props = defineProps<HeadlineElementProps>();

const textClasses = computed(() => {
  // Use responsive classes if provided, otherwise fall back to basic
  if (props.responsiveSize || props.responsiveWeight) {
    return TextStyleBuilder.buildResponsiveHeadlineClasses(
      props.responsiveSize || props.size,
      props.responsiveWeight || props.weight,
      props.color ||
        (props.themeColorVariant
          ? TextStyleBuilder.getHeadlineColor(
              props.themeColorVariant,
              props.theme
            )
          : undefined),
      props.theme || 'light'
    );
  }

  // Fallback to basic classes for backward compatibility
  return TextStyleBuilder.buildHeadlineClasses(
    props.size,
    props.weight,
    props.color
  );
});
</script>

<template>
  <component :is="elementType" :class="textClasses">
    {{ props.copy }}
  </component>
</template>
```

## 🎨 Available Breakpoints

```typescript
type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
```

- **xs**: 475px (Custom extra small)
- **sm**: 640px (Small devices)
- **md**: 768px (Tablets)
- **lg**: 1024px (Desktops)
- **xl**: 1280px (Large desktops)
- **2xl**: 1536px (Extra large)

## 🎭 Theme Support

```typescript
type Theme = 'light' | 'dark';
```

### Color Variants

**Headlines:**

- `primary`: Main heading color (gray-900/white)
- `secondary`: Secondary heading color (gray-800/gray-100)
- `accent`: Accent color for highlights (teal-600/teal-400)

**Body Text:**

- `primary`: Primary body text (gray-700/gray-300)
- `secondary`: Secondary body text (gray-600/gray-400)
- `muted`: Muted/subtle text (gray-500/gray-500)

## 🔧 Helper Utilities

```typescript
// Create responsive configurations
const size = TextStyleBuilder.createResponsiveSize({
  xs: 'lg',
  md: 'xl',
  lg: '2xl',
});

const weight = TextStyleBuilder.createResponsiveWeight({
  xs: 'normal',
  lg: 'semibold',
});

// Type guards
TextStyleBuilder.isValidTextSize('xl'); // true
TextStyleBuilder.isValidTheme('light'); // true
TextStyleBuilder.isValidBreakpoint('md'); // true

// Get available options
TextStyleBuilder.getAvailableSizes(); // readonly TextSize[]
TextStyleBuilder.getAvailableThemes(); // readonly Theme[]
TextStyleBuilder.getAvailableBreakpoints(); // readonly Breakpoint[]
```

## 🔄 Backward Compatibility

All existing code continues to work unchanged. The new features are additive:

```typescript
// ✅ Still works - basic usage
TextStyleBuilder.buildHeadlineClasses('2xl', 'bold', 'text-blue-600');

// ✅ New - responsive usage
TextStyleBuilder.buildResponsiveHeadlineClasses(
  { xs: 'xl', lg: '2xl' },
  'bold',
  undefined,
  'light'
);
```

## 🏗️ Real-World Examples

### Hero Section

```typescript
// Large hero headline that adapts to screen size
const heroClasses = TextStyleBuilder.buildResponsiveHeadlineClasses(
  { xs: '2xl', sm: '3xl', md: '4xl', lg: '5xl', xl: '6xl' },
  { xs: 'bold', lg: 'extrabold' },
  TextStyleBuilder.getHeadlineColor('primary', 'light'),
  'light'
);
```

### Article Content

```typescript
// Readable article text with responsive sizing
const articleClasses = TextStyleBuilder.buildResponsiveBodyClasses(
  { xs: 'base', md: 'lg' },
  'normal',
  TextStyleBuilder.getBodyColor('primary', 'light'),
  'light'
);
```

### Card Components

```typescript
// Card title and description with theme support
const cardTitle = TextStyleBuilder.buildResponsiveHeadlineClasses(
  { xs: 'lg', md: 'xl' },
  'semibold',
  TextStyleBuilder.getHeadlineColor('secondary', 'light'),
  'light'
);

const cardDesc = TextStyleBuilder.buildResponsiveBodyClasses(
  { xs: 'sm', md: 'base' },
  'normal',
  TextStyleBuilder.getBodyColor('muted', 'light'),
  'light'
);
```

## 🎯 Benefits for Your Astro.js/Vue.js Project

1. **Consistent Responsive Design**: Unified approach to text scaling across breakpoints
2. **Automatic Dark Mode**: Built-in light/dark theme support without additional CSS
3. **Type Safety**: Full TypeScript support with IntelliSense
4. **Backward Compatible**: Existing components continue working unchanged
5. **Performance**: Generates optimized Tailwind CSS classes
6. **Maintainable**: Centralized configuration for easy updates
7. **Framework Agnostic**: Works in both Astro components and Vue components

## 📝 Migration Guide

To leverage the new features in existing components:

1. **Add optional responsive props** to your component interfaces
2. **Use conditional logic** to choose between basic and responsive builders
3. **Gradually migrate** components to use theme-aware colors
4. **Test thoroughly** across different screen sizes and themes

The system is designed to be adopted incrementally without breaking existing functionality.
