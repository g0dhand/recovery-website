<!-- 
  REFACTORED HeroResponsive Component
  This demonstrates how to use the centralized styling system 
  instead of having styling logic in every component
-->
<script setup lang="ts">
import { computed } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
import { HeroAccessibilityBuilder } from '../../utils/heroAccessibility';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import HeroImage from './HeroImage.vue';
import type { ButtonVariant } from '../../types/CallToActionElementProps';
import type { HeroElementProps } from '../../types/HeroElementProps';

const props = defineProps<HeroElementProps>();

// Animation state (could be enhanced with intersection observer)
const isVisible = computed(() => true);

// Centralized styling system - replaces ~200 lines of styling logic!
const {
  resolvedTheme,
  headlineThemeVariant,
  subheadlineThemeVariant,
  containerClasses,
  headlineClasses,
  subheadlineClasses,
  ctaClasses,
  backgroundClasses,
  textConfigs,
} = useComponentStyles({
  componentType: 'hero',
  theme: {
    theme: props.theme,
    headlineThemeVariant: props.headlineThemeVariant,
    subheadlineThemeVariant: props.subheadlineThemeVariant,
  },
  variant: {
    variant: props.variant,
    backgroundColor: props.backgroundColor,
    hasImage: !!props.image,
  },
  animation: {
    isVisible: isVisible.value,
    duration: 1000,
  },
});

// Accessibility attributes (these could also be centralized)
const sectionAttrs = HeroAccessibilityBuilder.getSectionAttributes();
const headlineAttrs = HeroAccessibilityBuilder.getHeadlineAttributes();
const subheadlineAttrs = HeroAccessibilityBuilder.getSubheadlineAttributes();
const navigationAttrs = HeroAccessibilityBuilder.getNavigationAttributes();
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
        :responsive-size="textConfigs.headline.size"
        :responsive-weight="textConfigs.headline.weight"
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
        :responsive-size="
          'subheadline' in textConfigs
            ? textConfigs.subheadline.size
            : textConfigs.headline.size
        "
        :weight="
          'subheadline' in textConfigs
            ? textConfigs.subheadline.weight
            : 'normal'
        "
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
