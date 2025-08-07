# CallToActionElement Enhanced Theming Guide

## Overview

The `CallToActionElement` component has been enhanced with the same responsive and theming capabilities as the `HeadlineElement` and `BodyElement` components, providing a consistent design system across the application.

## Key Features

### 1. **Theme-Aware Styling**

- Light and dark theme support
- High-contrast color combinations for better accessibility
- Consistent brand colors (teal/blue gradient for primary buttons)

### 2. **Enhanced Type Safety**

- Full TypeScript support for theme variants
- Backward compatibility with existing implementations
- Clear prop interfaces for better developer experience

### 3. **Headless Architecture**

- All theming decisions can be controlled through JSON data files
- Zero hardcoded presentation logic in component usage
- Marketing teams can control button styles without code changes

## Usage Examples

### Basic Usage (Backward Compatible)

```vue
<CallToActionElement copy="Get Started" href="/signup" variant="primary" />
```

### Enhanced Theming

```vue
<CallToActionElement
  copy="Get Started"
  href="/signup"
  themeVariant="primary"
  theme="light"
/>
```

### JSON Configuration (Headless)

```json
{
  "ctas": [
    {
      "copy": "Get Started",
      "href": "/signup",
      "variant": "primary",
      "themeVariant": "primary",
      "theme": "light"
    }
  ]
}
```

## Theme Variants

### 1. **Primary** (`themeVariant="primary"`)

- **Light Theme**: Teal to blue gradient with white text
- **Dark Theme**: Slightly lighter gradient for dark backgrounds
- **Use Case**: Main call-to-action buttons

### 2. **Secondary** (`themeVariant="secondary"`)

- **Light Theme**: Solid teal background, hover transforms to white with teal text
- **Dark Theme**: Teal background with black text, hover to dark with teal accent
- **Use Case**: Supporting actions

### 3. **Outline** (`themeVariant="outline"`)

- **Light Theme**: Transparent background with teal border and text
- **Dark Theme**: White border and text on transparent background
- **Use Case**: Alternative actions, ghost buttons

### 4. **Ghost** (`themeVariant="ghost"`)

- **Light Theme**: Subtle teal border with teal text
- **Dark Theme**: Gray border with white text
- **Use Case**: Minimal emphasis actions

## Props Reference

### Core Props

- `copy: string` - Button text content
- `href?: string` - Link destination (renders as anchor if provided)
- `onClick?: (id?: string) => void` - Click handler (renders as button if no href)

### Theme Props (Enhanced)

- `theme?: 'light' | 'dark' | 'auto'` - Theme context
- `themeVariant?: 'primary' | 'secondary' | 'outline' | 'ghost'` - Theme-aware variant

### Legacy Props (Backward Compatible)

- `variant?: ButtonVariant` - Traditional variant system
- `isDarkTheme?: boolean` - Legacy dark theme flag
- `color?: string` - Custom color override

### Additional Props

- `isSelected?: boolean` - Selected state styling
- `textLink?: boolean` - Render as text link instead of button
- `id?: string` - Unique identifier
- `icon?: string` - Icon name (for icon buttons)

## Implementation Details

### ButtonStyleBuilder Updates

The `ButtonStyleBuilder` class has been enhanced with:

1. **Theme Configuration System**

   ```typescript
   private static readonly themeConfigs: Record<
     'primary' | 'secondary' | 'outline' | 'ghost',
     ThemeButtonConfig
   >
   ```

2. **New Builder Methods**
   - `buildThemeClasses()` - Theme-aware class generation
   - `getButtonColor()` - Theme-specific color resolution

3. **High-Contrast Colors**
   - Black/white primary text colors for better readability
   - Maintained brand teal (#0d9488) for primary headlines
   - Consistent dark theme variants

### Type Definitions

Updated type interfaces to support the new theming system:

- `CallToActionElementProps` - Enhanced with theme props
- `ContentBlockCTA` - Theme variant support
- `HeroElementProps.ctas` - Updated CTA array type

## Migration Guide

### Existing Implementations

All existing button implementations continue to work without changes due to backward compatibility.

### Adopting Enhanced Theming

1. **Add theme props to JSON data files:**

   ```json
   {
     "ctas": [
       {
         "copy": "Existing Button",
         "href": "/existing",
         "variant": "primary",
         // Add these new props
         "themeVariant": "primary",
         "theme": "light"
       }
     ]
   }
   ```

2. **Component usage remains the same:**
   ```vue
   <CallToActionElement v-for="cta in ctas" :key="cta.copy" v-bind="cta" />
   ```

## Best Practices

### 1. **Theme Consistency**

- Use `theme="auto"` for adaptive theming
- Match button themes to their container themes
- Prefer theme variants over legacy variants for new implementations

### 2. **Accessibility**

- High-contrast colors improve readability
- Focus states are automatically handled
- ARIA labels are preserved from existing implementations

### 3. **Content Management**

- Store all button configurations in JSON files
- Use semantic theme variant names in content
- Leverage TypeScript for configuration validation

## Demo and Testing

Visit `/demo` to see all theme variants in action with both light and dark theme examples.

## Architecture Benefits

1. **Maintainability**: Centralized theming system
2. **Scalability**: Easy to add new theme variants
3. **Consistency**: Unified design language across components
4. **Flexibility**: JSON-driven configuration for non-developers
5. **Accessibility**: High-contrast colors by default

This enhancement brings the button system in line with the advanced theming capabilities of text components while maintaining full backward compatibility.
