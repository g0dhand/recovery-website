<script setup lang="ts">
import { computed } from 'vue';
import type { CallToActionElementProps } from '../types/CallToActionElementProps';
import { ButtonStyleBuilder } from '../utils/buttonStyles';

const props = defineProps<CallToActionElementProps>();

const buttonClasses = computed(() =>
  ButtonStyleBuilder.buildClasses(
    props.variant,
    props.color,
    props.isDarkTheme,
    props.isSelected
  )
);
</script>

<template>
  <a :href="props.href ?? '#'" :class="buttonClasses">
    {{ props.copy }}
  </a>
</template>
