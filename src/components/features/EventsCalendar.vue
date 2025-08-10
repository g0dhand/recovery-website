<template>
  <div class="w-full">
    <!-- Calendar Header -->
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-gray-200"
    >
      <div class="flex items-center gap-4">
        <div
          class="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-200 w-80"
        >
          <button
            class="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0"
            aria-label="Previous period"
            title="Previous month"
            @click="navigatePrevious"
          >
            <Icon name="chevron-left" class="w-5 h-5" />
          </button>
          <h3
            class="font-semibold text-gray-900 text-center px-2 whitespace-nowrap overflow-hidden flex-1 min-w-0"
            :style="{ fontSize: getTitleFontSize(currentTitle) }"
          >
            {{ currentTitle }}
          </h3>
          <button
            class="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0"
            aria-label="Next period"
            title="Next month"
            @click="navigateNext"
          >
            <Icon name="chevron-right" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div class="flex items-center gap-3 flex-wrap">
        <div
          class="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-200"
        >
          <button
            v-for="view in availableViews"
            :key="view.value"
            :class="[
              'px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              {
                'bg-white text-blue-600 shadow-sm border border-blue-200':
                  currentView === view.value,
                'text-gray-600 hover:text-gray-900 hover:bg-gray-100':
                  currentView !== view.value,
              },
            ]"
            @click="changeView(view.value)"
          >
            {{ view.label }}
          </button>
        </div>

        <button
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
          title="Export to Calendar"
          @click="downloadCalendar"
        >
          <Icon name="download" class="w-4 h-4" />
          Export
        </button>
      </div>
    </div>

    <!-- Filter Controls -->
    <div
      v-if="showFilters"
      class="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg"
    >
      <div class="flex flex-col gap-1">
        <label for="category-filter" class="text-sm font-medium text-gray-700"
          >Category:</label
        >
        <select
          id="category-filter"
          v-model="selectedCategory"
          class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          @change="applyFilters"
        >
          <option value="">All Categories</option>
          <option
            v-for="category in eventCategories"
            :key="category"
            :value="category"
          >
            {{ formatCategoryName(category) }}
          </option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label for="audience-filter" class="text-sm font-medium text-gray-700"
          >Audience:</label
        >
        <select
          id="audience-filter"
          v-model="selectedAudience"
          class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          @change="applyFilters"
        >
          <option value="">All Audiences</option>
          <option value="newcomers">Newcomers</option>
          <option value="general">General</option>
          <option value="young-people">Young People</option>
          <option value="sponsors">Sponsors</option>
        </select>
      </div>
    </div>

    <!-- FullCalendar Component -->
    <FullCalendar
      ref="fullCalendar"
      :options="calendarOptions"
      @date-select="handleDateSelect"
      @dates-set="handleDatesSet"
    />

    <!-- Event Details Modal -->
    <EventModal
      v-if="selectedEvent"
      :event="selectedEvent"
      @close="selectedEvent = null"
      @export="exportSingleEvent"
    />

    <!-- Loading State -->
    <div v-if="loading" class="calendar-loading">
      <div class="loading-spinner"></div>
      <p>Loading events...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import timeGridPlugin from '@fullcalendar/timegrid';
import FullCalendar from '@fullcalendar/vue3';
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue';
import { eventsService } from '../../services/HeadlessEventsService';
import {
  downloadEventsAsICS,
  downloadEventAsICS,
} from '../../utils/iCalendarExporter';
import Icon from '../ui/Icon.vue';
import EventModal from './EventModal.vue';
import type { Event, EventCategory } from '../../types/Events';
import type {
  CalendarOptions,
  DateSelectArg,
  EventClickArg,
} from '@fullcalendar/core';

// Props
interface Props {
  initialView?: string;
  height?: string | number;
  showFilters?: boolean;
  categoryFilter?: EventCategory;
  featuredOnly?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  initialView: 'listYear',
  height: 'auto',
  showFilters: true,
  featuredOnly: false,
});

// Reactive state
const loading = ref(true);
const events = ref<Event[]>([]);
const selectedEvent = ref<Event | null>(null);
const currentView = ref(props.initialView);
const currentTitle = ref('Loading Calendar...');
const selectedCategory = ref(props.categoryFilter || '');
const selectedAudience = ref('');
const searchQuery = ref('');
const activeFilter = ref('all');
const fullCalendar = ref(null); // Template ref for the calendar component

