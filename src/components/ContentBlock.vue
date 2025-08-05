<script setup lang="ts">
import { computed } from 'vue';
import type { ButtonVariant } from '../types/CallToActionElementProps';
import type { ContentBlockProps } from '../types/ContentBlockProps';
import { ContentBlockStyleBuilder } from '../utils/contentBlockStyles';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';

const props = withDefaults(defineProps<ContentBlockProps>(), {
  headlineSize: 'xl',
  headlineWeight: 'bold',
  headlineColor: 'primary',
  headlineColorVariant: 'dark',
  headlineAs: 'h2',

  subHeadlineSize: 'lg',
  subHeadlineWeight: 'normal',
  subHeadlineColor: 'secondary',
  subHeadlineColorVariant: 'normal',

  copySize: 'base',
  copyWeight: 'normal',
  copyColor: 'body',
  copyColorVariant: 'normal',

  layout: 'image-left',
});

// Create style builder instance
const styleBuilder = new ContentBlockStyleBuilder(props);

// Computed classes using the style builder
const containerClasses = computed(() => styleBuilder.buildContainerClasses());
const innerContainerClasses = computed(() =>
  styleBuilder.buildInnerContainerClasses()
);
const contentClasses = computed(() => styleBuilder.buildContentClasses());
const imageClasses = computed(() => styleBuilder.buildImageClasses());
const imageInnerClasses = computed(() => styleBuilder.buildImageInnerClasses());
const ctaNavClasses = computed(() => styleBuilder.buildCtaNavClasses());
</script>

<template>
  <section :id="props.id" :class="containerClasses">
    <div :class="innerContainerClasses">
      <!-- Content Section -->
      <div :class="contentClasses">
        <!-- Headline -->
        <HeadlineElement
          :copy="props.headline"
          :size="props.headlineSize"
          :weight="props.headlineWeight"
          :color="props.headlineColor"
          :color-variant="props.headlineColorVariant"
          :as="props.headlineAs"
        />

        <!-- Sub-headline (optional) -->
        <HeadlineElement
          v-if="props.subHeadline"
          :copy="props.subHeadline"
          :size="props.subHeadlineSize"
          :weight="props.subHeadlineWeight"
          :color="props.subHeadlineColor"
          :color-variant="props.subHeadlineColorVariant"
          as="h3"
        />

        <!-- Body Copy -->
        <BodyElement
          :copy="props.copy"
          :size="props.copySize"
          :weight="props.copyWeight"
          :color="props.copyColor"
          :color-variant="props.copyColorVariant"
          as="p"
        />

        <!-- CTAs (optional) -->
        <nav v-if="props.ctas && props.ctas.length > 0" :class="ctaNavClasses">
          <CallToActionElement
            v-for="(cta, index) in props.ctas"
            :key="`cta-${index}`"
            :href="cta.href"
            :copy="cta.copy"
            :variant="cta.variant as ButtonVariant"
          />
        </nav>
      </div>

      <!-- Image Section (optional) -->
      <div v-if="props.image" :class="imageClasses">
        <div :class="imageInnerClasses">
          <img
            :src="props.image.src"
            :alt="props.image.alt"
            :width="props.image.width"
            :height="props.image.height"
            class="w-full h-auto rounded"
          />
        </div>
      </div>
    </div>
  </section>
</template>
