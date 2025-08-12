<script setup lang="ts">
import { useFeaturedEvents } from '../../composables/useFeaturedEvents';
import { useFeaturedEventsLayout } from '../../composables/useFeaturedEventsLayout';
import { FEATURED_EVENTS_CONTENT } from '../../constants/featuredEventsConstants';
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

// Layout management (Single Responsibility)
const { containerClasses, headerClasses, gridClasses } =
  useFeaturedEventsLayout();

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
        size="3xl"
        weight="bold"
        color="primary"
        class="mb-4"
        :copy="heading"
      />
      <BodyElement
        size="lg"
        color="secondary"
        class="max-w-2xl"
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
        size="lg"
        weight="medium"
        color="secondary"
        class="mb-4"
        :copy="FEATURED_EVENTS_CONTENT.states.error.heading"
      />
      <BodyElement
        size="base"
        color="secondary"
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
        size="lg"
        weight="medium"
        color="secondary"
        class="mb-2"
        :copy="FEATURED_EVENTS_CONTENT.states.empty.heading"
      />
      <BodyElement
        size="base"
        color="secondary"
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
