<script setup lang="ts">
import { ref, onMounted } from 'vue';
import HeadlineElement from './HeadlineElement.vue';
import BodyElement from './BodyElement.vue';
import CallToActionElement from './CallToActionElement.vue';
import heroCopy from '../content/heroCopy.json';
import type { ButtonVariant } from '../types/CallToActionElementProps';

const landed = ref(false);

onMounted(() => {
  setTimeout(() => {
    landed.value = true;
  }, 50);
});
</script>

<template>
  <section
    role="banner"
    aria-labelledby="hero-headline"
    aria-describedby="hero-subheadline"
    :class="[
      'flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-blue-50 to-white transition-all duration-700 ease-out',
      landed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10',
    ]"
  >
    <HeadlineElement
      id="hero-headline"
      size="5xl"
      weight="bold"
      color="text-gray-900"
      :copy="heroCopy.headline"
      role="heading"
      aria-level="1"
    />
    <BodyElement
      id="hero-subheadline"
      size="xl"
      weight="normal"
      color="text-gray-600"
      :copy="heroCopy.subheadline"
    />
    <nav
      role="navigation"
      aria-label="Hero call-to-action buttons"
      class="flex flex-wrap gap-4 justify-center mt-6"
    >
      <CallToActionElement
        v-for="(cta, index) in heroCopy.ctas"
        :key="`cta-${index}`"
        :href="cta.href"
        :copy="cta.copy"
        :variant="cta.variant as ButtonVariant"
        :aria-label="`${cta.copy} - ${cta.href ? 'Navigate to ' + cta.href : 'Learn more'}`"
        role="link"
      />
    </nav>
  </section>
</template>
