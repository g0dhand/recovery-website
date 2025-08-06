# ContentBlock Component

A flexible Vue component for creating content sections with optional images that can be positioned on either side.

## Features

- **Flexible Layout**: Image can be positioned on the left or right
- **Responsive Design**: Stacks vertically on mobile, side-by-side on desktop
- **Typography Control**: Full control over headline, sub-headline, and body text styling
- **Optional Image**: Works with or without images
- **Customizable**: Accepts custom CSS classes for additional styling

## Usage

### Basic ContentBlock (no image)

```vue
<ContentBlockResponsive
  headline="Your Headline"
  copy="Your main content goes here."
/>
```

### ContentBlock with Image (left side)

```vue
<ContentBlockResponsive
  headline="Your Headline"
  subHeadline="Optional sub-headline"
  copy="Your main content goes here."
  :image="{
    src: '/path/to/image.jpg',
    alt: 'Descriptive alt text',
    width: 800,
    height: 600,
  }"
  layout="image-left"
/>
```

### ContentBlock with Image (right side)

```vue
<ContentBlockResponsive
  headline="Your Headline"
  copy="Your main content goes here."
  :image="{
    src: '/path/to/image.jpg',
    alt: 'Descriptive alt text',
  }"
  layout="image-right"
  className="bg-gray-50"
/>
```

## Props

### Required Props

- `headline` (string): Main heading text
- `copy` (string): Main body content

### Optional Props

- `subHeadline` (string): Optional sub-heading
- `image` (ContentBlockImage): Image object with src, alt, width, height
- `layout` ('image-left' | 'image-right'): Image position (default: 'image-left')
- `className` (string): Additional CSS classes

### Typography Props

All text elements support these optional styling props:

- `headlineSize`, `subHeadlineSize`, `copySize`: Text size
- `headlineWeight`, `subHeadlineWeight`, `copyWeight`: Font weight
- `headlineColor`, `subHeadlineColor`, `copyColor`: Text color
- `headlineColorVariant`, `subHeadlineColorVariant`, `copyColorVariant`: Color variant

## Integration with Astro

In Astro pages (.astro files), use the component like this:

```astro
---
import ContentBlockResponsive from '../components/ContentBlockResponsive.vue';

const myImage = {
  src: 'https://example.com/image.jpg',
  alt: 'Team members collaborating in a modern office space',
  width: 800,
  height: 600
};
---

<ContentBlockResponsive
  client:load
  headline="Welcome"
  copy="This is the main content."
  image={myImage}
  layout="image-right"
/>
```

Note: Use `client:load` directive in Astro to enable Vue interactivity.
