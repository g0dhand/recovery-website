<script setup lang="ts">
import Icon from '../ui/Icon.vue';
import ModalElement from '../ui/ModalElement.vue';
import type { Event } from '../../types/Events';

// Props and emits
interface Props {
  event: Event;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  close: [];
  export: [event: Event];
}>();

// Modal style classes - matching the meeting modal pattern
const modalBackdropClasses =
  'fixed inset-0 z-50 bg-gray-900/50 flex items-center justify-center p-4';
const modalContentClasses =
  'relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden';
const modalCloseButtonClasses =
  'absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full p-2';
const modalBodyClasses = 'overflow-y-auto max-h-[80vh]';

// Modal attributes - matching the meeting modal pattern
const modalBackdropAttributes = {};
const modalContentAttributes = {};
const modalCloseButtonAttributes = {};

// Methods
function formatEventDate(event: Event): string {
  const startDate = new Date(event.startDate);
  const endDate = event.endDate ? new Date(event.endDate) : null;

  const formatOptions: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  if (endDate && startDate.toDateString() !== endDate.toDateString()) {
    return `${startDate.toLocaleDateString('en-US', formatOptions)} - ${endDate.toLocaleDateString('en-US', formatOptions)}`;
  }

  return startDate.toLocaleDateString('en-US', formatOptions);
}

