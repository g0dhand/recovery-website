<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import { getFeaturedEvents } from '../../services/ClientEventService';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import Icon from '../ui/Icon.vue';
import EventCard from './EventCard.vue';
import type { Event } from '../../types/Events';
import type { FeaturedEventsProps } from '../../types/FeaturedEventsProps';

// Props with intelligent defaults
interface Props extends FeaturedEventsProps {}

const props = withDefaults(defineProps<Props>(), {
  maxEvents: 3,
  showLoadingState: true,
  showErrorState: true,
});

// Modern responsive design approach
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

// Reactive state
const featuredEvents = ref<Event[]>([]);
const loading = ref(true);
const error = ref(false);

// Responsive classes using the composable
const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['py-8', 'px-4', 'max-w-7xl', 'mx-auto'],
    desktop: ['py-16', 'px-6', 'max-w-7xl', 'mx-auto'],
  })
);

const headerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-center', 'mb-8'],
    desktop: ['text-left', 'mb-12'],
  })
);

const gridClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['grid', 'gap-4', 'grid-cols-1'],
    tablet: ['grid', 'gap-6', 'md:grid-cols-2'],
    desktop: ['grid', 'gap-6', 'lg:grid-cols-3', 'items-start'],
  })
);

// Load featured events on mount
onMounted(async () => {
  try {
    loading.value = true;
    error.value = false;
    const events = await getFeaturedEvents();
    featuredEvents.value = events;
  } catch (err) {
    console.error('Failed to load featured events:', err);
    error.value = true;
  } finally {
    loading.value = false;
  }
});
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
        size="3xl"
        weight="bold"
        color="primary"
        class="mb-4"
        :copy="props.heading || 'Featured Events'"
      />
      <BodyElement
        size="lg"
        color="secondary"
        class="max-w-2xl"
        :copy="props.description || ''"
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
      ></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error && props.showErrorState" class="text-center py-12">
      <Icon
        name="exclamation-triangle"
        size="2xl"
        class="mx-auto mb-4 text-amber-500"
      />
      <BodyElement
        size="lg"
        weight="medium"
        color="secondary"
        class="mb-4"
        copy="Unable to load featured events"
      />
      <BodyElement
        size="base"
        color="secondary"
        copy="Please try again later or contact support if the problem persists."
      />
    </div>

    <!-- No Events State -->
    <div v-else-if="featuredEvents.length === 0" class="text-center py-12">
      <Icon name="calendar" size="2xl" class="mx-auto mb-4 text-slate-400" />
      <BodyElement
        size="lg"
        weight="medium"
        color="secondary"
        class="mb-2"
        copy="No featured events at this time"
      />
      <BodyElement
        size="base"
        color="secondary"
        copy="Check back soon for upcoming community events and gatherings."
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
