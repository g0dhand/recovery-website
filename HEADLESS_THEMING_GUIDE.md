# Headless Component Theming Guide

## Overview

Our components now follow a **headless design pattern** for theming, where the parent component controls all theming decisions rather than the component itself making assumptions. This provides maximum flexibility and aligns with modern design system practices.

## Key Principles

### 🎯 **Parent Controls Theme Strategy**

- Components receive theme props from their parent
- No hard-coded theming logic inside components
- Maximum flexibility for different use cases

### 🔄 **Intelligent Defaults**

- Smart fallbacks when theme props aren't provided
- Contextual auto-detection for convenience
- Backward compatibility maintained

### 🎨 **Granular Control**

- Separate theme variants for different text elements
- Individual control over headline, subheadline, and body text
- Mix and match theme strategies as needed

## Component API Changes

### HeroResponsive Component

#### New Props:

```typescript
interface HeroElementProps {
  // Theme control
  theme?: 'light' | 'dark' | 'auto';
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subheadlineThemeVariant?: 'primary' | 'secondary' | 'muted';
}
```

#### Usage Examples:

**Explicit Theme Control:**

```vue
<HeroResponsive
  headline="My Hero"
  theme="dark"
  headline-theme-variant="accent"
  subheadline-theme-variant="primary"
/>
```

**Auto Theme Detection:**

```vue
<HeroResponsive
  headline="My Hero"
  theme="auto"
  <!-- Auto chooses dark theme if image present, light otherwise -->
/>
```

**No Theme Props (Backward Compatible):**

```vue
<HeroResponsive
  headline="My Hero"
  <!-- Uses intelligent defaults -->
/>
```

### ContentBlockResponsive Component

#### New Props:

```typescript
interface ContentBlockProps {
  // Theme control
  theme?: 'light' | 'dark' | 'auto';
  headlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  subHeadlineThemeVariant?: 'primary' | 'secondary' | 'accent';
  copyThemeVariant?: 'primary' | 'secondary' | 'muted';
}
```

#### Usage Examples:

**Full Theme Control:**

```vue
<ContentBlockResponsive
  headline="My Content"
  theme="light"
  headline-theme-variant="primary"
  sub-headline-theme-variant="accent"
  copy-theme-variant="secondary"
/>
```

**Dark Theme Block:**

```vue
<div class="bg-gray-900">
  <ContentBlockResponsive
    headline="Dark Content"
    theme="dark"
    headline-theme-variant="primary"
    copy-theme-variant="secondary"
  />
</div>
```

## Theme Resolution Logic

### Auto Theme Detection

When `theme="auto"` is used:

**HeroResponsive:**

- **With background image**: Uses `dark` theme
- **Without background image**: Uses `light` theme

**ContentBlockResponsive:**

- **Always defaults to**: `light` theme (content blocks are typically on light backgrounds)

### Theme Variant Defaults

If theme variants aren't specified:

**Headlines:**

- Default: `primary` (highest contrast)

**Subheadlines:**

- Default: `secondary` (medium contrast)

**Body Copy:**

- Default: `primary` for content blocks
- Default: `secondary` for hero subheadlines

## Migration Guide

### Before (Hard-coded):

```vue
<!-- Old approach - theme logic inside component -->
<HeadlineElement
  :theme-color-variant="props.image ? 'accent' : 'primary'"
  :theme="props.image ? 'dark' : 'light'"
/>
```

### After (Headless):

```vue
<!-- New approach - parent controls theme -->
<HeadlineElement
  :theme-color-variant="headlineThemeVariant"
  :theme="resolvedTheme"
/>
```

### Component Logic:

```vue
<script setup>
// Parent now controls theming
const resolvedTheme = computed(() => {
  if (props.theme && props.theme !== 'auto') {
    return props.theme;
  }

  // Smart defaults for auto mode
  return props.image ? 'dark' : 'light';
});
</script>
```

## Best Practices

### 🎯 **Design System Usage**

```vue
<!-- Consistent theming across design system -->
<HeroResponsive
  theme="dark"
  headline-theme-variant="primary"
  subheadline-theme-variant="secondary"
/>
```

### 🎨 **Custom Brand Theming**

```vue
<!-- Brand-specific theme configurations -->
<ContentBlockResponsive
  theme="light"
  headline-theme-variant="accent"  <!-- Brand accent color -->
  copy-theme-variant="muted"       <!-- Subtle body text -->
/>
```

### 🔄 **Dynamic Theming**

```vue
<!-- Responsive to user preferences -->
<HeroResponsive :theme="userPreference" headline-theme-variant="primary" />
```

### 🎭 **Context-Aware Theming**

```vue
<!-- Different themes based on section -->
<div class="dark-section bg-gray-900">
  <ContentBlockResponsive
    theme="dark"
    headline-theme-variant="primary"
  />
</div>

<div class="light-section bg-white">
  <ContentBlockResponsive
    theme="light"
    headline-theme-variant="secondary"
  />
</div>
```

## Advantages of Headless Theming

### ✅ **Maximum Flexibility**

- Parent component controls all theming decisions
- Easy to implement brand-specific themes
- Perfect for white-label applications

### ✅ **Design System Friendly**

- Components don't make assumptions
- Consistent theming across applications
- Easy to maintain and update

### ✅ **Backward Compatible**

- Existing implementations continue working
- Intelligent defaults prevent breaking changes
- Gradual migration path available

### ✅ **Testing Friendly**

- Predictable theme behavior
- Easy to test different theme scenarios
- Clear separation of concerns

## Demo Pages

- **`/enhanced-components-demo`** - Comprehensive headless theming examples
- **`/text-demo`** - Basic text component theming
- **`/advanced-theme-demo`** - Advanced theme system features

This headless approach gives you complete control over theming while maintaining the convenience of intelligent defaults! 🎉
