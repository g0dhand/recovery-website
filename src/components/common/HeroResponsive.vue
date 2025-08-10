<script setup lang="ts">
import { computed } from 'vue';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { HeroAccessibilityBuilder } from '../../utils/heroAccessibility';
import { TextStyleBuilder } from '../../utils/textStyles';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import HeroImage from './HeroImage.vue';
import type { ButtonVariant } from '../../types/CallToActionElementProps';
import type { HeroElementProps } from '../../types/HeroElementProps';

const props = defineProps<HeroElementProps>();

// Computed theme values with intelligent defaults
const resolvedTheme = computed(() => {
  // If theme is explicitly provided, use it
  if (props.theme && props.theme !== 'auto') {
    return props.theme;
  }

  // Auto theme detection based on context
  if (props.theme === 'auto' || !props.theme) {
    // Default: use dark theme when there's a background image, light otherwise
    return props.image ? 'dark' : 'light';
  }

  return 'light';
});

const headlineThemeVariant = computed(
  () => props.headlineThemeVariant || 'primary'
);

const subheadlineThemeVariant = computed(
  () => props.subheadlineThemeVariant || 'secondary'
);

// Modern responsive design approach
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

// Animation state (simplified - could be enhanced with intersection observer)
const isVisible = computed(() => true); // For now, always visible. Can be enhanced with scroll detection.

// Accessibility attributes
const sectionAttrs = HeroAccessibilityBuilder.getSectionAttributes();
const headlineAttrs = HeroAccessibilityBuilder.getHeadlineAttributes();
const subheadlineAttrs = HeroAccessibilityBuilder.getSubheadlineAttributes();
const navigationAttrs = HeroAccessibilityBuilder.getNavigationAttributes();

// Responsive container classes
const containerClasses = computed(() => {
  const variant = props.variant || 'full';

  // Helper function to get variant-specific classes
  const getVariantClasses = (breakpoint: 'mobile' | 'tablet' | 'desktop') => {
    const baseClasses = {
      mobile: {
        full: { py: 'py-12', minH: 'min-h-[80vh]' },
        small: { py: 'py-6', minH: 'min-h-[30vh]' },
        compact: { py: 'py-4', minH: 'min-h-[20vh]' },
      },
      tablet: {
        full: { py: 'py-16', minH: 'min-h-[85vh]' },
        small: { py: 'py-8', minH: 'min-h-[35vh]' },
        compact: { py: 'py-6', minH: 'min-h-[25vh]' },
      },
      desktop: {
        full: { py: 'py-20', minH: 'min-h-screen' },
        small: { py: 'py-10', minH: 'min-h-[40vh]' },
        compact: { py: 'py-8', minH: 'min-h-[30vh]' },
      },
    };

    return (
      baseClasses[breakpoint][
        variant as keyof (typeof baseClasses)[typeof breakpoint]
      ] || baseClasses[breakpoint].small
    );
  };

  return getResponsiveClasses({
    mobile: [
      'flex',
      'flex-col',
      'items-center',
      'justify-center',
      'text-center',
      'relative',
      'overflow-hidden',
      'transition-all',
      'ease-out',
      'duration-1000',
      getVariantClasses('mobile').py,
      getVariantClasses('mobile').minH,
      props.backgroundColor || '',
      isVisible.value ? 'opacity-100' : 'opacity-95',
    ],
    tablet: [
      'flex',
      'flex-col',
      'items-center',
      'justify-center',
      'text-center',
      'relative',
      'overflow-hidden',
      'transition-all',
      'ease-out',
      'duration-1000',
      getVariantClasses('tablet').py,
      getVariantClasses('tablet').minH,
      props.backgroundColor || '',
      isVisible.value ? 'opacity-100' : 'opacity-95',
    ],
    desktop: [
      'flex',
      'flex-col',
      'items-center',
      'justify-center',
      'text-center',
      'relative',
      'overflow-hidden',
      'transition-all',
      'ease-out',
      'duration-1000',
      getVariantClasses('desktop').py,
      getVariantClasses('desktop').minH,
      props.backgroundColor || '',
      isVisible.value ? 'opacity-100' : 'opacity-95',
    ],
  });
});

// Responsive headline classes
const headlineClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'relative',
      'z-20',
      'drop-shadow-2xl',
      'mb-4',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-8',
      isVisible.value ? 'scale-100' : 'scale-95',
    ],
    desktop: [
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'relative',
      'z-20',
      'drop-shadow-2xl',
      'mb-6',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-8',
      isVisible.value ? 'scale-100' : 'scale-95',
    ],
  })
);

