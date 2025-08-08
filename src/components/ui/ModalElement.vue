<script setup lang="ts">
import type { ModalElementProps } from '../../types/ModalElementProps';

const _props = withDefaults(defineProps<ModalElementProps>(), {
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
</script>

<template>
  <Transition v-if="!disableTransition" name="modal">
    <div
      v-if="isVisible"
      :class="backdropClasses"
      v-bind="backdropAttributes"
      @click="onClose"
    >
      <!-- Modal Content -->
      <div :class="contentClasses" v-bind="contentAttributes" @click.stop>
        <!-- Close Button -->
        <button
          v-if="showCloseButton"
          :class="closeButtonClasses"
          v-bind="closeButtonAttributes"
          @click="onClose"
        >
          <svg
            class="w-6 h-6"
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
        <div :class="bodyClasses">
          <slot />
        </div>
      </div>
    </div>
  </Transition>

  <!-- No transition version -->
  <div
    v-else-if="isVisible"
    :class="backdropClasses"
    v-bind="backdropAttributes"
    @click="onClose"
  >
    <!-- Modal Content -->
    <div :class="contentClasses" v-bind="contentAttributes" @click.stop>
      <!-- Close Button -->
      <button
        v-if="showCloseButton"
        :class="closeButtonClasses"
        v-bind="closeButtonAttributes"
        @click="onClose"
      >
        <svg
          class="w-6 h-6"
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
      <div :class="bodyClasses">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Enhanced modal transition styles */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease-out;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.95) translateY(-20px);
  opacity: 0;
}

.modal-enter-to .relative,
.modal-leave-from .relative {
  transform: scale(1) translateY(0);
  opacity: 1;
}

/* Backdrop blur effect for modern browsers */
.modal-backdrop {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
</style>