// Available views configuration
const availableViews = [
  { value: 'listYear', label: 'List' },
  { value: 'dayGridMonth', label: 'Month' },
  { value: 'timeGridWeek', label: 'Week' },
  { value: 'timeGridDay', label: 'Day' },
];

// Event categories for filtering
const eventCategories: EventCategory[] = [
  'area-11-meeting',
  'district-meeting',
  'workshop',
  'speaker-series',
  'fellowship-event',
  'service-event',
  'convention',
  'other',
];

// FullCalendar configuration
const calendarOptions = computed<CalendarOptions>(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
  initialView: currentView.value,
  height: props.height,
  events: filteredEvents.value.map(formatEventForCalendar),
  headerToolbar: false, // We're using custom header
  selectable: true,
  selectMirror: true,
  dayMaxEvents: true,
  weekends: true,
  eventDisplay: 'block',
  // View-specific options
  views: {
    listYear: {
      type: 'list',
      duration: { years: 1 }, // Show events for 1 year forward from start date
      buttonText: 'List All',
      listDayFormat: {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      },
      listDaySideFormat: false, // Hide the side date format for cleaner look
    },
  },
  eventClick: (clickInfo) => {
    console.log('Event clicked in view:', clickInfo.view.type);

    // Always prevent default navigation since we removed URLs
    clickInfo.jsEvent.preventDefault();
    clickInfo.jsEvent.stopPropagation();

    // Check if user is holding Ctrl/Cmd key for new tab navigation
    if (clickInfo.jsEvent.ctrlKey || clickInfo.jsEvent.metaKey) {
      // Open event page in new tab
      const slug = clickInfo.event.extendedProps.slug;
      if (slug) {
        window.open(`/events/${slug}`, '_blank');
      }
      return false;
    }

    // Otherwise, show modal
    handleEventClick(clickInfo);
    return false; // Prevent any default navigation
  },
  eventTimeFormat: {
    hour: 'numeric',
    minute: '2-digit',
    meridiem: 'short',
  },
  slotLabelFormat: {
    hour: 'numeric',
    minute: '2-digit',
    meridiem: 'short',
  },
  // Styling
  themeSystem: 'standard',
  eventClassNames: (info) => {
    const event = events.value.find((e) => e.uid === info.event.id);
    return [
      'fc-event-custom',
      `fc-event-${event?.category}`,
      event?.featured ? 'fc-event-featured' : '',
    ].filter(Boolean);
  },
  // Responsive behavior
  responsive: true,
  aspectRatio: 1.8,
  // Event rendering
  eventContent: (info) => {
    const event = events.value.find((e) => e.uid === info.event.id);
    return {
      html: `
        <div class="fc-event-content-custom">
          <div class="fc-event-time">${info.timeText}</div>
          <div class="fc-event-title">${info.event.title}</div>
          ${event?.featured ? '<div class="fc-event-badge">Featured</div>' : ''}
          ${event?.location.type === 'online' ? '<div class="fc-event-badge online">Online</div>' : ''}
        </div>
      `,
    };
  },
}));

