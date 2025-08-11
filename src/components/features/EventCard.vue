<template>
  <div
    class="group relative bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden hover:shadow-xl hover:border-gray-300/60 transition-all duration-500 cursor-pointer"
    @click="handleCardClick"
  >
    <!-- Event Image -->
    <div class="h-52 relative overflow-hidden rounded-t-2xl">
      <!-- Use OptimizedImage if event has featuredImage -->
      <OptimizedImage
        v-if="event.featuredImage"
        :src="event.featuredImage.src"
        :alt="event.featuredImage.alt || event.title"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <OptimizedImage
        v-else-if="getFirstImageAttachment(event.attachments)"
        :src="getFirstImageAttachment(event.attachments).url"
        :alt="getFirstImageAttachment(event.attachments).name || event.title"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <!-- Gradient fallback if no image -->
      <div
        v-else
        class="w-full h-full bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 relative"
      >
        <!-- Subtle pattern overlay -->
        <div
          class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px]"
        ></div>
      </div>

      <!-- Content overlay -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
      ></div>

      <!-- Top badges -->
      <div
        class="absolute top-4 left-4 right-4 flex items-start justify-between"
      >
        <span
          class="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white/95 text-blue-700 shadow-lg backdrop-blur-sm"
        >
          {{ getCategoryDisplayName(event.category) }}
        </span>
        <div
          v-if="event.featured"
          class="flex items-center gap-1 px-2 py-1 bg-amber-400/90 rounded-full shadow-lg backdrop-blur-sm"
        >
          <Icon name="star" class="w-3.5 h-3.5 text-amber-800" />
          <span class="text-xs font-bold text-amber-800">Featured</span>
        </div>
      </div>

      <!-- Date badge at bottom -->
      <div class="absolute bottom-4 left-4">
        <div
          class="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg"
        >
          <div class="text-xs font-medium text-gray-600">
            {{ getDateLabel(event.startDate) }}
          </div>
          <div class="text-sm font-bold text-gray-900">
            {{ getTimeLabel(event.startDate) }}
          </div>
        </div>
      </div>
    </div>

    <!-- Enhanced content area -->
    <div class="p-6 space-y-5">
      <!-- Title and description - Always visible -->
      <div class="space-y-3">
        <HeadlineElement
          :copy="event.title"
          size="xl"
          weight="bold"
          color="gray-900"
          as="h3"
          class="line-clamp-2 group-hover:text-blue-600 transition-colors duration-300"
        />
        <BodyElement
          :copy="event.summary || event.description"
          size="sm"
          color="gray-600"
          as="p"
          class="line-clamp-3 leading-relaxed"
        />
      </div>

      <!-- Expandable metadata section - Natural expansion -->
      <div class="expandable-content overflow-hidden">
        <!-- Enhanced metadata -->
        <div class="space-y-3 pt-3 border-t border-gray-100">
          <!-- Location -->
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors"
            >
              <Icon name="map-pin" class="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <BodyElement
                :copy="event.location.name"
                size="sm"
                weight="medium"
                color="gray-900"
                as="div"
              />
              <BodyElement
                :copy="getLocationDetails(event.location)"
                size="sm"
                color="gray-500"
                as="div"
              />
            </div>
          </div>

          <!-- Cost -->
          <div class="flex items-center gap-3">
            <div
              :class="[
                'w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
                event.cost.amount > 0
                  ? 'bg-blue-50 group-hover:bg-blue-100'
                  : 'bg-emerald-50 group-hover:bg-emerald-100',
              ]"
            >
              <Icon
                :name="
                  event.cost.amount > 0 ? 'currency-dollar' : 'check-circle'
                "
                class="w-4 h-4 text-blue-600"
              />
            </div>
            <div>
              <BodyElement
                :copy="getCostLabel(event.cost)"
                size="sm"
                weight="medium"
                :color="event.cost.amount > 0 ? 'gray-900' : 'emerald-700'"
                as="div"
              />
              <BodyElement
                :copy="getCostDescription(event.cost)"
                size="sm"
                :color="event.cost.amount > 0 ? 'gray-500' : 'gray-500'"
                as="div"
              />
            </div>
          </div>

          <!-- Registration Status -->
          <div
            v-if="event.registrationRequired || event.registrationUrl"
            class="flex items-center gap-3"
          >
            <div
              class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors"
            >
              <Icon name="users" class="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <BodyElement
                copy="Registration Required"
                size="sm"
                weight="medium"
                color="gray-900"
                as="div"
              />
              <BodyElement
                copy="Click to register"
                size="sm"
                color="blue-600"
                as="div"
              />
            </div>
          </div>
        </div>

        <!-- Premium action button -->
        <div class="pt-4 pb-2 flex justify-start">
          <CallToActionElement
            copy="View Details"
            variant="primary"
            size="small"
            :on-click="() => handleButtonClick()"
          />
        </div>
      </div>
    </div>

    <!-- Subtle hover ring -->
    <div
      class="absolute inset-0 rounded-2xl ring-1 ring-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
    ></div>
  </div>
