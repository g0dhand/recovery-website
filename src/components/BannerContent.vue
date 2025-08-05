<script setup lang="ts">
import CallToActionElement from './CallToActionElement.vue';

interface BannerContentProps {
  text: string;
  link?: {
    text: string;
    href: string;
  };
}

defineProps<BannerContentProps>();
</script>

<template>
  <div
    class="mx-auto max-w-7xl flex items-center justify-center gap-2 flex-wrap"
  >
    <span>{{ text }}</span>
    <CallToActionElement
      v-if="link"
      :href="link.href"
      :copy="link.text"
      :text-link="true"
    />
  </div>
</template>
