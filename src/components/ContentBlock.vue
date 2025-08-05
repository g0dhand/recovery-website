<script setup lang="ts">
import { useContentBlock } from '../composables/useContentBlock';
import { useScrollAnimation } from '../composables/useScrollAnimation';
import { ContentBlockAccessibilityBuilder } from '../utils/contentBlockAccessibility';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import type { ButtonVariant } from '../types/CallToActionElementProps';
import type { ContentBlockProps } from '../types/ContentBlockProps';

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

// Use composable for component logic
const {
  containerClasses,
  innerContainerClasses,
  contentClasses,
  imageClasses,
  imageInnerClasses,
  ctaNavClasses,
  hasSubHeadline,
  hasImage,
  hasCtas,
} = useContentBlock(props);

// Use scroll animation composable
const {
  elementRef,
  getFadeInUpClasses,
  getSlideInLeftClasses,
  getSlideInRightClasses,
  getScaleInClasses: _getScaleInClasses,
} = useScrollAnimation();

// Accessibility attributes
const sectionAttrs = ContentBlockAccessibilityBuilder.getSectionAttributes();
const headlineAttrs = ContentBlockAccessibilityBuilder.getHeadlineAttributes();
const navigationAttrs =
  ContentBlockAccessibilityBuilder.getNavigationAttributes();
const imageAttrs = ContentBlockAccessibilityBuilder.getImageAttributes();
</script>

<template>
  <section
    :id="props.id"
    ref="elementRef"
    :class="[...containerClasses, ...getFadeInUpClasses()]"
    :role="sectionAttrs.role"
    :aria-labelledby="sectionAttrs['aria-labelledby']"
  >
    <div :class="innerContainerClasses">
      <!-- Content Section -->
      <div :class="contentClasses">
        <!-- Headline -->
        <HeadlineElement
          :id="headlineAttrs.id"
          :copy="props.headline"
          :size="props.headlineSize"
          :weight="props.headlineWeight"
          :color="props.headlineColor"
          :color-variant="props.headlineColorVariant"
          :as="props.headlineAs"
          :class="getSlideInLeftClasses(0.1)"
        />

        <!-- Sub-headline (optional) -->
        <HeadlineElement
          v-if="hasSubHeadline"
          :copy="props.subHeadline!"
          :size="props.subHeadlineSize"
          :weight="props.subHeadlineWeight"
          :color="props.subHeadlineColor"
          :color-variant="props.subHeadlineColorVariant"
          as="h3"
          :class="getSlideInLeftClasses(0.2)"
        />

        <!-- Body Copy -->
        <BodyElement
          :copy="props.copy"
          :size="props.copySize"
          :weight="props.copyWeight"
          :color="props.copyColor"
          :color-variant="props.copyColorVariant"
          as="p"
          :class="getSlideInLeftClasses(0.3)"
        />

        <!-- CTAs (optional) -->
        <nav
          v-if="hasCtas"
          :class="[...ctaNavClasses, ...getSlideInLeftClasses(0.4)]"
          :role="navigationAttrs.role"
          :aria-label="navigationAttrs['aria-label']"
        >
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
      <div
        v-if="hasImage"
        :class="[...imageClasses, ...getSlideInRightClasses(0.2)]"
      >
        <div :class="imageInnerClasses">
          <img
            :src="props.image!.src"
            :alt="props.image!.alt"
            :width="props.image!.width"
            :height="props.image!.height"
            :role="imageAttrs.role"
            :loading="imageAttrs.loading"
            class="w-full h-auto rounded"
          />
        </div>
      </div>
    </div>
  </section>
</template>
