<script setup lang="ts">
import { computed } from 'vue';
import { ButtonStyleBuilder } from '../utils/buttonStyles';
import type { CallToActionElementProps } from '../types/CallToActionElementProps';

const props = defineProps<CallToActionElementProps>();

const buttonClasses = computed(() =>
  ButtonStyleBuilder.buildClasses(
    props.variant,
    props.color,
    props.isDarkTheme,
    props.isSelected
  )
);

const linkClasses = computed(() => {
  return props.textLink
    ? 'underline hover:no-underline font-semibold'
    : buttonClasses.value;
});
</script>

<template>
  <a :href="props.href ?? '#'" :class="linkClasses">
    {{ props.copy }}
  </a>
</template>
