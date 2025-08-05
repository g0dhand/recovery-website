<template>
  <div class="meeting-map h-96 bg-gray-100 flex items-center justify-center">
    <p class="text-gray-600">Map view coming soon...</p>
  </div>
</template>

<script setup lang="ts">
import type { Meeting } from '../../types/meeting';

// Props
interface Props {
  meetings: Meeting[];
  center?: { lat: number; lng: number };
}

defineProps<Props>();

// Emits
const _emit = defineEmits<{
  'meeting-select': [meeting: Meeting];
}>();
</script>