</template>

<script setup lang="ts">
import OptimizedImage from '../common/OptimizedImage.vue';
import BodyElement from '../ui/BodyElement.vue';
import CallToActionElement from '../ui/CallToActionElement.vue';
import HeadlineElement from '../ui/HeadlineElement.vue';
import Icon from '../ui/Icon.vue';
import type { Event, EventCategory, EventLocation } from '../../types/Events';

interface Props {
  event: Event;
}

const props = defineProps<Props>();

// Emits
const emit = defineEmits<{
  click: [event: Event];
  'button-click': [event: Event];
}>();

// Event handlers
const handleCardClick = () => {
  emit('click', props.event);
};

const handleButtonClick = (e?: MouseEvent) => {
  e?.stopPropagation?.();
  emit('button-click', props.event);
};

// Utility functions
const getCategoryDisplayName = (category: EventCategory): string => {
  const categoryMap: Record<EventCategory, string> = {
    'area-11-meeting': 'Area 11',
    'district-meeting': 'District',
    workshop: 'Workshop',
    'speaker-series': 'Speaker',
    convention: 'Convention',
    'fellowship-event': 'Fellowship',
    'service-event': 'Service',
    other: 'Event',
  };
  return categoryMap[category] || category;
};

const getDateLabel = (date: Date): string => {
  const eventDate = new Date(date);
  const now = new Date();
  const diffTime = eventDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays > 1 && diffDays <= 7) {
    return `In ${diffDays} days`;
  } else {
    return eventDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }
};

const getTimeLabel = (date: Date): string => {
  const eventDate = new Date(date);
  return eventDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

const getLocationDetails = (location: EventLocation): string => {
  if (location.type === 'online') {
    return 'Online Event';
  } else if (location.type === 'hybrid') {
    return `${location.city}, ${location.state} • Hybrid Event`;
  } else {
    return `${location.city}, ${location.state}`;
  }
};

const getCostLabel = (cost: { amount: number; currency: string }): string => {
  if (cost.amount === 0) {
    return 'Free Event';
  }
  return `$${cost.amount}`;
};

const getCostDescription = (cost: {
  amount: number;
  description?: string;
}): string => {
  if (cost.amount === 0) {
    return 'No registration required';
  }
  return cost.description || 'Registration fee';
};

const getFirstImageAttachment = (attachments?: any[]) => {
  return attachments?.find(
    (attachment) =>
      attachment.type === 'image' ||
      attachment.url?.match(/\.(jpg|jpeg|png|gif|webp)$/i)
  );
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

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Natural expandable content with staggered animation */
.expandable-content {
  max-height: 0;
  opacity: 0;
  transform: translateY(-8px);
  transition:
    max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.1s,
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.1s;
}

.group:hover .expandable-content {
  max-height: 320px;
  opacity: 1;
  transform: translateY(0);
}

/* Enhanced card hover effects */
.group {
  transition: all 0.3s ease-out;
}

.group:hover {
  transform: translateY(-2px);
}
</style>