// Computed properties
const filteredEvents = computed(() => {
  let filtered = [...events.value];

  if (props.featuredOnly) {
    filtered = filtered.filter((event) => event.featured);
  }

  if (selectedCategory.value) {
    filtered = filtered.filter(
      (event) => event.category === selectedCategory.value
    );
  }

  if (selectedAudience.value) {
    filtered = filtered.filter((event) =>
      event.targetAudience.includes(selectedAudience.value as any)
    );
  }

  // Apply search query filtering
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim();
    filtered = filtered.filter((event) => {
      return (
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.location.name.toLowerCase().includes(query) ||
        event.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }

  // Apply category filter from search page filter buttons
  if (activeFilter.value && activeFilter.value !== 'all') {
    const now = new Date();

    switch (activeFilter.value) {
      case 'upcoming':
        filtered = filtered.filter((event) => new Date(event.startDate) >= now);
        break;
      case 'workshop':
        filtered = filtered.filter((event) => event.category === 'workshop');
        break;
      case 'speaker-series':
        filtered = filtered.filter(
          (event) => event.category === 'speaker-series'
        );
        break;
      case 'convention':
        filtered = filtered.filter((event) => event.category === 'convention');
        break;
      case 'fellowship-event':
        filtered = filtered.filter(
          (event) => event.category === 'fellowship-event'
        );
        break;
    }
  }

  return filtered;
});

// Methods
function loadEvents() {
  try {
    loading.value = true;
    events.value = eventsService.getAllEvents();
    console.log('Events loaded:', events.value.length, 'events');
    console.log(
      'First few events:',
      events.value.slice(0, 3).map((e) => ({ uid: e.uid, title: e.title }))
    );
  } catch (error) {
    console.error('Failed to load events:', error);
  } finally {
    loading.value = false;
  }
}

function formatEventForCalendar(event: Event) {
  return {
    id: event.uid,
    title: event.title,
    start: event.startDate,
    end: event.endDate,
    allDay: event.allDay,
    // Remove URL to prevent FullCalendar from treating as links
    // url: `/events/${event.slug}`, // Link to individual event page
    backgroundColor: getCategoryColor(event.category),
    borderColor: getCategoryColor(event.category),
    textColor: '#ffffff',
    extendedProps: {
      description: event.description,
      location: event.location,
      category: event.category,
      featured: event.featured,
      slug: event.slug, // Store slug in extended props instead
    },
  };
}

function getCategoryColor(category: EventCategory): string {
  const colors: Record<EventCategory, string> = {
    'area-11-meeting': '#4f46e5', // indigo
    'district-meeting': '#6366f1', // indigo-500
    workshop: '#059669', // emerald
    'speaker-series': '#be123c', // rose
    'fellowship-event': '#0891b2', // cyan
    'service-event': '#d97706', // amber
    convention: '#dc2626', // red
    other: '#6b7280', // gray
  };
  return colors[category] || colors.other;
}

function formatCategoryName(category: string): string {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function changeView(viewName: string) {
  currentView.value = viewName;
  const calendarApi = (fullCalendar.value as any)?.getApi();
  if (calendarApi) {
    calendarApi.changeView(viewName);

    // For list view, always start from today to show next year's events
    if (viewName === 'listYear') {
      const today = new Date();
      calendarApi.gotoDate(today);
    }
  }
}

// Navigation methods
function navigatePrevious() {
  const calendarApi = (fullCalendar.value as any)?.getApi();
  if (calendarApi) {
    calendarApi.prev();
    // Update title immediately after navigation
    currentTitle.value = calendarApi.view.title;
  }
}

function navigateNext() {
  const calendarApi = (fullCalendar.value as any)?.getApi();
  if (calendarApi) {
    calendarApi.next();
    // Update title immediately after navigation
    currentTitle.value = calendarApi.view.title;
  }
}

// Function to calculate appropriate font size based on title length
function getTitleFontSize(title: string): string {
  if (!title) return '1.5rem'; // Default size

  const length = title.length;

  if (length <= 10) {
    return '1.5rem'; // 24px - for short titles like "June 2025"
  } else if (length <= 15) {
    return '1.25rem'; // 20px - for medium titles like "September 2025"
  } else if (length <= 20) {
    return '1.125rem'; // 18px - for longer titles
  } else {
    return '1rem'; // 16px - for very long titles
  }
}

function handleEventClick(clickInfo: EventClickArg) {
  console.log('Event clicked:', clickInfo.event.id, clickInfo.event.title);
  console.log('View type:', clickInfo.view.type);
  console.log('JS Event:', clickInfo.jsEvent);

  // Prevent any default navigation behavior
  clickInfo.jsEvent.preventDefault();
  clickInfo.jsEvent.stopPropagation();

  const eventId = clickInfo.event.id;
  console.log('Looking for event with ID:', eventId);
  console.log(
    'Available events:',
    events.value.map((e) => ({ uid: e.uid, title: e.title }))
  );
  selectedEvent.value =
    events.value.find((event) => event.uid === eventId) || null;
  console.log('Selected event:', selectedEvent.value);

  // Return false to prevent any further processing
  return false;
}

function handleDateSelect(selectInfo: DateSelectArg) {
  // Could be used for creating new events in the future
  console.log('Date selected:', selectInfo);
}

function handleDatesSet(dateInfo: any) {
  console.log('handleDatesSet called with:', dateInfo.view.title);
  currentTitle.value = dateInfo.view.title;
}

function applyFilters() {
  // Filters are reactive through computed property
  const calendarApi = (fullCalendar.value as any)?.getApi();
  if (calendarApi) {
    calendarApi.refetchEvents();
  }
}

async function downloadCalendar() {
  const eventsToExport = filteredEvents.value;
  if (eventsToExport.length === 0) {
    alert('No events to export');
    return;
  }

  const filename = selectedCategory.value
    ? `aa-area11-${selectedCategory.value}-events`
    : 'aa-area11-events';

  downloadEventsAsICS(eventsToExport, filename);
}

function exportSingleEvent(event: Event) {
  downloadEventAsICS(event);
}

// Lifecycle
onMounted(async () => {
  // Initialize title based on the initial view
  if (props.initialView === 'listYear') {
    currentTitle.value = 'Upcoming Events';
  } else {
    const now = new Date();
    const monthYear = now.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    currentTitle.value = monthYear;
  }

  await loadEvents();

  // Ensure the calendar starts with the correct view after loading
  if (props.initialView === 'listYear') {
    // Give the calendar a moment to initialize, then ensure it's in list view
    setTimeout(() => {
      const calendarApi = (fullCalendar.value as any)?.getApi();
      if (calendarApi) {
        calendarApi.changeView('listYear');
        calendarApi.gotoDate(new Date()); // Start from today for list view
      }
    }, 100);
  }

  // Add event listeners for search functionality
  const handleEventSearch = (event: CustomEvent) => {
    console.log('EventsCalendar received search event:', event.detail.query);
    searchQuery.value = event.detail.query || '';
    // Refresh calendar when search changes
    nextTick(() => {
      const calendarApi = (fullCalendar.value as any)?.getApi();
      if (calendarApi) {
        calendarApi.refetchEvents();
      }
    });
  };

  const handleEventFilter = (event: CustomEvent) => {
    console.log('EventsCalendar received filter event:', event.detail.filter);
    activeFilter.value = event.detail.filter || 'all';
    // Refresh calendar when filter changes
    nextTick(() => {
      const calendarApi = (fullCalendar.value as any)?.getApi();
      if (calendarApi) {
        calendarApi.refetchEvents();
      }
    });
  };

  // Listen for custom events from the search page
  window.addEventListener('eventSearch', handleEventSearch as EventListener);
  window.addEventListener('eventFilter', handleEventFilter as EventListener);

  // Cleanup listeners on unmount
  onUnmounted(() => {
    window.removeEventListener(
      'eventSearch',
      handleEventSearch as EventListener
    );
    window.removeEventListener(
      'eventFilter',
      handleEventFilter as EventListener
    );
  });
});

// Watch for prop changes
watch(
  () => props.categoryFilter,
  (newCategory) => {
    selectedCategory.value = newCategory || '';
  }
);

// Watch for view changes to update title appropriately
watch(currentView, (newView) => {
  if (newView === 'listYear') {
    currentTitle.value = 'Upcoming Events';
  }
});

// Expose methods for parent components
defineExpose({
  refresh: loadEvents,
  goToDate: (date: Date) => {
    const calendarApi = (fullCalendar.value as any)?.getApi();
    if (calendarApi) {
      calendarApi.gotoDate(date);
    }
  },
  changeView,
  getEvents: () => filteredEvents.value,
});
</script>

<style scoped>
/* Ensure all calendar events are clickable */
:deep(.fc-event) {
  cursor: pointer !important;
}

/* Specifically style list view events */
:deep(.fc-list-event) {
  cursor: pointer !important;
}

:deep(.fc-list-event:hover) {
  background-color: rgba(59, 130, 246, 0.1) !important;
}

/* Style list event titles */
:deep(.fc-list-event-title) {
  cursor: pointer !important;
}

/* Style list event time */
:deep(.fc-list-event-time) {
  cursor: pointer !important;
}

/* Ensure the entire list event row is clickable */
:deep(.fc-list-event td) {
  cursor: pointer !important;
}
</style>
