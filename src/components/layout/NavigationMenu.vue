<template>
  <ul class="nav-menu" :class="{ active: isActive }" role="menubar">
    <li v-for="item in items" :key="item.href" class="nav-item" role="none">
      <a
        :href="item.href"
        :class="getNavigationLinkClasses(item.isActive)"
        :title="item.title"
        role="menuitem"
        :aria-current="getAriaCurrent(item.isActive)"
        @click="handleLinkClick"
      >
        {{ item.label }}
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import {
  getNavigationLinkClasses,
  getAriaCurrent,
} from '../../utils/navigationHelpers';
import type { NavigationItem } from '../../data/navigationData';

interface NavigationItemWithState extends NavigationItem {
  isActive: boolean;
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

const handleLinkClick = () => {
  emit('linkClick');
};
</script>

<style scoped>
.nav-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.nav-item {
  display: flex;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text-secondary, #6b7280);
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  position: relative;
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
  }

  .nav-link {
    padding: 1rem;
    display: block;
    margin: 0 1rem;
  }

  .nav-link--active::after {
    display: none;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .nav-link,
  .nav-menu {
    transition: none;
  }
}
</style>
