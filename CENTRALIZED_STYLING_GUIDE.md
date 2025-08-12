# Centralized Component Styling System

## Overview

This guide demonstrates how to refactor component styling logic from individual component scripts into a centralized, reusable system. This approach follows modern Vue.js and React best practices for maintainable, scalable styling.

## The Problem

### Before (❌ Anti-pattern)

```vue
<script setup lang="ts">
// EVERY component had 200+ lines of styling logic:

const resolvedTheme = computed(() => {
  if (props.theme && props.theme !== 'auto') {
    return props.theme;
  }
  if (props.theme === 'auto' || !props.theme) {
    return props.image ? 'dark' : 'light';
  }
  return 'light';
});

const containerClasses = computed(() => {
  const variant = props.variant || 'full';
  // 50+ lines of complex logic here...
  return getResponsiveClasses({
    mobile: [
      /*... many classes ...*/
    ],
    tablet: [
      /*... many classes ...*/
    ],
    desktop: [
      /*... many classes ...*/
    ],
  });
});

const headlineClasses = computed(() => {
  // Another 30+ lines...
});

const subheadlineClasses = computed(() => {
  // Another 30+ lines...
});
// ... and so on
</script>
```

**Problems:**

- ❌ Code duplication across components
- ❌ Hard to maintain consistency
- ❌ Updates require changing multiple files
- ❌ Can't easily test styling logic
- ❌ Components become bloated with styling concerns

## The Solution

### After (✅ Best Practice)

```vue
<script setup lang="ts">
import { useComponentStyles } from '../../composables/useComponentStyles';

// All styling logic centralized into ONE composable call:
const {
  resolvedTheme,
  headlineThemeVariant,
  subheadlineThemeVariant,
  containerClasses,
  headlineClasses,
  subheadlineClasses,
  ctaClasses,
  backgroundClasses,
  textConfigs,
} = useComponentStyles({
  componentType: 'hero', // 'hero' | 'contentBlock' | 'banner' | 'card'
  theme: {
    theme: props.theme,
    headlineThemeVariant: props.headlineThemeVariant,
    subheadlineThemeVariant: props.subheadlineThemeVariant,
  },
  variant: {
    variant: props.variant,
    backgroundColor: props.backgroundColor,
    hasImage: !!props.image,
  },
  animation: {
    isVisible: isVisible.value,
    duration: 1000,
  },
});
</script>
```

**Benefits:**

- ✅ Single source of truth for styling
- ✅ Consistent styling across all components
- ✅ Easy to maintain and update
- ✅ Testable styling logic
- ✅ Components focus on content, not styling
- ✅ Reusable across different component types

## Architecture

### 1. ComponentStyleBuilder (`src/utils/componentStyleBuilder.ts`)

Static utility class that provides:

- Theme resolution logic
- Container variants for different component types
- Text configuration presets
- Animation class patterns
- Layout patterns

### 2. useComponentStyles (`src/composables/useComponentStyles.ts`)

Vue composable that:

- Uses ComponentStyleBuilder
- Integrates with useResponsiveDesign
- Returns computed styling values
- Handles component-specific logic

### 3. Component Usage

Components import and use the composable with minimal configuration.

## Usage Examples

### Hero Component

```vue
<script setup lang="ts">
const { containerClasses, headlineClasses, textConfigs } = useComponentStyles({
  componentType: 'hero',
  theme: { theme: props.theme },
  variant: { variant: props.variant, hasImage: !!props.image },
  animation: { isVisible: isVisible.value },
});
</script>

<template>
  <section :class="containerClasses">
    <div :class="headlineClasses">
      <HeadlineElement
        :responsive-size="textConfigs.headline.size"
        :responsive-weight="textConfigs.headline.weight"
      />
    </div>
  </section>
</template>
```

### Content Block Component

```vue
<script setup lang="ts">
const { containerClasses, headlineClasses } = useComponentStyles({
  componentType: 'contentBlock',
  theme: { theme: 'light' },
  variant: { variant: 'small' },
});
</script>
```

### Banner Component

```vue
<script setup lang="ts">
const { containerClasses, headlineClasses } = useComponentStyles({
  componentType: 'banner',
  variant: { variant: 'compact' },
});
</script>
```

## Predefined Configurations

### Component Types

- **hero**: Large sections, full viewport height variants
- **contentBlock**: Medium sections, content-focused
- **banner**: Small sections, compact variants
- **card**: Component cards, flexible sizing

### Variants

- **full**: Maximum size for the component type
- **small**: Medium size
- **compact**: Minimal size

