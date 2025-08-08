<script setup lang="ts">
interface ShimmerContainerProps {
  class?: string;
}

defineProps<ShimmerContainerProps>();
</script>

<template>
  <div :class="['shimmer-banner', $props.class]">
    <slot />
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
