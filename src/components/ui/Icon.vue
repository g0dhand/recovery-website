<template>
  <svg
    :class="classes"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="2"
  >
    <!-- Video Camera icon (online meetings) -->
    <path
      v-if="name === 'video'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
    />

    <!-- Users icon (in-person meetings) -->
    <path
      v-else-if="name === 'users'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
    />

    <!-- Smiley face icon (newcomer friendly) -->
    <circle
      v-else-if="name === 'heart'"
      cx="12"
      cy="12"
      r="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-if="name === 'heart'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M8 14s1.5 2 4 2 4-2 4-2"
    />
    <path
      v-if="name === 'heart'"
      d="M9 9h.01M15 9h.01"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- Accessibility icon (wheelchair accessible) -->
    <!-- Person's head -->
    <circle
      v-else-if="name === 'wheelchair'"
      cx="14"
      cy="6"
      r="2"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Person's body leaning forward -->
    <path
      v-if="name === 'wheelchair'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 8c-1 1-2 3-2 5"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Arms in motion -->
    <path
      v-if="name === 'wheelchair'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M16 10l2-1M14 11l-2-1"
      stroke="currentColor"
      stroke-width="2"
    />
    <!-- Large rear wheel -->
    <circle
      v-if="name === 'wheelchair'"
      cx="8"
      cy="16"
      r="4"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Small front wheel -->
    <circle
      v-if="name === 'wheelchair'"
      cx="15"
      cy="18"
      r="1.5"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Wheelchair frame connecting wheels -->
    <path
      v-if="name === 'wheelchair'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 16h3"
      stroke="currentColor"
      stroke-width="2"
    />

    <!-- Full baby figure icon (childcare) -->
    <!-- Head -->
    <circle
      v-else-if="name === 'gift'"
      cx="12"
      cy="8"
      r="4"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Eyes -->
    <circle
      v-if="name === 'gift'"
      cx="10.5"
      cy="7"
      r="0.5"
      fill="currentColor"
    />
    <circle
      v-if="name === 'gift'"
      cx="13.5"
      cy="7"
      r="0.5"
      fill="currentColor"
    />
    <!-- Smile -->
    <path
      v-if="name === 'gift'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M10.5 8.5c.5.5 1 .5 3 0"
      stroke="currentColor"
      stroke-width="1"
      fill="none"
    />
    <!-- Body -->
    <ellipse
      v-if="name === 'gift'"
      cx="12"
      cy="16"
      rx="3"
      ry="4"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Arms -->
    <path
      v-if="name === 'gift'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M9 14c-1 0-2 1-2 1M15 14c1 0 2 1 2 1"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <!-- Legs -->
    <path
      v-if="name === 'gift'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M10 19v2M14 19v2"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />

    <!-- Location/Map icon -->
    <path
      v-else-if="name === 'location'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      v-if="name === 'location'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
    />

    <!-- Shield check icon (safety/security) -->
    <path
      v-else-if="name === 'shield'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6C3.052 6.976 3 8.028 3 9c0 5.546 3.975 10.249 9 11.422A11.959 11.959 0 0021 9c0-.972-.052-2.024-.598-3A11.959 11.959 0 0112 2.804z"
    />

    <!-- Star icon (featured/special meetings) -->
    <path
      v-else-if="name === 'star'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.563.563 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
    />

    <!-- Phone icon -->
    <path
      v-else-if="name === 'phone'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
    />

    <!-- Book/Study icon -->
    <path
      v-else-if="name === 'book'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
    />

    <!-- Chat/Discussion icon -->
    <path
      v-else-if="name === 'chat'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
    />

    <!-- Clock/Time icon -->
    <path
      v-else-if="name === 'clock'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />

    <!-- Calendar icon -->
    <path
      v-else-if="name === 'calendar'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5"
    />

    <!-- Globe/International icon -->
    <path
      v-else-if="name === 'globe'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
    />

    <!-- Lightning bolt icon (energy/special) -->
    <path
      v-else-if="name === 'lightning'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
    />

    <!-- Academic cap icon (education/learning) -->
    <path
      v-else-if="name === 'academic'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
    />

    <!-- Map pin icon (location) -->
    <path
      v-else-if="name === 'map-pin'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      v-if="name === 'map-pin'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
    />

    <!-- Mail icon (contact/email) -->
    <path
      v-else-if="name === 'mail'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />

    <!-- Coffee cup icon (refreshments) -->
    <path
      v-else-if="name === 'coffee'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M6 20h12M8 4h8v11a3 3 0 01-3 3h-2a3 3 0 01-3-3V4z"
    />
    <path
      v-if="name === 'coffee'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M16 8h1a2 2 0 012 2v1a2 2 0 01-2 2h-1"
    />

    <!-- Cross/Plus icon (amenities/services) -->
    <path
      v-else-if="name === 'cross'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />

    <!-- External link icon -->
    <path
      v-else-if="name === 'external-link'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
    />

    <!-- X icon (not available/disabled) -->
    <path
      v-else-if="name === 'x'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />

    <!-- Download icon -->
    <path
      v-else-if="name === 'download'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
    />

    <!-- Share icon -->
    <path
      v-else-if="name === 'share'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
    />

    <!-- Eye icon -->
    <path
      v-else-if="name === 'eye'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
    />
    <path
      v-if="name === 'eye'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />

    <!-- Chevron Left icon -->
    <path
      v-else-if="name === 'chevron-left'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M15.75 19.5L8.25 12l7.5-7.5"
    />

    <!-- Chevron Right icon -->
    <path
      v-else-if="name === 'chevron-right'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M8.25 4.5l7.5 7.5-7.5 7.5"
    />

    <!-- Check mark icon -->
    <path
      v-else-if="name === 'check'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M5 13l4 4L19 7"
    />

    <!-- Arrow Left icon -->
    <path
      v-else-if="name === 'arrow-left'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
    />

    <!-- Currency Dollar icon -->
    <path
      v-else-if="name === 'currency-dollar'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />

    <!-- Check Circle icon -->
    <path
      v-else-if="name === 'check-circle'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />

    <!-- Search/Magnifying Glass icon -->
    <path
      v-else-if="name === 'magnifying-glass' || name === 'search'"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M21 21l-5.197-5.197M15.803 15.803A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';

// Props
interface Props {
  name: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  class: 'h-5 w-5',
});

// Computed
const classes = computed(() => props.class);
</script>
