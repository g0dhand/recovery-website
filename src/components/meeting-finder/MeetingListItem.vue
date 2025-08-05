<template>
  <div class="meeting-list-item">
    <div class="flex justify-between">
      <div class="flex-1 min-w-0">
        <!-- Meeting Name and Day/Time -->
        <div class="flex items-start justify-between">
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-semibold text-teal-800 truncate">
              {{ meeting.name }}
            </h3>
            <p class="text-sm text-teal-600 mt-1">
              {{ dayTimeText }}
            </p>
          </div>

          <!-- Meeting Format Badges -->
          <div class="flex flex-wrap gap-1 ml-4">
            <span
              v-if="meeting.formats.online"
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800"
            >
              <Icon name="video" class="h-3 w-3 mr-1" />
              Online
            </span>
            <span
              v-if="meeting.formats.inPerson"
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              <Icon name="users" class="h-3 w-3 mr-1" />
              In Person
            </span>
            <span
              v-if="meeting.formats.hybrid"
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
            >
              <Icon name="globe" class="h-3 w-3 mr-1" />
              Hybrid
            </span>
          </div>
        </div>

        <!-- Description -->
        <p
          v-if="meeting.description"
          class="text-sm text-gray-700 mt-2 line-clamp-2"
        >
          {{ meeting.description }}
        </p>

        <!-- Location -->
        <div
          v-if="meeting.locationInfo?.venue"
          class="flex items-center text-sm text-teal-600 mt-2"
        >
          <Icon name="map-pin" class="h-4 w-4 mr-1 flex-shrink-0" />
          <span class="truncate">
            {{ locationText }}
          </span>
        </div>

        <!-- Meeting Types -->
        <div class="flex flex-wrap gap-1 mt-3">
          <span
            v-for="type in displayMeetingTypes"
            :key="type"
            class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200"
          >
            {{ type }}
          </span>
          <span
            v-if="meeting.meetingTypes.length > 3"
            class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200"
          >
            +{{ meeting.meetingTypes.length - 3 }} more
          </span>
        </div>

        <!-- Special Indicators -->
        <div class="flex flex-wrap gap-2 mt-3">
          <span
            v-if="meeting.newcomerFriendly"
            class="inline-flex items-center text-xs text-teal-700 font-medium"
          >
            <Icon name="heart" class="h-3 w-3 mr-1" />
            Newcomer Friendly
          </span>
          <span
            v-if="meeting.childcare"
            class="inline-flex items-center text-xs text-blue-700 font-medium"
          >
            <Icon name="gift" class="h-3 w-3 mr-1" />
            Childcare Available
          </span>
          <span
            v-if="meeting.locationInfo?.venue?.accessibilityNotes"
            class="inline-flex items-center text-xs text-green-700 font-medium"
          >
            <Icon name="wheelchair" class="h-3 w-3 mr-1" />
            Wheelchair Accessible
          </span>
          <span
            v-if="meeting.refreshments"
            class="inline-flex items-center text-xs text-orange-700 font-medium"
          >
            <Icon name="coffee" class="h-3 w-3 mr-1" />
            Refreshments
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatMeetingTime } from '../../utils/meeting-utils';
import Icon from '../Icon.vue';
import type { Meeting } from '../../types/meeting';

// Props
interface Props {
  meeting: Meeting;
}

const props = defineProps<Props>();

// Computed properties
const dayTimeText = computed(() => {
  const dayName = props.meeting.dayOfWeek;
  const timeFormatted = formatMeetingTime(props.meeting);
  return `${dayName} • ${timeFormatted}`;
});

const locationText = computed(() => {
  const venue = props.meeting.locationInfo?.venue;
  if (!venue) return '';

  const parts = [venue.name];
  if (venue.address?.city) {
    parts.push(venue.address.city);
  }
  return parts.join(', ');
});

const displayMeetingTypes = computed(() => {
  return props.meeting.meetingTypes.slice(0, 3);
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
