<script setup lang="ts">
import HeadlineElement from './HeadlineElement.vue';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import heroCopy from '../content/heroCopy.json';
import type { ButtonVariant } from '../types/CallToActionElementProps';
import { useHeroAnimation } from '../composables/useHeroAnimation';
import { HeroStyleBuilder } from '../utils/heroStyles';
import { HeroAccessibilityBuilder } from '../utils/heroAccessibility';

const { containerClasses } = useHeroAnimation();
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
    <HeadlineElement
      :id="headlineAttrs.id"
      size="5xl"
      weight="bold"
      color="text-gray-900"
      :copy="heroCopy.headline"
      :role="headlineAttrs.role"
      :aria-level="headlineAttrs.ariaLevel"
    />
    <BodyElement
      :id="subheadlineAttrs.id"
      size="xl"
      weight="normal"
      color="text-gray-600"
      :copy="heroCopy.subheadline"
    />
    <nav
      :role="navigationAttrs.role"
      :aria-label="navigationAttrs.ariaLabel"
      :class="navigationClasses"
    >
      <CallToActionElement
        v-for="(cta, index) in heroCopy.ctas"
        :key="`cta-${index}`"
        :href="cta.href"
        :copy="cta.copy"
        :variant="cta.variant as ButtonVariant"
        :aria-label="
          HeroAccessibilityBuilder.generateCtaAriaLabel(cta.copy, cta.href)
        "
        role="link"
      />
    </nav>
  </section>
</template>
