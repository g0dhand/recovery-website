<template>
  <div class="meeting-results-list">
    <div v-if="loading" class="space-y-4 p-6">
      <!-- Loading skeleton -->
      <div
        v-for="i in 6"
        :key="i"
        class="animate-pulse border-b border-teal-100 pb-4"
      >
        <div class="flex space-x-4">
          <div class="flex-1 space-y-2">
            <div
              class="h-4 bg-gradient-to-r from-teal-200 to-blue-200 rounded w-3/4"
            ></div>
            <div
              class="h-3 bg-gradient-to-r from-teal-200 to-blue-200 rounded w-1/2"
            ></div>
            <div
              class="h-3 bg-gradient-to-r from-teal-200 to-blue-200 rounded w-2/3"
            ></div>
          </div>
          <div
            class="h-20 w-20 bg-gradient-to-br from-teal-200 to-blue-200 rounded"
          ></div>
        </div>
      </div>
    </div>

    <div v-else class="divide-y divide-teal-100">
      <div
        v-for="meeting in meetings"
        :key="meeting.id"
        class="p-4 sm:p-6 hover:bg-gradient-to-r hover:from-teal-50/50 hover:to-blue-50/50 cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-md rounded-lg mx-2 mb-2"
        @click="selectMeeting(meeting)"
      >
        <MeetingListItemResponsive :meeting="meeting" />
      </div>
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
