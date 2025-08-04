<script setup lang="ts">
import { computed } from 'vue';
import type { HeroImageProps } from '../types/HeroImageProps';

const props = defineProps<HeroImageProps>();

const imageClasses = computed(() => [
  'absolute inset-0 transition-all duration-1500 ease-out bg-cover bg-center bg-no-repeat',
  props.isVisible ? 'opacity-90 scale-100' : 'opacity-0 scale-105',
]);

const backgroundStyle = computed(() => ({
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3)), url(${props.src})`,
}));
</script>

<template>
  <div
    :class="imageClasses"
    :style="backgroundStyle"
    :aria-label="props.alt"
    role="img"
  />
</template>
