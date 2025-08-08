<template>
  <ModalElement
    :is-visible="isVisible"
    :on-close="onClose"
    :backdrop-classes="modalBackdropClasses"
    :content-classes="modalContentClasses"
    :close-button-classes="modalCloseButtonClasses"
    :body-classes="modalBodyClasses"
    :backdrop-attributes="modalBackdropAttributes"
    :content-attributes="modalContentAttributes"
    :close-button-attributes="modalCloseButtonAttributes"
  >
    <div v-if="meeting" class="p-6">
      <!-- Header -->
      <div class="mb-6">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">
          {{ meeting.name }}
        </h2>
        <p class="text-lg text-gray-600 mb-4">{{ meeting.description }}</p>

        <!-- Meeting Types Badges -->
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="type in meeting.meetingTypes"
            :key="type"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
          >
            {{ type }}
          </span>
        </div>

        <!-- Newcomer Friendly Badge -->
        <div v-if="meeting.newcomerFriendly" class="mb-4">
          <span
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
          >
            <Icon name="heart" class="w-4 h-4 mr-1" />
            Newcomer Friendly
          </span>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Left Column -->
        <div class="space-y-6">
          <!-- Schedule Information -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="calendar" class="w-5 h-5 mr-2" />
              Schedule
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Day:</span>
                {{ meeting.dayOfWeek }}
              </p>
              <p class="text-gray-700">
                <span class="font-medium">Time:</span>
                {{ formatTime(meeting.time.startTime) }} -
                {{ formatTime(meeting.time.endTime) }}
              </p>
              <p class="text-gray-700">
                <span class="font-medium">Duration:</span>
                {{ meeting.time.duration }} minutes
              </p>
              <p v-if="meeting.frequency" class="text-gray-700">
                <span class="font-medium">Frequency:</span>
                {{ meeting.frequency }}
              </p>
            </div>
          </div>

          <!-- Format Information -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="users" class="w-5 h-5 mr-2" />
              Meeting Formats
            </h3>
            <div class="space-y-2">
              <div class="flex items-center">
                <Icon
                  :name="meeting.formats.inPerson ? 'users' : 'x'"
                  :class="
                    meeting.formats.inPerson
                      ? 'text-green-500'
                      : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="
                    meeting.formats.inPerson ? 'text-gray-900' : 'text-gray-400'
                  "
                >
                  In-Person
                </span>
              </div>
              <div class="flex items-center">
                <Icon
                  :name="meeting.formats.online ? 'video' : 'x'"
                  :class="
                    meeting.formats.online ? 'text-green-500' : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="
                    meeting.formats.online ? 'text-gray-900' : 'text-gray-400'
                  "
                >
                  Online
                </span>
              </div>
              <div class="flex items-center">
                <Icon
                  :name="meeting.formats.phone ? 'phone' : 'x'"
                  :class="
                    meeting.formats.phone ? 'text-green-500' : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="
                    meeting.formats.phone ? 'text-gray-900' : 'text-gray-400'
                  "
                >
                  Phone
                </span>
              </div>
              <div class="flex items-center">
                <Icon
                  :name="meeting.formats.hybrid ? 'globe' : 'x'"
                  :class="
                    meeting.formats.hybrid ? 'text-green-500' : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="
                    meeting.formats.hybrid ? 'text-gray-900' : 'text-gray-400'
                  "
                >
                  Hybrid
                </span>
              </div>
            </div>
          </div>

          <!-- Amenities -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="cross" class="w-5 h-5 mr-2" />
              Amenities
            </h3>
            <div class="space-y-2">
              <div class="flex items-center">
                <Icon
                  :name="meeting.childcare ? 'gift' : 'x'"
                  :class="
                    meeting.childcare ? 'text-green-500' : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="meeting.childcare ? 'text-gray-900' : 'text-gray-400'"
                >
                  Childcare Available
                </span>
              </div>
              <div class="flex items-center">
                <Icon
                  :name="meeting.refreshments ? 'coffee' : 'x'"
                  :class="
                    meeting.refreshments ? 'text-green-500' : 'text-gray-400'
                  "
                  class="w-4 h-4 mr-2"
                />
                <span
                  :class="
                    meeting.refreshments ? 'text-gray-900' : 'text-gray-400'
                  "
                >
                  Refreshments
                </span>
              </div>
              <div
                v-if="meeting.locationInfo?.venue?.accessibilityNotes"
                class="flex items-center"
              >
                <Icon name="wheelchair" class="w-4 h-4 mr-2 text-green-500" />
                <span class="text-gray-900">Wheelchair Accessible</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="space-y-6">
          <!-- Location Information -->
          <div
            v-if="meeting.locationInfo?.venue"
            class="bg-gray-50 rounded-lg p-4"
          >
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="map-pin" class="w-5 h-5 mr-2" />
              Location
            </h3>
            <div class="space-y-2">
              <p class="font-medium text-gray-900">
                {{ meeting.locationInfo.venue.name }}
              </p>
              <div class="text-gray-700">
                <p>{{ meeting.locationInfo.venue.address.street }}</p>
                <p>
                  {{ meeting.locationInfo.venue.address.city }},
                  {{ meeting.locationInfo.venue.address.state }}
                  {{ meeting.locationInfo.venue.address.zipCode }}
                </p>
              </div>
              <div
                v-if="meeting.locationInfo.locationNotes"
                class="text-sm text-gray-600 mt-2"
              >
                <p>
                  <span class="font-medium">Notes:</span>
                  {{ meeting.locationInfo.locationNotes }}
                </p>
              </div>
              <div
                v-if="meeting.locationInfo.venue.parkingNotes"
                class="text-sm text-gray-600"
              >
                <p>
                  <span class="font-medium">Parking:</span>
                  {{ meeting.locationInfo.venue.parkingNotes }}
                </p>
              </div>
              <div
                v-if="meeting.locationInfo.venue.accessibilityNotes"
                class="text-sm text-gray-600"
              >
                <p>
                  <span class="font-medium">Accessibility:</span>
                  {{ meeting.locationInfo.venue.accessibilityNotes }}
                </p>
              </div>
              <div v-if="meeting.locationInfo.venue.googleMapsUrl" class="mt-3">
                <a
                  :href="meeting.locationInfo.venue.googleMapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Icon name="external-link" class="w-4 h-4 mr-2" />
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          <!-- Online Details -->
          <div v-if="meeting.onlineDetails" class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="video" class="w-5 h-5 mr-2" />
              Online Meeting Details
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Platform:</span>
                {{ meeting.onlineDetails.platform }}
              </p>
              <div v-if="meeting.onlineDetails.meetingId" class="text-gray-700">
                <span class="font-medium">Meeting ID:</span>
                <code class="ml-2 px-2 py-1 bg-gray-200 rounded text-sm">{{
                  meeting.onlineDetails.meetingId
                }}</code>
              </div>
              <div v-if="meeting.onlineDetails.password" class="text-gray-700">
                <span class="font-medium">Password:</span>
                <code class="ml-2 px-2 py-1 bg-gray-200 rounded text-sm">{{
                  meeting.onlineDetails.password
                }}</code>
              </div>
              <div
                v-if="meeting.onlineDetails.accessNotes"
                class="text-sm text-gray-600 mt-2"
              >
                <p>
                  <span class="font-medium">Notes:</span>
                  {{ meeting.onlineDetails.accessNotes }}
                </p>
              </div>
              <div v-if="meeting.onlineDetails.url" class="mt-3">
                <a
                  :href="meeting.onlineDetails.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Icon name="external-link" class="w-4 h-4 mr-2" />
                  Join Online Meeting
                </a>
              </div>
            </div>
          </div>

          <!-- Phone Details -->
          <div v-if="meeting.phoneDetails" class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="phone" class="w-5 h-5 mr-2" />
              Phone Details
            </h3>
            <div class="space-y-2">
              <p class="text-gray-700">
                <span class="font-medium">Phone:</span>
                <a
                  :href="`tel:${meeting.phoneDetails.phoneNumber}`"
                  class="text-blue-600 hover:text-blue-800"
                >
                  {{ meeting.phoneDetails.phoneNumber }}
                </a>
              </p>
              <div v-if="meeting.phoneDetails.accessCode" class="text-gray-700">
                <span class="font-medium">Access Code:</span>
                <code class="ml-2 px-2 py-1 bg-gray-200 rounded text-sm">{{
                  meeting.phoneDetails.accessCode
                }}</code>
              </div>
              <div
                v-if="meeting.phoneDetails.phoneNotes"
                class="text-sm text-gray-600 mt-2"
              >
                <p>
                  <span class="font-medium">Notes:</span>
                  {{ meeting.phoneDetails.phoneNotes }}
                </p>
              </div>
            </div>
          </div>

          <!-- Contact Information -->
          <div v-if="meeting.contactInfo" class="bg-gray-50 rounded-lg p-4">
            <h3
              class="text-lg font-semibold text-gray-900 mb-3 flex items-center"
            >
              <Icon name="mail" class="w-5 h-5 mr-2" />
              Contact Information
            </h3>
            <div class="space-y-3">
              <div
                v-if="
                  meeting.contactInfo.type === 'group' &&
                  meeting.contactInfo.groupName
                "
              >
                <p class="font-medium text-gray-900">
                  {{ meeting.contactInfo.groupName }}
                </p>
                <div
                  v-if="
                    meeting.contactInfo.district || meeting.contactInfo.area
                  "
                  class="text-sm text-gray-600"
                >
                  <span v-if="meeting.contactInfo.district">{{
                    meeting.contactInfo.district
                  }}</span>
                  <span
                    v-if="
                      meeting.contactInfo.district && meeting.contactInfo.area
                    "
                  >
                    •
                  </span>
                  <span v-if="meeting.contactInfo.area">{{
                    meeting.contactInfo.area
                  }}</span>
                </div>
              </div>

              <div
                v-if="meeting.contactInfo.email || meeting.contactInfo.phone"
                class="space-y-1"
              >
                <p v-if="meeting.contactInfo.email" class="text-gray-700">
                  <span class="font-medium">Email:</span>
                  <a
                    :href="`mailto:${meeting.contactInfo.email}`"
                    class="text-blue-600 hover:text-blue-800"
                  >
                    {{ meeting.contactInfo.email }}
                  </a>
                </p>
                <p v-if="meeting.contactInfo.phone" class="text-gray-700">
                  <span class="font-medium">Phone:</span>
                  <a
                    :href="`tel:${meeting.contactInfo.phone}`"
                    class="text-blue-600 hover:text-blue-800"
                  >
                    {{ meeting.contactInfo.phone }}
                  </a>
                </p>
              </div>

              <div v-if="meeting.contactInfo.primaryWebsite" class="mt-3">
                <a
                  :href="meeting.contactInfo.primaryWebsite"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Icon name="external-link" class="w-4 h-4 mr-2" />
                  Visit Website
                </a>
              </div>

              <div
                v-if="
                  meeting.contactInfo.contacts &&
                  meeting.contactInfo.contacts.length
                "
                class="mt-4"
              >
                <h4 class="font-medium text-gray-900 mb-2">Contacts</h4>
                <div class="space-y-2">
                  <div
                    v-for="contact in meeting.contactInfo.contacts"
                    :key="contact.name"
                    class="text-sm"
                  >
                    <div class="flex items-center justify-between">
                      <span class="font-medium text-gray-900">{{
                        contact.name
                      }}</span>
                      <span v-if="contact.role" class="text-gray-500">{{
                        contact.role
                      }}</span>
                    </div>
                    <div class="text-gray-600">
                      <span v-if="contact.email">
                        <a
                          :href="`mailto:${contact.email}`"
                          class="text-blue-600 hover:text-blue-800"
                        >
                          {{ contact.email }}
                        </a>
                      </span>
                      <span v-if="contact.email && contact.phone"> • </span>
                      <span v-if="contact.phone">
                        <a
                          :href="`tel:${contact.phone}`"
                          class="text-blue-600 hover:text-blue-800"
                        >
                          {{ contact.phone }}
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Notes -->
      <div
        v-if="meeting.notes || meeting.specialInstructions"
        class="mt-8 space-y-4"
      >
        <div v-if="meeting.notes" class="bg-blue-50 rounded-lg p-4">
          <h3 class="text-lg font-semibold text-blue-900 mb-2">Notes</h3>
          <p class="text-blue-800">{{ meeting.notes }}</p>
        </div>

        <div
          v-if="meeting.specialInstructions"
          class="bg-yellow-50 rounded-lg p-4"
        >
          <h3 class="text-lg font-semibold text-yellow-900 mb-2">
            Special Instructions
          </h3>
          <p class="text-yellow-800">{{ meeting.specialInstructions }}</p>
        </div>
      </div>

      <!-- Language Information -->
      <div
        v-if="meeting.primaryLanguage || meeting.additionalLanguages?.length"
        class="mt-6 bg-gray-50 rounded-lg p-4"
      >
        <h3 class="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <Icon name="globe" class="w-5 h-5 mr-2" />
          Languages
        </h3>
        <div class="space-y-1">
          <p class="text-gray-700">
            <span class="font-medium">Primary:</span>
            {{ meeting.primaryLanguage }}
          </p>
          <div v-if="meeting.additionalLanguages?.length" class="text-gray-700">
            <span class="font-medium">Additional:</span>
            {{ meeting.additionalLanguages.join(', ') }}
          </div>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
        <div class="flex flex-col sm:flex-row sm:justify-between">
          <div>
            <p v-if="meeting.lastVerified">
              Last verified: {{ formatDate(meeting.lastVerified) }}
              <span v-if="meeting.verifiedBy">
                by {{ meeting.verifiedBy }}</span
              >
            </p>
          </div>
          <div>
            <p v-if="meeting.updatedAt">
              Updated: {{ formatDate(meeting.updatedAt) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </ModalElement>
</template>

<script setup lang="ts">
import Icon from '../../ui/Icon.vue';
import ModalElement from '../../ui/ModalElement.vue';
import type { Meeting } from '../../../types/meeting';

interface Props {
  isVisible: boolean;
  meeting: Meeting | null;
}

defineProps<Props>();

const emit = defineEmits<{
  close: [];
}>();

const onClose = () => {
  emit('close');
};

// Modal style classes - matching the self-assessment pattern
const modalBackdropClasses =
  'fixed inset-0 z-50 bg-gray-900/50 flex items-center justify-center p-4';
const modalContentClasses =
  'relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden';
const modalCloseButtonClasses =
  'absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full p-2';
const modalBodyClasses = 'overflow-y-auto max-h-[80vh]';

// Modal attributes - matching the self-assessment pattern
const modalBackdropAttributes = {};
const modalContentAttributes = {};
const modalCloseButtonAttributes = {};

// Helper functions for formatting
const formatTime = (time: string): string => {
  // Convert 24-hour format to 12-hour format
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minutes} ${period}`;
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
</script>

<style scoped>
/* Additional custom styles for enhanced modal experience */
code {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
}

/* Smooth transitions for interactive elements */
button:hover,
a:hover {
  transform: translateY(-1px);
  transition: all 0.2s ease-in-out;
}

/* Badge animations */
.inline-flex:hover {
  transform: scale(1.05);
  transition: transform 0.2s ease-in-out;
}

/* Focus states for accessibility */
a:focus,
button:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
  border-radius: 4px;
}
</style>
