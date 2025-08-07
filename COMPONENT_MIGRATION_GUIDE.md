# Component Migration Guide

This guide shows how to update your existing components to use the enhanced `HeadlineElement` and `BodyElement` with responsive and theme support.

## ✅ **Current Implementation Status**

Both `HeadlineElement.vue` and `BodyElement.vue` have been successfully enhanced with:

### **New Features Added:**

- ✅ **Responsive sizing and weight support**
- ✅ **Theme-aware color system**
- ✅ **Backward compatibility maintained**
- ✅ **Enhanced TypeScript props**
- ✅ **Intelligent property prioritization**

### **Enhanced Props Available:**

```typescript
// HeadlineElement props
interface HeadlineElementProps {
  // Existing (backward compatible)
  size?: TextSize;
  weight?: TextWeight;
  color?: SemanticColor | string;
  colorVariant?: ColorVariant;
  copy: string;
  as?: HeadlineElement;

  // New responsive and theme properties
  responsiveSize?: ResponsiveTextSize;
  responsiveWeight?: ResponsiveTextWeight;
  theme?: Theme;
  themeColorVariant?: 'primary' | 'secondary' | 'accent';
}

// BodyElement props (similar structure with body-specific variants)
```

## 🚀 **How to Use Enhanced Components**

### **1. Basic Usage (No Changes Required)**

```vue
<!-- ✅ This still works exactly as before -->
<HeadlineElement
  copy="My Headline"
  size="2xl"
  weight="bold"
  color="text-blue-600"
/>
```

### **2. Responsive Usage**

```vue
<!-- 🆕 New responsive capabilities -->
<HeadlineElement
  copy="Responsive Hero Title"
  :responsive-size="{ xs: 'xl', md: '3xl', lg: '5xl' }"
  :responsive-weight="{ xs: 'semibold', lg: 'bold' }"
  theme-color-variant="primary"
  theme="light"
/>
```

### **3. Theme-Aware Usage**

```vue
<!-- 🆕 Automatic light/dark support -->
<BodyElement
  copy="Theme-aware body text"
  size="lg"
  weight="normal"
  theme-color-variant="secondary"
  :theme="currentTheme"
/>
```

## 📁 **Migration Examples for Your Existing Components**

### **HeroResponsive.vue Enhancement**

**Before:**

```vue
<HeadlineElement
  :copy="props.headline"
  :size="headlineSize"
  :weight="props.headlineWeight || 'bold'"
  :color="props.headlineColor"
/>
```

**After (Enhanced):**

```vue
<HeadlineElement
  :copy="props.headline"
  :responsive-size="{
    xs: '2xl',
    md: '4xl',
    lg: '5xl',
  }"
  :responsive-weight="{
    xs: 'bold',
    lg: 'extrabold',
  }"
  theme-color-variant="primary"
  theme="light"
/>
```

### **ContentBlockResponsive.vue Enhancement**

**Before:**

```vue
<BodyElement
  :copy="props.description"
  size="lg"
  weight="normal"
  color="text-gray-600"
/>
```

**After (Enhanced):**

```vue
<BodyElement
  :copy="props.description"
  :responsive-size="{
    xs: 'base',
    md: 'lg',
    lg: 'xl',
  }"
  weight="normal"
  theme-color-variant="secondary"
  theme="light"
/>
```

## 🔄 **Property Priority Logic**

The enhanced components use intelligent prioritization:

1. **Responsive properties take precedence** over basic properties
2. **Theme colors take precedence** over manual colors
3. **Backward compatibility** is maintained when new properties aren't used

```vue
<!-- If both are provided, responsive takes priority -->
<HeadlineElement
  size="lg"                    <!-- ⬅️ Ignored if responsiveSize is provided -->
  :responsive-size="{ xs: 'xl', lg: '3xl' }"  <!-- ✅ Used -->
  theme-color-variant="accent" <!-- ✅ Used -->
  color="text-blue-600"        <!-- ⬅️ Ignored if themeColorVariant is provided -->
/>
```

## 🎨 **Available Theme Color Variants**

### **Headlines:**

- `primary`: Main heading color (gray-900/white)
- `secondary`: Secondary heading (gray-800/gray-100)
- `accent`: Accent/brand color (teal-600/teal-400)

### **Body Text:**

- `primary`: Primary body text (gray-700/gray-300)
- `secondary`: Secondary body text (gray-600/gray-400)
- `muted`: Subtle/muted text (gray-500/gray-500)

## 📱 **Responsive Sizing Examples**

```typescript
// Hero section sizing
const heroSize = {
  xs: '2xl', // Mobile: text-2xl
  sm: '3xl', // Small tablet: sm:text-3xl
  md: '4xl', // Tablet: md:text-4xl
  lg: '5xl', // Desktop: lg:text-5xl
  xl: '6xl', // Large desktop: xl:text-6xl
};

// Article content sizing
const articleSize = {
  xs: 'base', // Mobile: text-base
  md: 'lg', // Tablet: md:text-lg
  lg: 'xl', // Desktop: lg:text-xl
};

// Card content sizing
const cardSize = {
  xs: 'sm', // Mobile: text-sm
  md: 'base', // Tablet+: md:text-base
};
```

## 🧪 **Testing Your Enhanced Components**

1. **Visit the demo page**: `/text-demo` to see all features in action
2. **Test theme switching**: Components automatically adapt to light/dark modes
3. **Test responsive behavior**: Resize browser to see text scale appropriately
4. **Test backward compatibility**: Existing components should work unchanged

## 🔧 **Gradual Migration Strategy**

### **Phase 1: Test New Features**

- Use the demo page to understand new capabilities
- Experiment with responsive sizing in development

### **Phase 2: Enhance Key Components**

- Start with hero sections and main content areas
- Add responsive sizing where it provides most value

### **Phase 3: Add Theme Support**

- Implement theme switching in your app
- Replace manual colors with theme-aware variants

### **Phase 4: Full Migration**

- Update all components to use enhanced features
- Remove manual responsive classes in favor of responsive props

## 📋 **Migration Checklist**

- [ ] Test demo page at `/text-demo`
- [ ] Identify components using HeadlineElement/BodyElement
- [ ] Plan responsive breakpoints for your content
- [ ] Decide on theme implementation strategy
- [ ] Update high-impact components first (hero, main content)
- [ ] Test across different screen sizes
- [ ] Verify backward compatibility
- [ ] Update documentation for your team

## 🎯 **Benefits Achieved**

✅ **Consistent responsive scaling** across all text elements  
✅ **Automatic dark mode support** without additional CSS  
✅ **Reduced bundle size** through centralized text styling  
✅ **Better developer experience** with TypeScript autocomplete  
✅ **Easier maintenance** with centralized configuration  
✅ **Future-proof architecture** for design system evolution

Your components are now ready to provide excellent responsive and accessible text experiences across all devices and themes! 🚀
