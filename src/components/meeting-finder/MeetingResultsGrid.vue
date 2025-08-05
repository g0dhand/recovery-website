<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    <div
      v-for="meeting in meetings"
      :key="meeting.id"
      class="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
      @click="selectMeeting(meeting)"
    >
      <h3 class="font-semibold text-gray-900 truncate">{{ meeting.name }}</h3>
      <p class="text-sm text-gray-600 mt-1">{{ meeting.dayOfWeek }}</p>
      <p class="text-sm text-gray-500 mt-2 line-clamp-2">
        {{ meeting.description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Meeting } from '../../types/meeting';

// Props
interface Props {
  meetings: Meeting[];
  loading?: boolean;
}

defineProps<Props>();

// Emits
const emit = defineEmits<{
  'meeting-select': [meeting: Meeting];
}>();

// Methods
const selectMeeting = (meeting: Meeting) => {
  emit('meeting-select', meeting);
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
