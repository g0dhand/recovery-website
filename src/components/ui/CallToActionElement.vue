<script setup lang="ts">
import { computed } from 'vue';
import { ButtonStyleBuilder } from '../../utils/buttonStyles';
import Icon from './Icon.vue';
import type { CallToActionElementProps } from '../../types/CallToActionElementProps';

const props = defineProps<CallToActionElementProps>();

// Emits for button functionality
const emit = defineEmits<{
  click: [id?: string];
}>();

/**
 * Build button classes with enhanced theming support
 */
const buttonClasses = computed(() => {
  // Use theme-aware classes if themeVariant and theme are provided
  if (props.themeVariant && props.theme) {
    return ButtonStyleBuilder.buildThemeClasses(
      props.themeVariant,
      props.theme,
      props.isSelected,
      props.isDarkTheme,
      props.size
    );
  }

  // Use theme-aware classes with defaults if only themeVariant is provided
  if (props.themeVariant) {
    return ButtonStyleBuilder.buildThemeClasses(
      props.themeVariant,
      'light',
      props.isSelected,
      props.isDarkTheme,
      props.size
    );
  }

  // Fall back to legacy classes for backward compatibility
  return ButtonStyleBuilder.buildClasses(
    props.variant,
    props.color,
    props.isDarkTheme,
    props.isSelected,
    props.size
  );
});

const linkClasses = computed(() => {
  return props.textLink
    ? 'underline hover:no-underline font-semibold'
    : buttonClasses.value;
});

// Determine if we should render as button or link
const isButton = computed(() => !props.href && props.onClick);

// Handle click events
const handleClick = () => {
  if (props.onClick) {
    props.onClick(props.id);
  }
  emit('click', props.id);
};
</script>

<template>
  <!-- Render as button when no href and has onClick -->
  <button
    v-if="isButton"
    :id="props.id"
    type="button"
    :class="buttonClasses"
    @click="handleClick"
  >
    <span v-if="props.icon" class="flex items-center space-x-2">
      <Icon :name="props.icon" class="h-4 w-4" />
      <span>{{ props.copy }}</span>
    </span>
    <span v-else>{{ props.copy }}</span>
  </button>

  <!-- Render as link when href is provided -->
  <a
    v-else
    :id="props.id"
    :href="props.href ?? '#'"
    :class="linkClasses"
    :target="props.target"
  >
    <span v-if="props.icon" class="flex items-center space-x-2">
      <Icon :name="props.icon" class="h-4 w-4" />
      <span>{{ props.copy }}</span>
    </span>
    <span v-else>{{ props.copy }}</span>
  </a>
</template>
