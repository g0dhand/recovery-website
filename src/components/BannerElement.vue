<script setup lang="ts">
import { computed } from 'vue';
import type { BannerElementProps } from '../types/BannerElementProps';

const props = withDefaults(defineProps<BannerElementProps>(), {
  isActive: false,
  backgroundColor: 'amber',
  textColor: 'white',
  priority: 'medium',
});

const backgroundColorClasses = {
  amber: 'bg-amber-600',
  red: 'bg-red-600',
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  gray: 'bg-gray-600',
};

const textColorClasses = {
  white: 'text-white',
  black: 'text-black',
  gray: 'text-gray-800',
};

const priorityClasses = {
  high: 'border-l-4 border-red-500',
  medium: 'border-l-4 border-yellow-500',
  low: 'border-l-4 border-blue-500',
};

const bannerClasses = computed(() =>
  [
    'z-50 px-4 py-3 text-sm font-medium text-center shimmer-banner',
    backgroundColorClasses[props.backgroundColor],
    textColorClasses[props.textColor],
    priorityClasses[props.priority],
  ].join(' ')
);
</script>

<template>
  <div v-if="isActive && text" :class="bannerClasses">
    <div
      class="mx-auto max-w-7xl flex items-center justify-center gap-2 flex-wrap"
    >
      <span>{{ text }}</span>
      <a
        v-if="link"
        :href="link.href"
        class="underline hover:no-underline font-semibold"
      >
        {{ link.text }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.shimmer-banner {
  position: relative;
  overflow: hidden;
}

.shimmer-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}
</style>
