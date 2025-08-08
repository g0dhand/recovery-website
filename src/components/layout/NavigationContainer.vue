<template>
  <nav class="main-navigation" role="navigation" :aria-label="config.ariaLabel">
    <div class="nav-container">
      <!-- Brand Component -->
      <NavigationBrand :config="brandConfig" />

      <!-- Mobile Menu Toggle -->
      <MobileMenuToggle
        :is-active="isMobileMenuActive"
        @toggle="toggleMobileMenu"
      />

      <!-- Navigation Menu -->
      <NavigationMenu
        :items="navItemsWithState"
        :is-active="isMobileMenuActive"
        @link-click="closeMobileMenu"
      />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import '../../styles/navigationGlobal.css';
import { getNavigationItemsWithActiveState } from '../../utils/navigationHelpers';
import MobileMenuToggle from './MobileMenuToggle.vue';
import NavigationBrand from './NavigationBrand.vue';
import NavigationMenu from './NavigationMenu.vue';
import type { NavigationItem, BrandConfig } from '../../data/navigationData';

interface NavigationItemWithState extends NavigationItem {
  isActive: boolean;
}

interface Props {
  items: NavigationItem[];
  brandConfig: BrandConfig;
  currentPath: string;
  config: {
    ariaLabel: string;
    mobileBreakpoint: number;
  };
}

const props = defineProps<Props>();

// Reactive state
const isMobileMenuActive = ref(false);

// Computed navigation items with active state
const navItemsWithState = getNavigationItemsWithActiveState(
  props.items,
  props.currentPath
) as NavigationItemWithState[];

// Mobile menu functions
const toggleMobileMenu = () => {
  isMobileMenuActive.value = !isMobileMenuActive.value;
};

const closeMobileMenu = () => {
  isMobileMenuActive.value = false;
};

// Close mobile menu when clicking outside
const handleClickOutside = (event: Event) => {
  const target = event.target as Element;
  const nav = document.querySelector('.main-navigation');

  if (nav && !nav.contains(target) && isMobileMenuActive.value) {
    closeMobileMenu();
  }
};

// Calculate and set banner height for navigation positioning
const setBannerHeight = () => {
  const banner = document.querySelector('.banner-section');
  if (banner) {
    // Use getBoundingClientRect for accurate height
    const bannerHeight = banner.getBoundingClientRect().height;
    document.documentElement.style.setProperty(
      '--banner-height',
      `${bannerHeight}px`
    );
  }
};

// Lifecycle hooks
onMounted(() => {
  document.addEventListener('click', handleClickOutside);

  // Set initial banner height
  setBannerHeight();

  // Watch for banner size changes using ResizeObserver
  const banner = document.querySelector('.banner-section');
  if (banner && 'ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(() => {
      setBannerHeight();
    });
    resizeObserver.observe(banner);

    // Clean up observer
    onUnmounted(() => {
      resizeObserver.disconnect();
    });
  } else {
    // Fallback: Update banner height on resize
    const handleResize = () => setBannerHeight();
    window.addEventListener('resize', handleResize);

    onUnmounted(() => {
      window.removeEventListener('resize', handleResize);
    });
  }
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.main-navigation {
  background: var(--color-background-primary, #ffffff);
  border-bottom: 1px solid var(--color-border-light, #e5e7eb);
  position: relative; /* Not sticky anymore, parent container handles that */
  z-index: 1; /* Lower z-index since parent container is sticky */
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
  margin: 0; /* Remove all margins */
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
}
</style>