function formatEventTime(event: Event): string {
  if (event.allDay) return 'All Day';

  const startTime = new Date(event.startDate).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (event.endDate) {
    const endTime = new Date(event.endDate).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return `${startTime} - ${endTime}`;
  }

  return startTime;
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatAddress(location: any): string {
  const parts = [
    location.address,
    location.city,
    location.state,
    location.zipCode,
  ].filter(Boolean);

  return parts.join(', ');
}

function formatDescription(description: string): string {
  // Basic HTML formatting for line breaks
  return description.replace(/\n/g, '<br>');
}

function formatCategoryName(category: string): string {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function formatAudienceName(audience: string): string {
  return audience
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getLocationIcon(type: string): string {
  switch (type) {
    case 'online':
      return 'globe';
    case 'hybrid':
      return 'globe';
    default:
      return 'map-pin';
  }
}

function formatLocationType(type: string): string {
  switch (type) {
    case 'online':
      return 'Online Event';
    case 'hybrid':
      return 'Hybrid Event';
    case 'in-person':
      return 'In-Person Event';
    default:
      return 'Event';
  }
}

function getAttachmentIcon(type: string): string {
  switch (type.toLowerCase()) {
    case 'pdf':
      return 'document-text';
    case 'doc':
    case 'docx':
      return 'document';
    case 'xls':
    case 'xlsx':
      return 'table';
    case 'ppt':
    case 'pptx':
      return 'presentation-chart-bar';
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return 'photo';
    case 'mp3':
    case 'wav':
    case 'mp4':
    case 'avi':
      return 'play';
    case 'zip':
    case 'rar':
      return 'archive';
    default:
      return 'document';
  }
}

function isImageAttachment(type: string): boolean {
  const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'];
  return imageTypes.includes(type.toLowerCase());
}

function exportEvent() {
  emit('export', props.event);
}

function shareEvent() {
  if (navigator.share) {
    // Use native sharing if available
    navigator.share({
      title: props.event.title,
      text: props.event.description,
      url: props.event.url || window.location.href,
    });
  } else {
    // Fallback to copying URL
    const url = props.event.url || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      alert('Event URL copied to clipboard!');
    });
  }
}
</script>

<template>
  <ModalElement
    :is-visible="true"
    :on-close="() => $emit('close')"
    :backdrop-classes="modalBackdropClasses"
    :content-classes="modalContentClasses"
    :close-button-classes="modalCloseButtonClasses"
    :body-classes="modalBodyClasses"
    :backdrop-attributes="modalBackdropAttributes"
    :content-attributes="modalContentAttributes"
    :close-button-attributes="modalCloseButtonAttributes"
  >
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">
          {{ event.title }}
        </h2>

        <!-- Event Summary/Description -->
        <p v-if="event.summary" class="text-lg text-gray-600 mb-4">
          {{ event.summary }}
        </p>

        <!-- Event Category Badge -->
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
          >
            {{ formatCategoryName(event.category) }}
          </span>

          <!-- Featured Badge -->
          <span
            v-if="event.featured"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800"
          >
            <Icon name="star" class="w-4 h-4 mr-1" />
            Featured Event
          </span>
        </div>

        <!-- Event Tags -->
        <div
          v-if="event.tags && event.tags.length > 0"
          class="flex flex-wrap gap-2 mb-4"
        >
          <span
            v-for="tag in event.tags"
            :key="tag"
            class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Left Column -->
        <div class="space-y-6">
          <!-- Date & Time Information -->
          <div
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="calendar" class="w-5 h-5 mr-2" />
              Date & Time
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Date:</span>
                {{ formatEventDate(event) }}
              </p>
              <p v-if="!event.allDay" class="text-gray-700">
                <span class="font-medium">Time:</span>
                {{ formatEventTime(event) }}
              </p>
              <p v-if="event.timezone" class="text-gray-700">
                <span class="font-medium">Timezone:</span>
                {{ event.timezone }}
              </p>
              <p v-if="event.allDay" class="text-gray-700">
                <span class="font-medium">Duration:</span>
                All Day Event
              </p>
            </div>
          </div>

          <!-- Location Information -->
          <div
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon
                :name="getLocationIcon(event.location.type)"
                class="w-5 h-5 mr-2"
              />
              Location
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Venue:</span>
                {{ event.location.name }}
              </p>

              <p class="text-gray-700">
                <span class="font-medium">Type:</span>
                {{ formatLocationType(event.location.type) }}
              </p>

              <!-- In-Person Location -->
              <div
                v-if="
                  event.location.type === 'in-person' && event.location.address
                "
              >
                <p class="text-gray-700">
                  <span class="font-medium">Address:</span>
                  {{ formatAddress(event.location) }}
                </p>
              </div>

              <!-- Virtual/Online Location -->
              <div
                v-if="
                  event.location.type === 'online' ||
                  event.location.type === 'hybrid'
                "
                class="space-y-2"
              >
                <div class="flex items-center">
                  <Icon name="video" class="w-4 h-4 mr-2 text-green-500" />
                  <span class="text-gray-700">Virtual Meeting Available</span>
                </div>
                <div v-if="event.location.onlineDetails?.url" class="ml-6">
                  <a
                    :href="event.location.onlineDetails.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center text-blue-600 hover:text-blue-800"
                  >
                    Join Online Meeting
                    <Icon name="external-link" class="w-4 h-4 ml-1" />
                  </a>
                </div>
                <div
                  v-if="event.location.onlineDetails?.platform"
                  class="ml-6 text-sm text-gray-600"
                >
                  Platform: {{ event.location.onlineDetails.platform }}
                </div>
              </div>

              <!-- Hybrid Details -->
              <div v-if="event.location.type === 'hybrid'" class="mt-2">
                <p class="text-sm text-gray-600 bg-blue-50 p-2 rounded">
                  This is a hybrid event - join in person or online
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="space-y-6">
          <!-- Description -->
          <div
            v-if="event.description"
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="book" class="w-5 h-5 mr-2" />
              Description
            </h3>
            <div class="space-y-2">
              <div
                class="text-gray-700"
                v-html="formatDescription(event.description)"
              ></div>
            </div>
          </div>

          <!-- Category and Audience -->
          <div
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="star" class="w-5 h-5 mr-2" />
              Details
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Category:</span>
                <span
                  class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 ml-2"
                >
                  {{ formatCategoryName(event.category) }}
                </span>
              </p>
              <div v-if="event.targetAudience.length > 0" class="text-gray-700">
                <span class="font-medium">Target Audience:</span>
                <div class="flex flex-wrap gap-1 mt-1">
                  <span
                    v-for="audience in event.targetAudience"
                    :key="audience"
                    class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700"
                  >
                    {{ formatAudienceName(audience) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Registration -->
          <div
            v-if="event.registrationRequired || event.registrationUrl"
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="users" class="w-5 h-5 mr-2" />
              Registration
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Required:</span>
                {{ event.registrationRequired ? 'Yes' : 'Optional' }}
              </p>

              <p v-if="event.registrationDeadline" class="text-gray-700">
                <span class="font-medium">Deadline:</span>
                {{ formatDate(event.registrationDeadline) }}
              </p>

              <a
                v-if="event.registrationUrl"
                :href="event.registrationUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center text-blue-600 hover:text-blue-800 mt-2"
              >
                Register Now
                <Icon name="external-link" class="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          <!-- Contact Information -->
          <div
            v-if="event.organizer"
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="users" class="w-5 h-5 mr-2" />
              Organizer
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Name:</span>
                {{ event.organizer.name }}
              </p>
              <p v-if="event.organizer.organization" class="text-gray-700">
                <span class="font-medium">Organization:</span>
                {{ event.organizer.organization }}
              </p>
              <div
                v-if="event.organizer.email || event.organizer.phone"
                class="space-y-1"
              >
                <a
                  v-if="event.organizer.email"
                  :href="`mailto:${event.organizer.email}`"
                  class="inline-flex items-center text-blue-600 hover:text-blue-800"
                >
                  <Icon name="mail" class="w-4 h-4 mr-2" />
                  {{ event.organizer.email }}
                </a>
                <a
                  v-if="event.organizer.phone"
                  :href="`tel:${event.organizer.phone}`"
                  class="inline-flex items-center text-blue-600 hover:text-blue-800 ml-4"
                >
                  <Icon name="phone" class="w-4 h-4 mr-2" />
                  {{ event.organizer.phone }}
                </a>
              </div>
            </div>
          </div>

          <!-- Tags -->
          <div
            v-if="event.tags.length > 0"
            class="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="star" class="w-5 h-5 mr-2" />
              Tags
            </h3>
            <div class="space-y-2">
              <div class="flex flex-wrap gap-1">
                <span
                  v-for="tag in event.tags"
                  :key="tag"
                  class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Attachments Section -->
      <div
        v-if="event.attachments && event.attachments.length > 0"
        class="mt-8 bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200/50"
      >
        <h3 class="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <Icon name="document" class="w-5 h-5 mr-2" />
          Attachments & Downloads
        </h3>
        <div class="space-y-3">
          <div
            v-for="attachment in event.attachments"
            :key="attachment.name"
            class="bg-white rounded border border-gray-200 hover:border-gray-300 transition-colors overflow-hidden"
          >
            <!-- Image Preview -->
            <div v-if="isImageAttachment(attachment.type)" class="w-full">
              <img
                :src="attachment.url"
                :alt="attachment.name"
                class="w-full h-48 object-cover"
                loading="lazy"
              />
            </div>

            <!-- Attachment Info -->
            <div class="flex items-center justify-between p-3">
              <div class="flex items-center">
                <Icon
                  :name="getAttachmentIcon(attachment.type)"
                  class="w-5 h-5 mr-3 text-gray-500"
                />
                <div>
                  <p class="font-medium text-gray-900">{{ attachment.name }}</p>
                  <p class="text-sm text-gray-500 capitalize">
                    {{ attachment.type }} file
                  </p>
                </div>
              </div>
              <div class="flex gap-2">
                <!-- View/Open button for images -->
                <a
                  v-if="isImageAttachment(attachment.type)"
                  :href="attachment.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-3 py-1 text-sm font-medium text-green-600 hover:text-green-800 rounded border border-green-200 hover:border-green-300 transition-colors"
                >
                  <Icon name="eye" class="w-4 h-4 mr-1" />
                  View
                </a>
                <!-- Download button -->
                <a
                  :href="attachment.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 rounded border border-blue-200 hover:border-blue-300 transition-colors"
                >
                  <Icon name="download" class="w-4 h-4 mr-1" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-8 flex flex-wrap gap-3 justify-center">
        <button
          class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          @click="exportEvent"
        >
          <Icon name="download" class="w-4 h-4 mr-2" />
          Export to Calendar
        </button>

        <button
          class="inline-flex items-center px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          @click="shareEvent"
        >
          <Icon name="share" class="w-4 h-4 mr-2" />
          Share Event
        </button>

        <a
          v-if="event.slug"
          :href="`/events/${event.slug}`"
          class="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          <Icon name="eye" class="w-4 h-4 mr-2" />
          View Details
        </a>

        <a
          v-if="event.url"
          :href="event.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center px-4 py-2 bg-gray-500 text-white text-sm font-medium rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
        >
          <Icon name="external-link" class="w-4 h-4 mr-2" />
          External Link
        </a>
      </div>
    </div>
  </ModalElement>
</template>