// Responsive subheadline classes
const subheadlineClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'delay-300',
      'relative',
      'z-20',
      'drop-shadow-xl',
      'mb-6',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-6',
      isVisible.value ? 'scale-100' : 'scale-98',
    ],
    desktop: [
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'delay-300',
      'relative',
      'z-20',
      'drop-shadow-xl',
      'mb-8',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-6',
      isVisible.value ? 'scale-100' : 'scale-98',
    ],
  })
);

// Responsive CTA classes
const ctaClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'flex',
      'flex-col',
      'gap-3',
      'items-center',
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'delay-600',
      'relative',
      'z-20',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-4',
      isVisible.value ? 'scale-100' : 'scale-95',
    ],
    tablet: [
      'flex',
      'flex-row',
      'flex-wrap',
      'gap-4',
      'justify-center',
      'transition-all',
      'duration-1000',
      'ease-out',
      'transform',
      'delay-600',
      'relative',
      'z-20',
      isVisible.value ? 'opacity-100' : 'opacity-0',
      isVisible.value ? 'translate-y-0' : 'translate-y-4',
      isVisible.value ? 'scale-100' : 'scale-95',
    ],
  })
);

// Responsive text sizes using enhanced TextStyleBuilder
const headlineResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: '2xl',
  sm: '3xl',
  md: '4xl',
  lg: '5xl',
  xl: '6xl',
});

const headlineResponsiveWeight = TextStyleBuilder.createResponsiveWeight({
  xs: 'bold',
  lg: 'extrabold',
});

const subheadlineResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: 'base',
  sm: 'lg',
  md: 'xl',
  lg: 'xl',
});

// Background classes for animated background
const backgroundClasses = computed(() => [
  'absolute',
  'inset-0',
  'transition-all',
  'duration-2000',
  'ease-out',
  'bg-gradient-to-br',
  'from-teal-50',
  'via-blue-50',
  'to-white',
  isVisible.value ? 'opacity-100' : 'opacity-0',
  isVisible.value ? 'scale-100' : 'scale-105',
]);
</script>

<template>
  <section
    :role="sectionAttrs.role"
    :aria-labelledby="sectionAttrs.labelledBy"
    :aria-describedby="sectionAttrs.describedBy"
    :class="containerClasses"
  >
    <!-- Animated background (only if no custom backgroundColor) -->
    <div v-if="!props.backgroundColor" :class="backgroundClasses" />

    <!-- Optional Hero Background Image -->
    <HeroImage
      v-if="props.image"
      :src="props.image.src"
      :alt="props.image.alt"
      :width="props.image.width"
      :height="props.image.height"
      :is-visible="isVisible"
    />

    <!-- Animated content -->
    <div :class="headlineClasses">
      <HeadlineElement
        :id="headlineAttrs.id"
        as="h1"
        :responsive-size="headlineResponsiveSize"
        :responsive-weight="headlineResponsiveWeight"
        :theme-color-variant="headlineThemeVariant"
        :theme="resolvedTheme"
        :copy="props.headline"
        :role="headlineAttrs.role"
        :aria-level="headlineAttrs.ariaLevel"
      />
    </div>

    <div v-if="props.subheadline" :class="subheadlineClasses">
      <BodyElement
        :id="subheadlineAttrs.id"
        as="p"
        :responsive-size="subheadlineResponsiveSize"
        weight="normal"
        :theme-color-variant="subheadlineThemeVariant"
        :theme="resolvedTheme"
        :copy="props.subheadline"
      />
    </div>

    <nav
      v-if="props.ctas && props.ctas.length > 0"
      :role="navigationAttrs.role"
      :aria-label="navigationAttrs.ariaLabel"
      :class="ctaClasses"
    >
      <CallToActionElement
        v-for="(cta, index) in props.ctas"
        :key="`cta-${index}`"
        :href="cta.href"
        :copy="cta.copy"
        :variant="cta.variant as ButtonVariant"
        :theme-variant="cta.themeVariant"
        :theme="cta.theme"
        :is-dark-theme="!!props.image"
        :aria-label="
          HeroAccessibilityBuilder.generateCtaAriaLabel(cta.copy, cta.href)
        "
        role="link"
      />
    </nav>
  </section>
</template>
