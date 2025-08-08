<script setup lang="ts">
import { computed } from 'vue';
import { useResponsiveDesign } from '../../composables/useResponsiveDesign';
import type { ModalElementProps } from '../../types/ModalElementProps';

const props = withDefaults(defineProps<ModalElementProps>(), {
  backdropClasses: '',
  contentClasses: '',
  closeButtonClasses: '',
  bodyClasses: '',
  backdropAttributes: () => ({}),
  contentAttributes: () => ({}),
  closeButtonAttributes: () => ({}),
  showCloseButton: true,
  disableTransition: false,
});

// Modern responsive design approach
const { getResponsiveClasses } = useResponsiveDesign({
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
});

// Default responsive backdrop classes
const defaultBackdropClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'fixed',
      'inset-0',
      'bg-black',
      'bg-opacity-50',
      'flex',
      'items-center',
      'justify-center',
      'p-4',
      'z-50',
      'overflow-y-auto',
    ],
    tablet: [
      'fixed',
      'inset-0',
      'bg-black',
      'bg-opacity-50',
      'flex',
      'items-center',
      'justify-center',
      'p-6',
      'z-50',
      'overflow-y-auto',
    ],
    desktop: [
      'fixed',
      'inset-0',
      'bg-black',
      'bg-opacity-50',
      'flex',
      'items-center',
      'justify-center',
      'p-8',
      'z-50',
      'overflow-y-auto',
    ],
  })
);

// Default responsive content classes
const defaultContentClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'bg-white',
      'rounded-lg',
      'shadow-xl',
      'w-full',
      'max-w-sm',
      'max-h-[90vh]',
      'overflow-y-auto',
      'relative',
      'my-auto',
    ],
    tablet: [
      'bg-white',
      'rounded-lg',
      'shadow-xl',
      'w-full',
      'max-w-md',
      'max-h-[85vh]',
      'overflow-y-auto',
      'relative',
      'my-auto',
    ],
    desktop: [
      'bg-white',
      'rounded-lg',
      'shadow-xl',
      'w-full',
      'max-w-lg',
      'max-h-[80vh]',
      'overflow-y-auto',
      'relative',
      'my-auto',
    ],
  })
);

// Default responsive close button classes
const defaultCloseButtonClasses = computed(() =>
  getResponsiveClasses({
    mobile: [
      'absolute',
      'top-3',
      'right-3',
      'text-gray-400',
      'hover:text-gray-600',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-blue-500',
      'rounded-full',
      'p-1',
      'transition-colors',
      'z-10',
    ],
    tablet: [
      'absolute',
      'top-4',
      'right-4',
      'text-gray-400',
      'hover:text-gray-600',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-blue-500',
      'rounded-full',
      'p-1',
      'transition-colors',
      'z-10',
    ],
    desktop: [
      'absolute',
      'top-4',
      'right-4',
      'text-gray-400',
      'hover:text-gray-600',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-blue-500',
      'rounded-full',
      'p-1',
      'transition-colors',
      'z-10',
    ],
  })
);

// Default responsive body classes
const defaultBodyClasses = computed(() =>
  getResponsiveClasses({
    mobile: ['p-4', 'pt-8'],
    tablet: ['p-5', 'pt-10'],
    desktop: ['p-6', 'pt-12'],
  })
);

// Merge custom classes with defaults
const finalBackdropClasses = computed(() => {
  const custom = props.backdropClasses.trim();
  return custom || defaultBackdropClasses.value.join(' ');
});

const finalContentClasses = computed(() => {
  const custom = props.contentClasses.trim();
  return custom || defaultContentClasses.value.join(' ');
});

const finalCloseButtonClasses = computed(() => {
  const custom = props.closeButtonClasses.trim();
  return custom || defaultCloseButtonClasses.value.join(' ');
});

const finalBodyClasses = computed(() => {
  const custom = props.bodyClasses.trim();
  return custom || defaultBodyClasses.value.join(' ');
});
</script>

<template>
  <Transition v-if="!disableTransition" name="modal">
    <div
      v-if="isVisible"
      :class="finalBackdropClasses"
      v-bind="backdropAttributes"
      @click="onClose"
    >
      <!-- Modal Content -->
      <div :class="finalContentClasses" v-bind="contentAttributes" @click.stop>
        <!-- Close Button -->
        <button
          v-if="showCloseButton"
          :class="finalCloseButtonClasses"
          v-bind="closeButtonAttributes"
          @click="onClose"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        <!-- Modal Body -->
        <div :class="finalBodyClasses">
          <slot />
        </div>
      </div>
    </div>
  </Transition>

  <!-- No Transition Version -->
  <div
    v-else-if="isVisible"
    :class="finalBackdropClasses"
    v-bind="backdropAttributes"
    @click="onClose"
  >
    <!-- Modal Content -->
    <div :class="finalContentClasses" v-bind="contentAttributes" @click.stop>
      <!-- Close Button -->
      <button
        v-if="showCloseButton"
        :class="finalCloseButtonClasses"
        v-bind="closeButtonAttributes"
        @click="onClose"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          ></path>
        </svg>
      </button>

      <!-- Modal Body -->
      <div :class="finalBodyClasses">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .bg-white,
.modal-leave-to .bg-white {
  transform: scale(0.9) translateY(-50px);
}
</style>
