<template>
  <button
    class="mobile-menu-toggle"
    :class="{ active: isActive }"
    :aria-label="ariaLabel"
    :aria-expanded="isActive"
    type="button"
    @click="handleToggle"
  >
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  isActive?: boolean;
  ariaLabel?: string;
}

interface Emits {
  toggle: [];
}

withDefaults(defineProps<Props>(), {
  isActive: false,
  ariaLabel: 'Toggle navigation menu',
});

const emit = defineEmits<Emits>();

const handleToggle = () => {
  emit('toggle');
};
</script>

<style scoped>
.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 2rem;
  height: 2rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 10;
}

.hamburger-line {
  width: 2rem;
  height: 0.125rem;
  background: var(--color-text-primary, #1f2937);
  border-radius: 10px;
  transition: all 0.3s linear;
  position: relative;
  transform-origin: 1px;
}

/* Mobile styles */
@media (max-width: 768px) {
  .mobile-menu-toggle {
    display: flex;
  }

  .mobile-menu-toggle.active .hamburger-line:nth-child(1) {
    transform: rotate(45deg);
  }

  .mobile-menu-toggle.active .hamburger-line:nth-child(2) {
    opacity: 0;
  }

  .mobile-menu-toggle.active .hamburger-line:nth-child(3) {
    transform: rotate(-45deg);
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .hamburger-line {
    transition: none;
  }
}
</style>