### Text Configurations

Each component type has predefined responsive text sizing:

```typescript
// Hero component
headline: {
  size: { xs: '2xl', sm: '3xl', md: '4xl', lg: '5xl', xl: '6xl' },
  weight: { xs: 'bold', lg: 'extrabold' }
}

// Content block
headline: {
  size: { xs: 'xl', sm: '2xl', md: '3xl', lg: '4xl' },
  weight: { xs: 'semibold', md: 'bold' }
}
```

## Migration Guide

### Step 1: Identify Components to Migrate

Look for components with:

- Large amounts of computed styling logic
- Repetitive responsive class definitions
- Theme resolution logic
- Animation class patterns

### Step 2: Replace Styling Logic

```vue
<!-- Before -->
<script setup lang="ts">
const containerClasses = computed(() => {
  // 50 lines of logic...
});
const headlineClasses = computed(() => {
  // 30 lines of logic...
});
</script>

<!-- After -->
<script setup lang="ts">
const { containerClasses, headlineClasses } = useComponentStyles({
  componentType: 'hero',
  // configuration...
});
</script>
```

### Step 3: Update Template

Use the returned classes directly:

```vue
<template>
  <section :class="containerClasses">
    <div :class="headlineClasses">
      <!-- content -->
    </div>
  </section>
</template>
```

## Extending the System

### Adding New Component Types

```typescript
// In componentStyleBuilder.ts
static getContainerVariants(componentType: 'hero' | 'contentBlock' | 'banner' | 'card' | 'newType') {
  const variants = {
    // existing variants...
    newType: {
      full: {
        mobile: { py: 'py-8', minH: 'min-h-[40vh]' },
        tablet: { py: 'py-12', minH: 'min-h-[50vh]' },
        desktop: { py: 'py-16', minH: 'min-h-[60vh]' },
      },
      // other variants...
    },
  };
  return variants[componentType];
}
```

### Custom Text Configurations

```typescript
const customTextConfigs = ComponentStyleBuilder.getTextConfigurations();
// Modify as needed or create component-specific overrides
```

### Custom Animation Timing

```typescript
const { containerClasses } = useComponentStyles({
  componentType: 'hero',
  animation: {
    isVisible: isVisible.value,
    duration: 1500, // Custom duration
    staggerDelay: 200, // Custom stagger
  },
});
```

## Testing

### Unit Testing Styling Logic

```typescript
import { ComponentStyleBuilder } from '@/utils/componentStyleBuilder';

describe('ComponentStyleBuilder', () => {
  it('resolves theme correctly', () => {
    const theme = ComponentStyleBuilder.resolveTheme('auto', {
      hasImage: true,
    });
    expect(theme).toBe('dark');
  });

  it('provides container variants', () => {
    const variants = ComponentStyleBuilder.getContainerVariants('hero');
    expect(variants.full.mobile.py).toBe('py-12');
  });
});
```

### Component Testing

```typescript
import { useComponentStyles } from '@/composables/useComponentStyles';

describe('useComponentStyles', () => {
  it('returns correct classes for hero component', () => {
    const { containerClasses } = useComponentStyles({
      componentType: 'hero',
      variant: { variant: 'full' },
    });

    expect(containerClasses.value).toContain('min-h-screen');
  });
});
```

## Performance Benefits

1. **Reduced Bundle Size**: Shared logic means less duplicate code
2. **Better Tree Shaking**: Centralized utilities are easier to optimize
3. **Faster Development**: No need to rewrite styling logic
4. **Easier Debugging**: Single place to check styling issues

## Best Practices

1. **Start Small**: Migrate one component type at a time
2. **Test Thoroughly**: Ensure visual consistency after migration
3. **Document Variants**: Keep clear documentation of available options
4. **Extend Gradually**: Add new component types as needed
5. **Performance Monitor**: Watch bundle size and runtime performance

## Comparison: Before vs After

| Aspect                | Before (Component-level)   | After (Centralized)      |
| --------------------- | -------------------------- | ------------------------ |
| **Lines of Code**     | 200+ per component         | 10-20 per component      |
| **Maintainability**   | Hard - scattered logic     | Easy - single source     |
| **Consistency**       | Variable across components | Guaranteed consistency   |
| **Testing**           | Hard to test styling       | Easy to test utilities   |
| **Development Speed** | Slow - rewrite logic       | Fast - configure options |
| **Bundle Size**       | Larger - duplicated code   | Smaller - shared logic   |

This centralized approach transforms your styling architecture from a maintenance burden into a powerful, scalable system that grows with your application.
