# Universal Theming System Guide

## Overview

The Universal Theming System is a comprehensive approach to component styling that separates content from presentation concerns. This system enables:

- **Headless-ready architecture**: Components only receive content and theme configuration
- **Consistent theming**: Unified API across all components
- **Flexible customization**: Granular control over individual elements
- **Future-proof design**: Easy migration to headless CMS or different UI frameworks

## Core Concepts

### 1. Content vs. Presentation Separation

**Before (Style-heavy props):**

```typescript
<ContentBlock
  headline="Our Services"
  headlineSize="3xl"
  headlineWeight="bold"
  headlineColor="primary"
  headlineColorVariant="dark"
  subHeadline="What we offer"
  subHeadlineSize="xl"
  subHeadlineWeight="semibold"
  copy="Detailed description..."
  copySize="lg"
  copyWeight="normal"
  theme="light"
  headlineThemeVariant="primary"
  subHeadlineThemeVariant="secondary"
  copyThemeVariant="muted"
/>
```

**After (Content + Universal Theme):**

```typescript
<ContentBlock
  headline="Our Services"
  subHeadline="What we offer"
  copy="Detailed description..."
  :theme="{
    componentType: 'contentBlock',
    mode: 'light',
    variant: 'medium',
    elements: {
      headline: { variant: 'primary', emphasis: 'high' },
      subheadline: { variant: 'secondary', emphasis: 'medium' },
      body: { variant: 'muted', emphasis: 'medium' }
    }
  }"
/>
```

### 2. Universal Theme Configuration

```typescript
interface UniversalThemeConfig {
  // Core theming
  mode?: 'light' | 'dark' | 'auto';
  componentType: ComponentType;
  variant?: 'full' | 'small' | 'compact';

  // Animation preferences
  animation?: {
    enabled?: boolean;
    duration?: number;
    delay?: number;
    staggerDelay?: number;
    easing?: AnimationEasing;
  };

  // Responsive behavior
  responsive?: {
    breakpoint?: 'sm' | 'md' | 'lg' | 'xl';
    behavior?: 'stack' | 'side-by-side' | 'hide' | 'collapse';
    customBreakpoints?: {
      tablet?: number;
      desktop?: number;
    };
  };

  // Element-specific overrides
  elements?: Partial<
    Record<
      ElementType,
      {
        variant?: 'primary' | 'secondary' | 'accent' | 'muted';
        emphasis?: 'low' | 'medium' | 'high';
      }
    >
  >;

  // Layout context
  hasImage?: boolean;
  layout?: string;
  backgroundColor?: string;
  alignment?: 'center' | 'left' | 'right';
}
```

## Migration Strategy

### Phase 1: Create Content-Only Interfaces

1. **Define content interfaces** that extend `BaseContentProps`:

```typescript
interface HeroContentProps extends BaseContentProps {
  headline: string;
  subHeadline?: string;
  copy?: string;
  ctas?: CallToAction[];
  backgroundImage?: ImageConfig;
}
```

2. **Create legacy interfaces** for backward compatibility:

```typescript
interface LegacyHeroProps {
  // All existing style props...
  headlineSize?: TextSize;
  headlineWeight?: TextWeight;
  // ... etc
}
```

### Phase 2: Update Component Props

Replace style-heavy props with universal theme config:

```typescript
// Before
interface ContentBlockProps {
  headline: string;
  headlineSize?: TextSize;
  headlineWeight?: TextWeight;
  headlineColor?: SemanticColor;
  // ... 20+ more style props
}

// After
interface ContentBlockProps extends BaseContentProps {
  headline: string;
  subHeadline?: string;
  copy: string;
  image?: ContentBlockImage;
  layout?: ContentBlockLayout;

  // Single theming prop replaces all style props
  theme?: UniversalThemeConfig;
}
```

### Phase 3: Update Component Implementation

Use the universal theme adapter for compatibility:

```typescript
<script setup lang="ts">
import { useUniversalThemeAdapter } from '../../utils/universalThemeAdapter';
import { createDefaultTheme } from '../../types/UniversalTheme';

const props = withDefaults(defineProps<ContentBlockProps>(), {
  theme: () => createDefaultTheme('contentBlock'),
});

// Merge defaults with user overrides
const resolvedThemeConfig = computed(() => ({
  ...createDefaultTheme('contentBlock'),
  ...props.theme,
  hasImage: Boolean(props.image),
  layout: props.layout,
}));

// Adapt to existing styling system
const adaptedStylesConfig = computed(() =>
  useUniversalThemeAdapter(resolvedThemeConfig.value, {
    isVisible: isVisible.value,
  })
);

// Use existing styling composable
const { /* styling properties */ } = useComponentStyles(adaptedStylesConfig.value);
</script>
```

