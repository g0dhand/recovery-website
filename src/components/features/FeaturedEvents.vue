<script setup lang="ts">
import { computed } from 'vue';
import { useComponentStyles } from '../../composables/useComponentStyles';
import { useFeaturedEvents } from '../../composables/useFeaturedEvents';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { FEATURED_EVENTS_CONTENT } from '../../constants/featuredEventsConstants';
import { createDefaultTheme } from '../../types/UniversalTheme';
import { useUniversalThemeAdapter } from '../../utils/universalThemeAdapter';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import Icon from '../ui/Icon.vue';
import EventCard from './EventCard.vue';
import type { FeaturedEventsProps } from '../../types/FeaturedEventsProps';

// Props with intelligent defaults
interface Props extends FeaturedEventsProps {}

const props = withDefaults(defineProps<Props>(), {
  maxEvents: 3,
  showLoadingState: true,
  showErrorState: true,
});

// Data management (Single Responsibility)
const { featuredEvents, loading, error } = useFeaturedEvents(props.maxEvents);

const isVisible = computed(() => true);

// Merge default theme with user overrides
const resolvedThemeConfig = computed(() => {
  const defaultTheme = createDefaultTheme('featuredEvents');

  // If user provides a theme prop, merge it with defaults
  if (props.theme) {
    return {
      ...defaultTheme,
      ...props.theme,
      componentType: 'featuredEvents' as const,
    };
  }

  return defaultTheme;
});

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
  copyThemeVariant,
  containerClasses,
} = useComponentStyles(adaptedStylesConfig.value);

// Type-safe theme variants for HeadlineElement and BodyElement components
const typedHeadlineThemeVariant = computed(() => {
  return headlineThemeVariant.value as 'primary' | 'secondary' | 'accent';
});

const typedCopyThemeVariant = computed(() => {
  return copyThemeVariant.value as 'primary' | 'secondary' | 'muted';
});

// Responsive design for grid classes
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: { tablet: 768, desktop: 1024 },
});

// Grid classes for events layout
const gridClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['grid', 'gap-4', 'grid-cols-1', 'w-full', 'items-start'],
    tablet: ['grid', 'gap-6', 'md:grid-cols-2', 'w-full', 'items-start'],
    desktop: ['grid', 'gap-6', 'lg:grid-cols-3', 'w-full', 'items-start'],
  })
);

// Header classes for section header
const headerClasses = computed(() => [
  'w-full', // Take full width
  'flex',
  'flex-col',
  'text-center', // Mobile: center align
  'md:text-left', // Tablet and up: left align
  'md:items-start', // Desktop: align items to start
  'mb-8',
  'md:mb-10',
  'lg:mb-12',
]);

// Content resolution (DRY principle)
const heading = props.heading || FEATURED_EVENTS_CONTENT.defaults.heading;
const description =
  props.description || FEATURED_EVENTS_CONTENT.defaults.description;
</script>

<template>
  <section
    :id="props.id"
    :class="[props.className, 'featured-events-section', ...containerClasses]"
  >
    <!-- Section Header -->
    <div :class="headerClasses">
      <HeadlineElement
        as="h2"
        :responsive-size="{ xs: '2xl', sm: '3xl', md: '3xl' }"
        :theme-color-variant="typedHeadlineThemeVariant"
        :theme="resolvedTheme"
        class="mb-4 font-bold"
        :copy="heading"
      />
      <BodyElement
        :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        class="max-w-2xl mx-auto md:mx-0"
        :copy="description"
      />
    </div>

    <!-- Loading State -->
    <div
      v-if="loading && props.showLoadingState"
      :class="[...gridClasses, 'animate-pulse']"
    >
      <div
        v-for="i in props.maxEvents"
        :key="i"
        class="bg-slate-200 rounded-xl h-96"
      />
    </div>

    <!-- Error State -->
    <div v-else-if="error && props.showErrorState" class="text-center py-12">
      <Icon
        :name="FEATURED_EVENTS_CONTENT.states.error.icon"
        size="2xl"
        class="mx-auto mb-4 text-amber-500"
      />
      <BodyElement
        :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        class="mb-4 font-medium"
        :copy="FEATURED_EVENTS_CONTENT.states.error.heading"
      />
      <BodyElement
        :responsive-size="{ xs: 'sm', sm: 'base', md: 'base' }"
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        :copy="FEATURED_EVENTS_CONTENT.states.error.description"
      />
    </div>

    <!-- No Events State -->
    <div v-else-if="featuredEvents.length === 0" class="text-center py-12">
      <Icon
        :name="FEATURED_EVENTS_CONTENT.states.empty.icon"
        size="2xl"
        class="mx-auto mb-4 text-slate-400"
      />
      <BodyElement
        :responsive-size="{ xs: 'base', sm: 'lg', md: 'lg' }"
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        class="mb-2 font-medium"
        :copy="FEATURED_EVENTS_CONTENT.states.empty.heading"
      />
      <BodyElement
        :responsive-size="{ xs: 'sm', sm: 'base', md: 'base' }"
        :theme-color-variant="typedCopyThemeVariant"
        :theme="resolvedTheme"
        :copy="FEATURED_EVENTS_CONTENT.states.empty.description"
      />
    </div>

    <!-- Events Grid -->
    <div v-else :class="gridClasses">
      <EventCard
        v-for="event in featuredEvents"
        :key="event.uid"
        :event="event"
        :show-featured-badge="true"
      />
    </div>
  </section>
</template>
