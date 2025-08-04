<script setup lang="ts">
import { computed } from 'vue';
import type { BodyElementProps } from '../types/BodyElementProps';
import { TextStyleBuilder } from '../utils/textStyles';

const props = defineProps<BodyElementProps>();

const textClasses = computed(() =>
  TextStyleBuilder.buildBodyClasses(props.size, props.weight, props.color)
);
</script>

<template>
  <p :class="textClasses">
    {{ props.copy }}
  </p>
</template>
