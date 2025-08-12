<script setup lang="ts">
import { computed, ref } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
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

const containerRef = ref<globalThis.HTMLElement>();

// Animation state - could be enhanced with intersection observer
const isVisible = computed(() => true);

// Centralized styling system - replaces ~100+ lines of styling logic!
const {
  resolvedTheme,
  headlineThemeVariant,
  subheadlineThemeVariant,
  copyThemeVariant,
  containerClasses,
  ctaClasses,
  textConfigs,
} = useComponentStyles({
  componentType: 'contentBlock',
  theme: {
    theme: props.theme,
    headlineThemeVariant: props.headlineThemeVariant,
    subheadlineThemeVariant: props.subHeadlineThemeVariant as
      | 'primary'
      | 'secondary'
      | 'muted',
    copyThemeVariant: props.copyThemeVariant,
  },
  variant: {
    variant: 'small', // Content blocks are typically smaller than hero
    hasImage: Boolean(props.image),
  },
  animation: {
    isVisible: isVisible.value,
    duration: 800, // Slightly faster than hero
  },
});

// Type-safe theme variant for HeadlineElement component
const headlineSubThemeVariant = computed(() => {
  return subheadlineThemeVariant.value as 'primary' | 'secondary' | 'accent';
});

// Computed properties for layout and content
const hasImage = computed(() => Boolean(props.image));
const hasCtas = computed(() => Boolean(props.ctas && props.ctas.length > 0));

// Custom layout classes for content blocks with images
const layoutClasses = computed(() => {
  if (!hasImage.value) {
    return ['flex', 'flex-col', 'items-center', 'gap-4'];
  }

  const baseClasses = ['flex', 'items-center', 'gap-4'];

  // Responsive layout: mobile always stacked, desktop respects layout prop
  if (props.layout === 'image-right') {
    return [
      ...baseClasses,
      'flex-col', // Mobile: stacked
      'md:flex-row-reverse', // Desktop: image on right
      'md:gap-8',
    ];
  }

  return [
    ...baseClasses,
    'flex-col', // Mobile: stacked
    'md:flex-row', // Desktop: image on left
    'md:gap-8',
  ];
});

const contentClasses = computed(() => [
  'flex-1',
  'bg-white',
  'p-4',
  'rounded',
  'flex',
  'flex-col',
  'gap-4',
  hasImage.value ? 'text-center md:text-left' : 'text-center',
]);

const imageClasses = computed(() => ['w-full', 'md:flex-[1.5]', 'relative']);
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
        <div
          class="rounded overflow-hidden relative z-10 transform md:-translate-y-5"
        >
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
          :responsive-size="textConfigs.headline.size"
          :responsive-weight="textConfigs.headline.weight"
          :theme-color-variant="headlineThemeVariant"
          :theme="resolvedTheme"
          :as="props.headlineAs"
        />

        <HeadlineElement
          v-if="props.subHeadline"
          :copy="props.subHeadline"
          :responsive-size="
            'subheadline' in textConfigs
              ? textConfigs.subheadline.size
              : textConfigs.headline.size
          "
          :weight="
            'subheadline' in textConfigs
              ? textConfigs.subheadline.weight
              : 'semibold'
          "
          :theme-color-variant="headlineSubThemeVariant"
          :theme="resolvedTheme"
          as="h3"
        />

        <BodyElement
          :copy="props.copy"
          :responsive-size="
            'body' in textConfigs
              ? textConfigs.body.size
              : textConfigs.headline.size
          "
          :weight="'body' in textConfigs ? textConfigs.body.weight : 'normal'"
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
