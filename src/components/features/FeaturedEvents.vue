<template>
  <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
    <!-- Loading State -->
    <div
      v-if="loading"
      class="col-span-full flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12"
    >
      <div class="max-w-sm text-center">
        <Icon
          name="clock"
          class="w-12 h-12 text-gray-400 mx-auto mb-4 animate-spin"
        />
        <HeadlineElement
          copy="Loading Featured Events..."
          size="lg"
          weight="semibold"
          color="gray-900"
          as="h3"
        />
        <BodyElement
          copy="Please wait while we fetch the latest events."
          color="gray-600"
          as="p"
        />
      </div>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="col-span-full flex items-center justify-center bg-red-50 border-2 border-dashed border-red-300 rounded-lg p-12"
    >
      <div class="max-w-sm text-center">
        <Icon
          name="exclamation-triangle"
          class="w-12 h-12 text-red-400 mx-auto mb-4"
        />
        <HeadlineElement
          copy="Unable to Load Events"
          size="lg"
          weight="semibold"
          color="red-900"
          as="h3"
        />
        <BodyElement
          copy="There was an error loading featured events. Please try again later."
          color="red-600"
          as="p"
        />
      </div>
    </div>

    <!-- Featured Events -->
    <EventCard
      v-for="event in featuredEvents"
      v-else-if="featuredEvents.length > 0"
      :key="event.uid"
      :event="event"
      @click="handleEventClick"
      @button-click="handleEventClick"
    />

    <!-- Empty State -->
    <div
      v-else
      class="col-span-full flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12"
    >
      <div class="max-w-sm text-center">
        <Icon name="star" class="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <HeadlineElement
          copy="No Featured Events"
          size="lg"
          weight="semibold"
          color="gray-900"
          as="h3"
        />
        <BodyElement
          copy="There are currently no featured events to display. Check back soon for exciting upcoming events!"
          color="gray-600"
          as="p"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFeaturedEvents } from '../../services/ClientEventService';
import BodyElement from '../ui/BodyElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import Icon from '../ui/Icon.vue';
import EventCard from './EventCard.vue';
import type { Event } from '../../types/Events';

// Reactive state
const featuredEvents = ref<Event[]>([]);
const loading = ref(true);
const error = ref(false);

// Event handlers
const handleEventClick = (event: Event) => {
  // Dispatch custom event for parent components to handle
  window.dispatchEvent(
    new CustomEvent('openEventModal', {
      detail: { event },
    })
  );
};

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
