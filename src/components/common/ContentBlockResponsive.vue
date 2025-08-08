<script setup lang="ts">
import { computed, ref } from 'vue';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { TextStyleBuilder } from '../../utils/textStyles';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import OptimizedImage from './OptimizedImage.vue';
import type { ContentBlockProps } from '../../types/ContentBlockProps';

const props = withDefaults(defineProps<ContentBlockProps>(), {
  headlineSize: '3xl', // Main content block headlines (not hero-level)
  headlineWeight: 'bold',
  headlineColor: 'primary',
  headlineColorVariant: 'dark',
  headlineAs: 'h2',
  subHeadlineSize: 'xl', // Subheadlines should be smaller than main headline
  subHeadlineWeight: 'semibold',
  copySize: 'lg', // Body copy should be readable but not oversized
  copyWeight: 'normal',
  layout: 'image-left',
  theme: 'light', // Default theme for content blocks
});

// Computed theme values with intelligent defaults
const resolvedTheme = computed(() => {
  if (props.theme && props.theme !== 'auto') {
    return props.theme;
  }

  // Auto theme detection - content blocks typically use light theme
  if (props.theme === 'auto') {
    return 'light';
  }

  return 'light';
});

const headlineThemeVariant = computed(
  () => props.headlineThemeVariant || 'primary'
);

const subHeadlineThemeVariant = computed(
  () => props.subHeadlineThemeVariant || 'secondary'
);

const copyThemeVariant = computed(() => props.copyThemeVariant || 'primary');

// Modern responsive design approach
const { getResponsiveClasses, getResponsiveValue } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

const containerRef = ref<globalThis.HTMLElement>();

// Enhanced responsive text configurations
const headlineResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: 'xl',
  sm: '2xl',
  md: '3xl',
  lg: '4xl',
});

const headlineResponsiveWeight = TextStyleBuilder.createResponsiveWeight({
  xs: 'semibold',
  md: 'bold',
});

const subHeadlineResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: 'lg',
  sm: 'xl',
  md: 'xl',
});

const copyResponsiveSize = TextStyleBuilder.createResponsiveSize({
  xs: 'base',
  sm: 'lg',
  md: 'lg',
});

// Computed properties
const hasImage = computed(() => Boolean(props.image));
const hasCtas = computed(() => Boolean(props.ctas && props.ctas.length > 0));

// Responsive classes using the composable
const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['py-4', 'px-4', 'max-w-7xl', 'mx-auto'],
    desktop: ['py-8', 'px-6', 'max-w-7xl', 'mx-auto'],
  })
);

const layoutClasses = computed(() => {
  if (!hasImage.value) {
    return ['flex', 'flex-col', 'items-center', 'gap-4'];
  }

  return getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'items-center', 'gap-4'],
    desktop:
      props.layout === 'image-right'
        ? ['flex', 'flex-row-reverse', 'items-center', 'gap-8']
        : ['flex', 'flex-row', 'items-center', 'gap-8'],
  });
});

const contentClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'flex-1',
      'bg-white',
      'p-4',
      'rounded',
      'flex',
      'flex-col',
      'gap-4',
      'text-center',
    ],
    desktop: [
      'flex-1',
      'bg-white',
      'p-4',
      'rounded',
      'flex',
      'flex-col',
      'gap-4',
      hasImage.value ? 'text-left' : 'text-center',
    ],
  })
);

const imageClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    desktop: ['flex-[1.5]', 'relative'],
  })
);

const imageStyle = computed(() => ({
  transform: getResponsiveValue({
    mobile: 'translateY(0)',
    desktop: 'translateY(-1.25rem)',
  }),
}));

const ctaClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-wrap', 'gap-4', 'justify-center'],
    desktop: [
      'flex',
      'flex-wrap',
      'gap-4',
      hasImage.value ? 'justify-start' : 'justify-center',
    ],
  })
);
</script>

<template>
  <section
    :id="props.id"
    ref="containerRef"
    :class="[...containerClasses, props.className]"
  >
    <div :class="layoutClasses">
      <!-- Image Section (appears first in DOM for mobile-first) -->
      <div v-if="hasImage" :class="imageClasses">
        <div class="rounded overflow-hidden relative z-10" :style="imageStyle">
          <OptimizedImage
            :src="props.image!.src"
            :alt="props.image!.alt"
            :width="props.image!.width"
            :height="props.image!.height"
            class="w-full h-auto rounded"
            loading="lazy"
            fetchpriority="auto"
          />
        </div>
      </div>

      <!-- Content Section -->
      <div :class="contentClasses">
        <HeadlineElement
          :copy="props.headline"
          :responsive-size="headlineResponsiveSize"
          :responsive-weight="headlineResponsiveWeight"
          :theme-color-variant="headlineThemeVariant"
          :theme="resolvedTheme"
          :as="props.headlineAs"
        />

        <HeadlineElement
          v-if="props.subHeadline"
          :copy="props.subHeadline"
          :responsive-size="subHeadlineResponsiveSize"
          weight="semibold"
          :theme-color-variant="subHeadlineThemeVariant"
          :theme="resolvedTheme"
          as="h3"
        />

        <BodyElement
          :copy="props.copy"
          :responsive-size="copyResponsiveSize"
          weight="normal"
          :theme-color-variant="copyThemeVariant"
          :theme="resolvedTheme"
          as="p"
        />

        <nav v-if="hasCtas" :class="ctaClasses">
          <CallToActionElement
            v-for="(cta, index) in props.ctas"
            :key="`cta-${index}`"
            :href="cta.href"
            :copy="cta.copy"
            :variant="cta.variant"
            :theme-variant="cta.themeVariant"
            :theme="cta.theme"
          />
        </nav>
      </div>
    </div>
  </section>
</template>
