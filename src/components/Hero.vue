<script setup lang="ts">
import { useHeroAnimation } from '../composables/useHeroAnimation';
import { HeroAccessibilityBuilder } from '../utils/heroAccessibility';
import { HeroStyleBuilder } from '../utils/heroStyles';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import HeadlineElement from './HeadlineElement.vue';
import HeroImage from './HeroImage.vue';
import type { ButtonVariant } from '../types/CallToActionElementProps';
import type { HeroElementProps } from '../types/HeroElementProps';

const props = defineProps<HeroElementProps>();

const {
  containerClasses,
  headlineVisible,
  subheadlineVisible,
  ctasVisible,
  backgroundVisible,
  imageVisible,
} = useHeroAnimation(props.variant || 'full', props.backgroundColor);

const sectionAttrs = HeroAccessibilityBuilder.getSectionAttributes();
const headlineAttrs = HeroAccessibilityBuilder.getHeadlineAttributes();
const subheadlineAttrs = HeroAccessibilityBuilder.getSubheadlineAttributes();
const navigationAttrs = HeroAccessibilityBuilder.getNavigationAttributes();
const navigationClasses = HeroStyleBuilder.getNavigationClasses();
</script>

<template>
  <section
    :role="sectionAttrs.role"
    :aria-labelledby="sectionAttrs.labelledBy"
    :aria-describedby="sectionAttrs.describedBy"
    :class="containerClasses"
  >
    <!-- Animated background (only if no custom backgroundColor) -->
    <div
      v-if="!props.backgroundColor"
      :class="HeroStyleBuilder.getBackgroundClasses(backgroundVisible)"
    />

    <!-- Optional Hero Background Image -->
    <HeroImage
      v-if="props.image"
      :src="props.image.src"
      :alt="props.image.alt"
      :width="props.image.width"
      :height="props.image.height"
      :is-visible="imageVisible"
    />

    <!-- Animated content -->
    <div :class="HeroStyleBuilder.getHeadlineClasses(headlineVisible)">
      <HeadlineElement
        :id="headlineAttrs.id"
        as="h1"
        size="5xl"
        weight="bold"
        :color="props.image ? 'white' : 'primary'"
        :color-variant="props.image ? 'normal' : 'dark'"
        :copy="props.headline"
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
        :color="props.image ? 'white' : 'secondary'"
        :color-variant="props.image ? 'normal' : 'normal'"
        :copy="props.subheadline ?? ''"
      />
    </div>

    <nav
      :role="navigationAttrs.role"
      :aria-label="navigationAttrs.ariaLabel"
      :class="[navigationClasses, HeroStyleBuilder.getCtasClasses(ctasVisible)]"
    >
      <CallToActionElement
        v-for="(cta, index) in props.ctas"
        :key="`cta-${index}`"
        :href="cta.href"
        :copy="cta.copy"
        :variant="cta.variant as ButtonVariant"
        :is-dark-theme="!!props.image"
        :aria-label="
          HeroAccessibilityBuilder.generateCtaAriaLabel(cta.copy, cta.href)
        "
        role="link"
      />
    </nav>
  </section>
</template>
