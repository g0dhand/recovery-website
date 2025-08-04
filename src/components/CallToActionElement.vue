<script setup lang="ts">
import type { CallToActionElementProps } from '../types/CallToActionElementProps';

const props = defineProps<CallToActionElementProps>();
</script>

<template>
  <a
    :href="props.href ?? '#'"
    class="px-8 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
  >
    {{ props.copy }}
  </a>
</template>
