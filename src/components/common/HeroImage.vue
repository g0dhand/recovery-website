<script setup lang="ts">
import { computed } from 'vue';
import OptimizedImage from './OptimizedImage.vue';
import type { HeroImageProps } from '../../types/HeroImageProps';

const props = defineProps<HeroImageProps>();

const containerClasses = computed(() => [
  'absolute inset-0 transition-all duration-1500 ease-out overflow-hidden',
  props.isVisible ? 'opacity-90 scale-100' : 'opacity-0 scale-105',
]);

const imageClasses = computed(() => [
  'w-full h-full object-cover transition-transform duration-1500 ease-out',
]);

const overlayStyle = computed(() => ({
  background: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3))',
}));
</script>

<template>
  <div :class="containerClasses">
    <OptimizedImage
      :src="props.src"
      :alt="props.alt"
      :class="imageClasses.join(' ')"
      loading="eager"
      fetchpriority="high"
      decoding="async"
      sizes="100vw"
    />
    <div
      class="absolute inset-0 pointer-events-none"
      :style="overlayStyle"
      aria-hidden="true"
    />
  </div>
</template>