## Usage Examples

### Basic Content Block

```vue
<ContentBlockResponsive
  headline="Welcome to Our Site"
  copy="This is a simple content block with default theming."
  :theme="{
    componentType: 'contentBlock',
    mode: 'light',
    variant: 'small',
  }"
/>
```

### Advanced Hero Section

```vue
<HeroSection
  headline="Transform Your Business"
  subHeadline="With our innovative solutions"
  copy="Discover how we can help you achieve your goals..."
  :ctas="[
    { copy: 'Get Started', href: '/signup', variant: 'primary' },
    { copy: 'Learn More', href: '/about', variant: 'outline' },
  ]"
  :theme="{
    componentType: 'hero',
    mode: 'auto',
    variant: 'full',
    animation: {
      enabled: true,
      duration: 1200,
      staggerDelay: 200,
    },
    responsive: {
      breakpoint: 'lg',
      behavior: 'stack',
    },
    elements: {
      headline: { variant: 'accent', emphasis: 'high' },
      subheadline: { variant: 'secondary', emphasis: 'medium' },
      body: { variant: 'muted', emphasis: 'medium' },
      cta: { variant: 'accent', emphasis: 'high' },
    },
  }"
/>
```

### Dark Theme Card

```vue
<CardComponent
  headline="Feature Card"
  copy="This card uses a dark theme with custom animations."
  :theme="{
    componentType: 'card',
    mode: 'dark',
    variant: 'small',
    animation: {
      enabled: true,
      duration: 600,
      easing: 'ease-out',
    },
    elements: {
      headline: { variant: 'primary', emphasis: 'high' },
      body: { variant: 'muted', emphasis: 'low' },
    },
  }"
/>
```

### Custom Responsive Behavior

```vue
<FeaturedEvents
  headline="Upcoming Events"
  :events="eventsList"
  :theme="{
    componentType: 'featuredEvents',
    mode: 'light',
    variant: 'full',
    responsive: {
      breakpoint: 'xl',
      behavior: 'side-by-side',
      customBreakpoints: {
        tablet: 1024,
        desktop: 1440,
      },
    },
    elements: {
      headline: { variant: 'primary', emphasis: 'high' },
    },
  }"
/>
```

## Default Theme Presets

The system includes sensible defaults for each component type:

```typescript
// Hero sections - Large, dramatic
createDefaultTheme('hero') = {
  mode: 'auto',
  variant: 'full',
  animation: { duration: 1200, staggerDelay: 200 },
  elements: {
    headline: { variant: 'primary', emphasis: 'high' },
    subheadline: { variant: 'secondary', emphasis: 'medium' },
    cta: { variant: 'accent', emphasis: 'high' },
  },
};

// Content blocks - Moderate sizing
createDefaultTheme('contentBlock') = {
  mode: 'light',
  variant: 'small',
  animation: { duration: 800, staggerDelay: 100 },
  elements: {
    headline: { variant: 'primary', emphasis: 'high' },
    body: { variant: 'primary', emphasis: 'medium' },
  },
};

// Cards - Compact and efficient
createDefaultTheme('card') = {
  mode: 'light',
  variant: 'small',
  animation: { duration: 600 },
  elements: {
    headline: { variant: 'primary', emphasis: 'high' },
    body: { variant: 'muted', emphasis: 'medium' },
  },
};
```

## Headless CMS Integration

When using with a headless CMS, theme configurations can be stored as JSON:

```json
{
  "componentType": "contentBlock",
  "mode": "light",
  "variant": "medium",
  "animation": {
    "enabled": true,
    "duration": 800
  },
  "elements": {
    "headline": {
      "variant": "primary",
      "emphasis": "high"
    },
    "body": {
      "variant": "muted",
      "emphasis": "medium"
    }
  }
}
```

This JSON can be passed directly to the component's `theme` prop.

## Benefits

1. **Consistency**: All components use the same theming API
2. **Maintainability**: Theme changes happen in one place
3. **Developer Experience**: Fewer props to remember and configure
4. **Performance**: Reduced prop drilling and computed calculations
5. **Flexibility**: Easy to override specific elements while maintaining defaults
6. **Future-Proof**: Ready for headless architecture and different UI frameworks
7. **Type Safety**: Full TypeScript support with intelligent autocomplete

## Next Steps

1. **Apply to all components**: Gradually migrate hero, banner, card, and other components
2. **Enhance theme builder**: Create visual theme configuration tools
3. **CMS integration**: Build theme configuration interfaces for content editors
4. **Performance optimization**: Implement theme caching and memoization
5. **Documentation**: Create comprehensive examples and best practices guide

This universal theming system transforms component architecture from style-heavy to content-focused, making the application truly ready for headless deployment and future scaling.
