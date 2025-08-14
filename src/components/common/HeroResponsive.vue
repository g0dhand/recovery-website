<script setup lang="ts">
import { computed } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
import { createDefaultTheme } from '../../types/UniversalTheme';
import { HeroAccessibilityBuilder } from '../../utils/heroAccessibility';
import { useUniversalThemeAdapter } from '../../utils/universalThemeAdapter';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import OptimizedImage from './OptimizedImage.vue';
import type { ButtonVariant } from '../../types/CallToActionElementProps';
import type { HeroElementProps } from '../../types/HeroElementProps';
import type { ResponsiveTextSize } from '../../utils/textStyles';

const props = withDefaults(defineProps<HeroElementProps>(), {
  theme: () => createDefaultTheme('hero'),
});

const isVisible = computed(() => true);

// Merge default theme with user overrides
const resolvedThemeConfig = computed(() => ({
  ...createDefaultTheme('hero'),
  ...props.theme,
  hasImage: Boolean(props.image),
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
  containerClasses,
  headlineClasses,
  subheadlineClasses,
  ctaClasses,
  backgroundClasses,
  textConfigs,
} = useComponentStyles(adaptedStylesConfig.value);

// Computed weight for subheadline to handle type casting
const subheadlineWeight = computed(() => {
  const weight =
    'subheadline' in textConfigs ? textConfigs.subheadline.weight : 'normal';
  return weight as
    | 'light'
    | 'bold'
    | 'thin'
    | 'extralight'
    | 'normal'
    | 'medium'
    | 'semibold'
    | 'extrabold'
    | 'black'
    | undefined;
});

// Accessibility attributes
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
    <div
      v-if="props.image"
      class="absolute inset-0 transition-all duration-1500 ease-out overflow-hidden"
      :class="isVisible ? 'opacity-90 scale-100' : 'opacity-0 scale-105'"
    >
      <OptimizedImage
        :src="props.image.src"
        :alt="props.image.alt"
        :width="props.image.width"
        :height="props.image.height"
        class="w-full h-full object-cover transition-transform duration-1500 ease-out"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        sizes="100vw"
      />
      <div
        class="absolute inset-0 pointer-events-none"
        :style="{
          background: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3))',
        }"
        aria-hidden="true"
      />
    </div>

    <!-- Optional Hero Overlay Image -->
    <div
      v-if="props.overlayImage"
      class="absolute left-4 md:left-8 lg:left-12 bottom-0 transform translate-y-8 z-50 w-80 md:w-96 lg:w-112 h-40 md:h-48 lg:h-56 rounded-lg shadow-2xl overflow-hidden transition-all duration-700 ease-out"
      :class="
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
      "
    >
      <OptimizedImage
        :src="props.overlayImage.src"
        :alt="props.overlayImage.alt"
        :width="props.overlayImage.width || 300"
        :height="props.overlayImage.height || 200"
        class="w-full h-full object-cover object-center"
        loading="eager"
      />

      <!-- Text Overlay (if overlayText is provided) -->
      <div
        v-if="props.overlayText"
        class="absolute inset-0 flex items-center justify-center p-4"
      >
        <BodyElement
          as="p"
          :responsive-size="'sm' as ResponsiveTextSize"
          :weight="'bold'"
          :theme-color-variant="'primary'"
          :theme="'light'"
          :copy="props.overlayText"
          class="text-white text-center font-bold text-sm md:text-base lg:text-lg leading-tight drop-shadow-2xl shadow-black [text-shadow:_2px_2px_4px_rgb(0_0_0_/_80%)]"
        />
      </div>
    </div>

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
        :weight="subheadlineWeight"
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
