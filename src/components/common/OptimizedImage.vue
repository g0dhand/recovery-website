<script setup lang="ts">
import { computed } from 'vue';

export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchpriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  srcset?: string;
  class?: string;
  style?: string | Record<string, string>;
  draggable?: boolean;
}

const props = withDefaults(defineProps<OptimizedImageProps>(), {
  width: undefined,
  height: undefined,
  loading: 'lazy',
  decoding: 'async',
  fetchpriority: 'auto',
  sizes: undefined,
  srcset: undefined,
  class: undefined,
  style: undefined,
  draggable: false,
});

// Compute responsive sizes if not provided
const computedSizes = computed(() => {
  if (props.sizes) return props.sizes;

  // Default responsive sizes for modern web
  return '(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw';
});

// Generate srcset if not provided (basic responsive approach)
const computedSrcset = computed(() => {
  if (props.srcset) return props.srcset;

  // For now, just use the original src
  // In a real app, you'd generate multiple sizes
  return undefined;
});

// Compute style object or string
const computedStyle = computed(() => {
  if (typeof props.style === 'string') return props.style;
  if (typeof props.style === 'object') {
    return Object.entries(props.style)
      .map(([key, value]) => `${key}: ${value}`)
      .join('; ');
  }
  return undefined;
});

// Determine loading priority based on props
const shouldEagerLoad = computed(() => {
  return props.loading === 'eager' || props.fetchpriority === 'high';
});
</script>

<template>
  <img
    :src="props.src"
    :alt="props.alt"
    :width="props.width"
    :height="props.height"
    :loading="shouldEagerLoad ? 'eager' : 'lazy'"
    :decoding="props.decoding"
    :fetchpriority="props.fetchpriority"
    :sizes="computedSizes"
    :srcset="computedSrcset"
    :class="props.class"
    :style="computedStyle"
    :draggable="props.draggable"
  />
</template>
