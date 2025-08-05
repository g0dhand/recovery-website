<script setup lang="ts">
import { useHeroAnimation } from '../composables/useHeroAnimation';

import type { ButtonVariant } from '../types/CallToActionElementProps';
import type { HeroElementProps } from '../types/HeroElementProps';
import { HeroAccessibilityBuilder } from '../utils/heroAccessibility';
import { HeroStyleBuilder } from '../utils/heroStyles';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import HeroImage from './HeroImage.vue';

const {
  containerClasses,
  headlineVisible,
  subheadlineVisible,
  ctasVisible,
  backgroundVisible,
  imageVisible,
} = useHeroAnimation();

const sectionAttrs = HeroAccessibilityBuilder.getSectionAttributes();
const headlineAttrs = HeroAccessibilityBuilder.getHeadlineAttributes();
const subheadlineAttrs = HeroAccessibilityBuilder.getSubheadlineAttributes();
const navigationAttrs = HeroAccessibilityBuilder.getNavigationAttributes();
const navigationClasses = HeroStyleBuilder.getNavigationClasses();

defineProps<HeroElementProps>();
</script>

<template>
  <section
    :role="sectionAttrs.role"
    :aria-labelledby="sectionAttrs.labelledBy"
    :aria-describedby="sectionAttrs.describedBy"
    :class="containerClasses"
  >
    <!-- Animated background -->
    <div :class="HeroStyleBuilder.getBackgroundClasses(backgroundVisible)" />

    <!-- Optional Hero Background Image -->
    <HeroImage
      v-if="image"
      :src="image.src"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      :is-visible="imageVisible"
    />

    <!-- Animated content -->
    <div :class="HeroStyleBuilder.getHeadlineClasses(headlineVisible)">
      <HeadlineElement
        :id="headlineAttrs.id"
        as="h1"
        size="5xl"
        weight="bold"
        :color="image ? 'white' : 'primary'"
        :color-variant="image ? 'normal' : 'dark'"
        :copy="headline"
        :role="headlineAttrs.role"
        :aria-level="headlineAttrs.ariaLevel"
      />
    </div>

    <div :class="HeroStyleBuilder.getSubheadlineClasses(subheadlineVisible)">
      <BodyElement
        :id="subheadlineAttrs.id"
        as="p"
        size="xl"
        weight="normal"
        :color="image ? 'white' : 'secondary'"
        :color-variant="image ? 'normal' : 'normal'"
        :copy="subheadline"
      />
    </div>

    <nav
      :role="navigationAttrs.role"
      :aria-label="navigationAttrs.ariaLabel"
      :class="[navigationClasses, HeroStyleBuilder.getCtasClasses(ctasVisible)]"
    >
      <CallToActionElement
        v-for="(cta, index) in ctas"
        :key="`cta-${index}`"
        :href="cta.href"
        :copy="cta.copy"
        :variant="cta.variant as ButtonVariant"
        :is-dark-theme="!!image"
        :aria-label="
          HeroAccessibilityBuilder.generateCtaAriaLabel(cta.copy, cta.href)
        "
        role="link"
      />
    </nav>
  </section>
</template>
