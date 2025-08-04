<script setup lang="ts">
import { computed } from 'vue';
import type { ContentBlockProps } from '../types/ContentBlockProps';
import BodyElement from './BodyElement.vue';
import HeadlineElement from './HeadlineElement.vue';

const props = withDefaults(defineProps<ContentBlockProps>(), {
  headlineSize: 'xl',
  headlineWeight: 'bold',
  headlineColor: 'primary',
  headlineColorVariant: 'dark',
  headlineAs: 'h2',

  subHeadlineSize: 'lg',
  subHeadlineWeight: 'normal',
  subHeadlineColor: 'secondary',
  subHeadlineColorVariant: 'normal',

  copySize: 'base',
  copyWeight: 'normal',
  copyColor: 'body',
  copyColorVariant: 'normal',

  layout: 'image-left',
});

const containerClasses = computed(() => {
  const baseClasses = ['py-16', 'px-4', 'max-w-7xl', 'mx-auto'];

  // Add negative top margin when image is present to bleed into hero
  if (props.image) {
    baseClasses.push('-mt-20');
  }

  if (props.className) {
    baseClasses.push(props.className);
  }

  return baseClasses;
});

const innerContainerClasses = computed(() => {
  const baseClasses = ['flex', 'gap-8', 'items-center'];

  if (props.image) {
    baseClasses.push('flex-row');
    if (props.layout === 'image-right') {
      baseClasses.push('flex-row-reverse');
    }
  } else {
    baseClasses.push('flex-col');
  }

  return baseClasses;
});

const contentClasses = computed(() => [
  'flex-1',
  'bg-white',
  'p-4',
  'rounded',
  'flex',
  'flex-col',
  'gap-4',
  'relative',
  'z-10',
  props.image ? 'text-left' : 'text-center',
]);

const imageClasses = computed(() => [
  'flex-[1.5]', // Give image more space than content
  'bg-white',
  'p-2', // Reduced padding to make image larger
  'rounded',
  'relative',
  'z-10',
]);
</script>

<template>
  <section :class="containerClasses">
    <div :class="innerContainerClasses">
      <!-- Content Section -->
      <div :class="contentClasses">
        <!-- Headline -->
        <HeadlineElement
          :copy="props.headline"
          :size="props.headlineSize"
          :weight="props.headlineWeight"
          :color="props.headlineColor"
          :color-variant="props.headlineColorVariant"
          :as="props.headlineAs"
        />

        <!-- Sub-headline (optional) -->
        <HeadlineElement
          v-if="props.subHeadline"
          :copy="props.subHeadline"
          :size="props.subHeadlineSize"
          :weight="props.subHeadlineWeight"
          :color="props.subHeadlineColor"
          :color-variant="props.subHeadlineColorVariant"
          as="h3"
        />

        <!-- Body Copy -->
        <BodyElement
          :copy="props.copy"
          :size="props.copySize"
          :weight="props.copyWeight"
          :color="props.copyColor"
          :color-variant="props.copyColorVariant"
          as="p"
        />
      </div>

      <!-- Image Section (optional) -->
      <div v-if="props.image" :class="imageClasses">
        <img
          :src="props.image.src"
          :alt="props.image.alt"
          :width="props.image.width"
          :height="props.image.height"
          class="w-full h-auto rounded"
        />
      </div>
    </div>
  </section>
</template>
