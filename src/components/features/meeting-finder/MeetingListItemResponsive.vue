<template>
  <div :class="containerClasses">
    <!-- Mobile/Tablet Layout (Stacked) -->
    <div :class="mobileLayoutClasses">
      <!-- Header Section -->
      <div :class="headerSectionClasses">
        <h3 :class="meetingNameClasses">
          {{ meeting.name }}
        </h3>
        <p :class="dayTimeClasses">
          {{ dayTimeText }}
        </p>
      </div>

      <!-- Format Badges Section -->
      <div :class="formatBadgesContainerClasses">
        <span v-if="meeting.formats.online" :class="onlineBadgeClasses">
          <Icon name="video" class="h-3 w-3 mr-1" />
          Online
        </span>
        <span v-if="meeting.formats.inPerson" :class="inPersonBadgeClasses">
          <Icon name="users" class="h-3 w-3 mr-1" />
          In Person
        </span>
        <span v-if="meeting.formats.hybrid" :class="hybridBadgeClasses">
          <Icon name="globe" class="h-3 w-3 mr-1" />
          Hybrid
        </span>
      </div>

      <!-- Description Section -->
      <div v-if="meeting.description" :class="descriptionSectionClasses">
        <p :class="descriptionClasses">
          {{ meeting.description }}
        </p>
      </div>

      <!-- Location Section -->
      <div v-if="meeting.locationInfo?.venue" :class="locationSectionClasses">
        <Icon name="map-pin" class="h-4 w-4 mr-2 flex-shrink-0 text-teal-500" />
        <span :class="locationTextClasses">
          {{ locationText }}
        </span>
      </div>

      <!-- Meeting Types Section -->
      <div :class="meetingTypesSectionClasses">
        <span
          v-for="type in displayMeetingTypes"
          :key="type"
          :class="meetingTypeClasses"
        >
          {{ type }}
        </span>
        <span
          v-if="meeting.meetingTypes.length > maxDisplayTypes"
          :class="moreBadgeClasses"
        >
          +{{ meeting.meetingTypes.length - maxDisplayTypes }} more
        </span>
      </div>

      <!-- Special Indicators Section -->
      <div v-if="hasSpecialIndicators" :class="specialIndicatorsSectionClasses">
        <span
          v-if="meeting.newcomerFriendly"
          class="inline-flex items-center text-sm font-medium text-teal-700 sm:text-base lg:text-xs"
        >
          <Icon name="heart" class="h-3 w-3 mr-1" />
          Newcomer Friendly
        </span>
        <span
          v-if="meeting.childcare"
          class="inline-flex items-center text-sm font-medium text-blue-700 sm:text-base lg:text-xs"
        >
          <Icon name="gift" class="h-3 w-3 mr-1" />
          Childcare Available
        </span>
        <span
          v-if="meeting.locationInfo?.venue?.accessibilityNotes"
          class="inline-flex items-center text-sm font-medium text-green-700 sm:text-base lg:text-xs"
        >
          <Icon name="wheelchair" class="h-3 w-3 mr-1" />
          Wheelchair Accessible
        </span>
        <span
          v-if="meeting.refreshments"
          class="inline-flex items-center text-sm font-medium text-orange-700 sm:text-base lg:text-xs"
        >
          <Icon name="coffee" class="h-3 w-3 mr-1" />
          Refreshments
        </span>
      </div>
    </div>

    <!-- Desktop Layout (Efficient Horizontal) -->
    <div :class="desktopLayoutClasses">
      <div class="flex-1 min-w-0">
        <!-- Meeting Name and Day/Time + Format Badges Row -->
        <div :class="nameAndBadgesRowClasses">
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-semibold text-teal-800 truncate">
              {{ meeting.name }}
            </h3>
            <p class="text-sm text-teal-600 mt-1">
              {{ dayTimeText }}
            </p>
          </div>

          <!-- Meeting Format Badges (Desktop Only) -->
          <div :class="badgeContainerClasses">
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
            v-if="meeting.meetingTypes.length > maxDisplayTypes"
            class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200"
          >
            +{{ meeting.meetingTypes.length - maxDisplayTypes }} more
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
import { useResponsiveDesign } from '../../../composables/useResponsiveDesign';
import { formatMeetingTime } from '../../../utils/meeting-utils';
import Icon from '../../ui/Icon.vue';
import type { Meeting } from '../../../types/meeting';

// Props
interface Props {
  meeting: Meeting;
  isGridLayout?: boolean;
}

const props = defineProps<Props>();

// Responsive design composable
const { getResponsiveClasses, getResponsiveValue } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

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

const maxDisplayTypes = computed(() =>
  getResponsiveValue({
    mobile: 2,
    tablet: 3,
    desktop: 4,
  })
);

const displayMeetingTypes = computed(() => {
  return props.meeting.meetingTypes.slice(0, maxDisplayTypes.value);
});

const hasSpecialIndicators = computed(() => {
  return (
    props.meeting.newcomerFriendly ||
    props.meeting.childcare ||
    props.meeting.locationInfo?.venue?.accessibilityNotes ||
    props.meeting.refreshments
  );
});

// Responsive classes
const containerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['meeting-list-item', 'w-full'],
    tablet: ['meeting-list-item', 'w-full'],
    desktop: ['meeting-list-item', 'w-full'],
  })
);

const mobileLayoutClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'space-y-3'],
    tablet: ['flex', 'flex-col', 'space-y-4'],
    desktop: ['hidden'], // Hide mobile layout on desktop
  })
);

const desktopLayoutClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['hidden'], // Hide desktop layout on mobile
    tablet: ['hidden'], // Hide desktop layout on tablet
    desktop: ['block'], // Show desktop layout only on desktop
  })
);

const headerSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-col', 'space-y-1'],
    tablet: ['flex', 'flex-col', 'space-y-2'],
    desktop: ['flex-1', 'min-w-0'],
  })
);

const meetingNameClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'text-lg',
      'font-semibold',
      'text-teal-800',
      'leading-tight',
      'break-words',
    ],
    tablet: [
      'text-xl',
      'font-semibold',
      'text-teal-800',
      'leading-tight',
      'break-words',
    ],
    desktop: ['text-lg', 'font-semibold', 'text-teal-800', 'truncate'],
  })
);

const dayTimeClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-sm', 'text-teal-600', 'font-medium'],
    tablet: ['text-base', 'text-teal-600', 'font-medium'],
    desktop: ['text-sm', 'text-teal-600', 'font-medium'],
  })
);

const formatBadgesContainerClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-wrap', 'gap-2'],
    tablet: ['flex', 'flex-wrap', 'gap-2'],
    desktop: ['flex', 'flex-wrap', 'gap-2', 'justify-end'],
  })
);

const nameAndBadgesRowClasses = computed(() => {
  // In grid layout, always stack vertically to prevent badge interference
  if (props.isGridLayout) {
    return 'flex flex-col gap-2';
  }
  // In list layout, use responsive horizontal layout for larger screens
  return 'flex flex-col xl:flex-row xl:items-start xl:justify-between gap-2 xl:gap-0';
});

const badgeContainerClasses = computed(() => {
  // In grid layout, align badges left with content
  if (props.isGridLayout) {
    return 'flex flex-wrap gap-1';
  }
  // In list layout, push badges to right for desktop
  return 'flex flex-wrap gap-1 xl:ml-4';
});

const onlineBadgeClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-teal-100',
      'text-teal-800',
    ],
    tablet: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-sm',
      'font-medium',
      'bg-teal-100',
      'text-teal-800',
    ],
    desktop: [
      'inline-flex',
      'items-center',
      'px-2',
      'py-1',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-teal-100',
      'text-teal-800',
    ],
  })
);

const inPersonBadgeClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-blue-100',
      'text-blue-800',
    ],
    tablet: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-sm',
      'font-medium',
      'bg-blue-100',
      'text-blue-800',
    ],
    desktop: [
      'inline-flex',
      'items-center',
      'px-2',
      'py-1',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-blue-100',
      'text-blue-800',
    ],
  })
);

const hybridBadgeClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-purple-100',
      'text-purple-800',
    ],
    tablet: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded-full',
      'text-sm',
      'font-medium',
      'bg-purple-100',
      'text-purple-800',
    ],
    desktop: [
      'inline-flex',
      'items-center',
      'px-2',
      'py-1',
      'rounded-full',
      'text-xs',
      'font-medium',
      'bg-purple-100',
      'text-purple-800',
    ],
  })
);

const descriptionSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['w-full'],
    tablet: ['w-full'],
    desktop: ['flex-1'],
  })
);

const descriptionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['text-sm', 'text-gray-700', 'leading-relaxed', 'break-words'],
    tablet: ['text-base', 'text-gray-700', 'leading-relaxed', 'break-words'],
    desktop: ['text-sm', 'text-gray-700', 'line-clamp-2'],
  })
);

const locationSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'items-start', 'text-sm', 'text-teal-600'],
    tablet: ['flex', 'items-center', 'text-base', 'text-teal-600'],
    desktop: ['flex', 'items-center', 'text-sm', 'text-teal-600'],
  })
);

const locationTextClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['break-words', 'leading-relaxed'],
    tablet: ['break-words'],
    desktop: ['truncate'],
  })
);

const meetingTypesSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-wrap', 'gap-2'],
    tablet: ['flex', 'flex-wrap', 'gap-2'],
    desktop: ['flex', 'flex-wrap', 'gap-1'],
  })
);

const meetingTypeClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded',
      'text-xs',
      'font-medium',
      'bg-teal-50',
      'text-teal-700',
      'border',
      'border-teal-200',
    ],
    tablet: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded',
      'text-sm',
      'font-medium',
      'bg-teal-50',
      'text-teal-700',
      'border',
      'border-teal-200',
    ],
    desktop: [
      'inline-flex',
      'items-center',
      'px-2',
      'py-1',
      'rounded',
      'text-xs',
      'font-medium',
      'bg-teal-50',
      'text-teal-700',
      'border',
      'border-teal-200',
    ],
  })
);

const moreBadgeClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded',
      'text-xs',
      'font-medium',
      'bg-gray-100',
      'text-gray-600',
      'border',
      'border-gray-200',
    ],
    tablet: [
      'inline-flex',
      'items-center',
      'px-3',
      'py-1.5',
      'rounded',
      'text-sm',
      'font-medium',
      'bg-gray-100',
      'text-gray-600',
      'border',
      'border-gray-200',
    ],
    desktop: [
      'inline-flex',
      'items-center',
      'px-2',
      'py-1',
      'rounded',
      'text-xs',
      'font-medium',
      'bg-gray-100',
      'text-gray-600',
      'border',
      'border-gray-200',
    ],
  })
);

const specialIndicatorsSectionClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['flex', 'flex-wrap', 'gap-3'],
    tablet: ['flex', 'flex-wrap', 'gap-3'],
    desktop: ['flex', 'flex-wrap', 'gap-2'],
  })
);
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
