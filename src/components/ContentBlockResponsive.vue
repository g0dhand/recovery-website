<script setup lang="ts">
import { computed, ref } from 'vue';
import { useResponsiveDesign } from '../composables/useResponsiveDesign';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import OptimizedImage from './OptimizedImage.vue';
import type { ContentBlockProps } from '../types/ContentBlockProps';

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
});

// Modern responsive design approach
const { getResponsiveClasses, getResponsiveValue } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

const containerRef = ref<globalThis.HTMLElement>();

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
          :size="props.headlineSize"
          :weight="props.headlineWeight"
          :color="props.headlineColor"
          :color-variant="props.headlineColorVariant"
          :as="props.headlineAs"
        />

        <HeadlineElement
          v-if="props.subHeadline"
          :copy="props.subHeadline"
          :size="props.subHeadlineSize"
          :weight="props.subHeadlineWeight"
          :color="props.subHeadlineColor"
          :color-variant="props.subHeadlineColorVariant"
          as="h3"
        />

        <BodyElement
          :copy="props.copy"
          :size="props.copySize"
          :weight="props.copyWeight"
          :color="props.copyColor"
          :color-variant="props.copyColorVariant"
          as="p"
        />

        <nav v-if="hasCtas" :class="ctaClasses">
          <CallToActionElement
            v-for="(cta, index) in props.ctas"
            :key="`cta-${index}`"
            :href="cta.href"
            :copy="cta.copy"
            :variant="cta.variant"
          />
        </nav>
      </div>
    </div>
  </section>
</template>
