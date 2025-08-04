<script setup lang="ts">
import { ref, onMounted } from 'vue';
import HeadlineElement from './HeadlineElement.vue';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import heroCopy from '../content/heroCopy.json';

const landed = ref(false);

onMounted(() => {
  setTimeout(() => {
    landed.value = true;
  }, 50);
});
</script>

<template>
  <section
    :class="[
      'flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-blue-50 to-white transition-all duration-700 ease-out',
      landed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10',
    ]"
  >
    <HeadlineElement
      size="5xl"
      weight="bold"
      color="text-gray-900"
      :copy="heroCopy.headline"
    />
    <BodyElement
      size="xl"
      weight="normal"
      color="text-gray-600"
      :copy="heroCopy.subheadline"
    />
    <div class="flex flex-wrap gap-4 justify-center mt-6">
      <CallToActionElement
        v-for="(cta, index) in heroCopy.ctas"
        :key="index"
        :href="cta.href"
        :copy="cta.copy"
      />
    </div>
  </section>
</template>
