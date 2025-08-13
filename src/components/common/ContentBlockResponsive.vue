<script setup lang="ts">
import { computed, ref } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
import { createDefaultTheme } from '../../types/UniversalTheme';
import { useUniversalThemeAdapter } from '../../utils/universalThemeAdapter';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import OptimizedImage from './OptimizedImage.vue';
import type { ContentBlockProps } from '../../types/ContentBlockProps';

const props = withDefaults(defineProps<ContentBlockProps>(), {
  headlineAs: 'h2',
  layout: 'image-left',
  theme: () => createDefaultTheme('contentBlock'),
});

const containerRef = ref<globalThis.HTMLElement>();
const isVisible = computed(() => true);

// Merge default theme with user overrides
const resolvedThemeConfig = computed(() => ({
  ...createDefaultTheme('contentBlock'),
  ...props.theme,
  hasImage: Boolean(props.image),
  layout: props.layout,
}));

// Adapt universal theme to existing styling system
const adaptedStylesConfig = computed(() =>
  useUniversalThemeAdapter(resolvedThemeConfig.value, {
    isVisible: isVisible.value,
  })
);

// Centralized styling - now driven by universal theme config
const {
  resolvedTheme,
  headlineThemeVariant,
  subheadlineThemeVariant,
  copyThemeVariant,
  containerClasses,
  ctaClasses,
  textConfigs,
} = useComponentStyles(adaptedStylesConfig.value);

// Type-safe theme variant for HeadlineElement component
const headlineSubThemeVariant = computed(() => {
  return subheadlineThemeVariant.value as 'primary' | 'secondary' | 'accent';
});

// Computed properties for layout and content
const hasImage = computed(() => Boolean(props.image));
const hasCtas = computed(() => Boolean(props.ctas && props.ctas.length > 0));
</script>

<template>
  <section
    :id="props.id"
    ref="containerRef"
    :class="[...containerClasses, props.className]"
  >
    <!-- Layout wrapper - responsive flex container -->
    <div
      :class="[
        'flex',
        'items-center',
        'gap-4',
        hasImage
          ? [
              'flex-col', // Mobile: always stacked
              props.layout === 'image-right'
                ? 'md:flex-row-reverse' // Desktop: image on right
                : 'md:flex-row', // Desktop: image on left
              'md:gap-8', // Larger gap on desktop
            ]
          : ['flex-col', 'items-center'], // No image: center everything
      ]"
    >
      <!-- Image Section (appears first in DOM for mobile-first) -->
      <div v-if="hasImage" :class="['w-full', 'md:flex-[1.5]', 'relative']">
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
      <div
        :class="[
          'flex-1',
          'bg-white',
          'p-4',
          'rounded',
          'flex',
          'flex-col',
          'gap-4',
          hasImage ? 'text-center md:text-left' : 'text-center',
        ]"
      >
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
          :responsive-weight="textConfigs.headline.weight"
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
