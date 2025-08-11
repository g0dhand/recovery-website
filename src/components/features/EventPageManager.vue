<template>
  <div>
    <!-- Featured Events Component -->
    <FeaturedEvents />

    <!-- Event Modal -->
    <EventModal
      v-if="selectedEvent && showModal"
      :event="selectedEvent"
      @close="closeModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import EventModal from './EventModal.vue';
import FeaturedEvents from './FeaturedEvents.vue';
import type { Event } from '../../types/Events';

// Reactive state
const selectedEvent = ref<Event | null>(null);
const showModal = ref(false);

// Event handlers
const openEventModal = (event: CustomEvent) => {
  const { event: eventData } = event.detail;
  selectedEvent.value = eventData;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedEvent.value = null;
};

// Event listeners
onMounted(() => {
  window.addEventListener('openEventModal', openEventModal as EventListener);
});

onUnmounted(() => {
  window.removeEventListener('openEventModal', openEventModal as EventListener);
});
</script>
