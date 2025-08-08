<template>
  <ul class="nav-menu" :class="{ active: isActive }" role="menubar">
    <li
      v-for="item in items"
      :key="item.href"
      class="nav-item"
      :class="{ 'has-submenu': item.submenu && item.submenu.length > 0 }"
      role="none"
      @mouseenter="handleMouseEnter(item)"
      @mouseleave="handleMouseLeave(item)"
    >
      <!-- Main navigation link -->
      <a
        :href="item.href"
        :class="getNavigationLinkClasses(item.isActive)"
        :title="item.title"
        role="menuitem"
        :aria-haspopup="
          item.submenu && item.submenu.length > 0 ? 'true' : undefined
        "
        :aria-expanded="
          item.submenu && item.submenu.length > 0
            ? isMobile
              ? clickedItem === item.href
                ? 'true'
                : 'false'
              : hoveredItem === item.href
                ? 'true'
                : 'false'
            : undefined
        "
        @click="handleLinkClick($event, item)"
      >
        <Icon v-if="item.icon" :name="item.icon" class="nav-icon" />
        {{ item.label }}
        <!-- Dropdown arrow for items with submenu -->
        <svg
          v-if="item.submenu && item.submenu.length > 0"
          class="dropdown-arrow"
          :class="{
            rotated: isMobile
              ? clickedItem === item.href
              : hoveredItem === item.href,
          }"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </a>

      <!-- Submenu dropdown -->
      <ul
        v-if="item.submenu && item.submenu.length > 0"
        class="submenu"
        :class="{
          'submenu-visible': isMobile
            ? clickedItem === item.href
            : hoveredItem === item.href,
        }"
        role="menu"
        :aria-label="`${item.label} submenu`"
      >
        <li
          v-for="subItem in item.submenu"
          :key="subItem.href"
          class="submenu-item"
          role="none"
        >
          <a
            :href="subItem.href"
            :class="
              getNavigationLinkClasses(
                subItem.isActive,
                'submenu-link',
                'submenu-link--active'
              )
            "
            :title="subItem.title"
            role="menuitem"
            :aria-current="getAriaCurrent(subItem.isActive)"
            @click="handleLinkClick"
          >
            <Icon
              v-if="subItem.icon"
              :name="subItem.icon"
              class="submenu-icon"
            />
            {{ subItem.label }}
          </a>
        </li>
      </ul>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import {
  getNavigationLinkClasses,
  getAriaCurrent,
} from '../../utils/navigationHelpers';
import Icon from '../ui/Icon.vue';
import type { NavigationItem } from '../../data/navigationData';

interface NavigationItemWithState extends NavigationItem {
  isActive: boolean;
  submenu?: Array<NavigationItem & { isActive: boolean }>;
}

interface Props {
  items: NavigationItemWithState[];
  isActive?: boolean;
}

interface Emits {
  linkClick: [];
}

defineProps<Props>();
const emit = defineEmits<Emits>();

// Reactive state for submenu visibility
const hoveredItem = ref<string | null>(null);
const clickedItem = ref<string | null>(null);
const isMobile = ref(false);

const handleLinkClick = (event?: Event, item?: NavigationItemWithState) => {
  // On mobile, if the item has a submenu and it's not currently expanded, prevent navigation and expand submenu
  if (isMobile.value && item?.submenu && item.submenu.length > 0) {
    if (clickedItem.value !== item.href) {
      event?.preventDefault();
      clickedItem.value = clickedItem.value === item.href ? null : item.href;
      return;
    }
  }

  emit('linkClick');
};

const handleMouseEnter = (item: NavigationItemWithState) => {
  if (!isMobile.value && item.submenu && item.submenu.length > 0) {
    hoveredItem.value = item.href;
  }
};

const handleMouseLeave = (item: NavigationItemWithState) => {
  if (!isMobile.value && item.submenu && item.submenu.length > 0) {
    hoveredItem.value = null;
  }
};

// Check if we're on mobile
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768;
};

onMounted(() => {
  checkMobile();
  window.addEventListener('resize', checkMobile);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
});
</script>

<style scoped>
.nav-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.75rem;
  margin-left: auto;
}

.nav-item {
  display: flex;
  position: relative;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text-secondary, #6b7280);
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  position: relative;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.nav-link:hover {
  color: var(--color-accent-primary, #3b82f6);
  background-color: var(--color-background-accent, #f3f4f6);
}

.nav-link:focus {
  outline: 2px solid var(--color-accent-primary, #3b82f6);
  outline-offset: 2px;
}

.nav-link--active {
  color: var(--color-accent-primary, #3b82f6);
  font-weight: 600;
}

.nav-link--active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 2px;
  background-color: var(--color-accent-primary, #3b82f6);
  border-radius: 1px;
}

/* Dropdown arrow */
.dropdown-arrow {
  transition: transform 0.2s ease;
  transform: rotate(0deg);
}

.dropdown-arrow.rotated {
  transform: rotate(180deg);
}

/* Submenu styles */
.submenu {
  position: absolute;
  top: 100%;
  left: 0;
  background: var(--color-background-primary, #ffffff);
  border: 1px solid var(--color-border-light, #e5e7eb);
  border-radius: 0.5rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  min-width: 200px;
  padding: 0.5rem 0;
  margin: 0;
  list-style: none;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.2s ease;
  z-index: 1000;
}

.submenu-visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.submenu-item {
  margin: 0;
}

.submenu-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  color: var(--color-text-secondary, #6b7280);
  text-decoration: none;
  font-weight: 400;
  transition: all 0.2s ease;
  border-radius: 0;
  white-space: nowrap;
}

.submenu-icon {
  width: 0.875rem;
  height: 0.875rem;
  flex-shrink: 0;
}

.submenu-link:hover {
  background-color: var(--color-background-accent, #f3f4f6);
  color: var(--color-accent-primary, #3b82f6);
}

.submenu-link--active {
  color: var(--color-accent-primary, #3b82f6);
  font-weight: 500;
  background-color: var(--color-background-accent, #f3f4f6);
}

/* Mobile styles */
@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    left: -100%;
    top: calc(
      var(--banner-height, 0px) + 4rem
    ); /* Below banner + navigation height */
    flex-direction: column;
    background-color: var(--color-background-primary, #ffffff);
    width: 100%;
    text-align: center;
    transition: 0.3s;
    box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
    border-top: 1px solid var(--color-border-light, #e5e7eb);
    padding: 1rem 0;
    gap: 0;
    z-index: 1002; /* Above navigation and banner */
  }

  .nav-menu.active {
    left: 0;
  }

  .nav-item {
    margin: 0;
    display: block;
    position: static;
  }

  .nav-link {
    padding: 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 1rem;
  }

  .nav-link--active::after {
    display: none;
  }

  /* Mobile submenu styles */
  .submenu {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    border: none;
    border-top: 1px solid var(--color-border-light, #e5e7eb);
    border-radius: 0;
    background: var(--color-background-secondary, #f9fafb);
    margin: 0;
    padding: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .submenu-visible {
    max-height: 500px; /* Adjust based on content */
  }

  .submenu-link {
    padding: 0.75rem 2rem;
    text-align: center;
    font-size: 0.9rem;
  }

  .dropdown-arrow {
    display: none; /* Hide arrow on mobile for cleaner look */
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .nav-link,
  .nav-menu,
  .submenu,
  .dropdown-arrow {
    transition: none;
  }
}
</style>
