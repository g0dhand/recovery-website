# Tailwind CSS Responsive Breakpoints

This project includes comprehensive responsive breakpoint classes that are whitelisted in the Tailwind configuration. You can use these classes to create responsive designs that adapt to different screen sizes.

## Available Breakpoints

| Breakpoint  | Prefix | Minimum Width | Typical Devices          |
| ----------- | ------ | ------------- | ------------------------ |
| Extra Small | `xs:`  | 475px         | Large phones (landscape) |
| Small       | `sm:`  | 640px         | Small tablets            |
| Medium      | `md:`  | 768px         | Tablets                  |
| Large       | `lg:`  | 1024px        | Laptops/Desktops         |
| Extra Large | `xl:`  | 1280px        | Large desktops           |
| 2X Large    | `2xl:` | 1536px        | Larger desktops          |

## Usage Examples

### Typography

```html
<!-- Responsive text sizes -->
<h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
  Responsive Heading
</h1>

<!-- Responsive font weights -->
<p class="font-normal md:font-medium lg:font-semibold">
  Progressive font weight
</p>
```

### Layout

```html
<!-- Responsive flexbox -->
<div class="flex flex-col sm:flex-row lg:items-center">
  <div class="w-full sm:w-1/2 lg:w-1/3">Content</div>
  <div class="w-full sm:w-1/2 lg:w-2/3">Content</div>
</div>

<!-- Responsive grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
</div>
```

### Spacing

```html
<!-- Responsive padding -->
<div class="p-4 sm:p-6 md:p-8 lg:p-12">Progressive padding</div>

<!-- Responsive margins -->
<div class="mx-2 sm:mx-4 md:mx-8 lg:mx-auto">Progressive margins</div>

<!-- Responsive gaps -->
<div class="flex gap-2 sm:gap-4 md:gap-6 lg:gap-8">Progressive gaps</div>
```

### Visibility

```html
<!-- Show/hide at different breakpoints -->
<div class="hidden sm:block">Visible on small screens and up</div>
<div class="block sm:hidden">Only visible on mobile</div>
<div class="hidden md:block lg:hidden">Only visible on tablets</div>
```

### Sizing

```html
<!-- Responsive widths -->
<div class="w-full sm:w-3/4 md:w-1/2 lg:w-1/3">Progressive width reduction</div>

<!-- Responsive max-widths -->
<div class="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
  Progressive max-width increase
</div>
```

## Component Examples

### Responsive Navigation

```html
<nav
  class="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6"
>
  <div class="mb-4 sm:mb-0">
    <h1 class="text-xl sm:text-2xl font-bold">Logo</h1>
  </div>
  <div class="flex flex-col sm:flex-row gap-2 sm:gap-4">
    <a href="#" class="text-sm sm:text-base">Home</a>
    <a href="#" class="text-sm sm:text-base">About</a>
    <a href="#" class="text-sm sm:text-base">Contact</a>
  </div>
</nav>
```

### Responsive Card Grid

```html
<div
  class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
>
  <div class="bg-white p-4 sm:p-6 rounded-lg shadow">
    <h3 class="text-lg sm:text-xl font-semibold mb-2 sm:mb-4">Card Title</h3>
    <p class="text-sm sm:text-base text-gray-600">Card content</p>
  </div>
  <!-- More cards... -->
</div>
```

### Responsive Hero Section

```html
<section class="py-12 sm:py-16 md:py-20 lg:py-24">
  <div class="container mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <h1
        class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8"
      >
        Hero Heading
      </h1>
      <p
        class="text-lg sm:text-xl md:text-2xl max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto mb-6 sm:mb-8 lg:mb-10"
      >
        Hero description text
      </p>
      <button
        class="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-lg"
      >
        Call to Action
      </button>
    </div>
  </div>
</section>
```

## Best Practices

1. **Mobile First**: Design for mobile first, then add larger breakpoint styles
2. **Progressive Enhancement**: Use responsive classes to enhance the experience on larger screens
3. **Logical Breakpoints**: Choose breakpoints that make sense for your content, not just device sizes
4. **Test Across Devices**: Always test your responsive design on actual devices or browser dev tools
5. **Performance**: Be mindful of class bloat - only use the responsive classes you actually need

## Custom Breakpoints

If you need additional breakpoints, you can add them to the `tailwind.config.mjs` file:

```javascript
theme: {
  screens: {
    'xs': '475px',
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
    '2xl': '1536px',
    '3xl': '1920px', // Custom breakpoint
  },
}
```

Remember to add the corresponding classes to the safelist if you plan to use them dynamically!
