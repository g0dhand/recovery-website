<template>
  <div
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6"
  >
    <div
      v-for="meeting in meetings"
      :key="meeting.id"
      class="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 hover:shadow-md transition-all duration-200 cursor-pointer hover:border-teal-200"
      @click="selectMeeting(meeting)"
    >
      <MeetingListItemResponsive :meeting="meeting" :is-grid-layout="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MeetingListItemResponsive from './MeetingListItemResponsive.vue';
import type { Meeting } from '../../types/meeting';

// Props
interface Props {
  meetings: Meeting[];
  loading?: boolean;
  userLocation?: { latitude: number; longitude: number } | null;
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
