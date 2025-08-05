<script setup lang="ts">
import { computed } from 'vue';
import {
  useBannerVisibility,
  validateBannerProps,
} from '../composables/useBannerVisibility';
import { buildBannerClasses } from '../utils/bannerStyles';
import BannerContent from './BannerContent.vue';
import ShimmerContainer from './ShimmerContainer.vue';
import type { BannerElementProps } from '../types/BannerElementProps';

const props = withDefaults(defineProps<BannerElementProps>(), {
  isActive: false,
  backgroundColor: 'amber',
  textColor: 'white',
  priority: 'medium',
});

const visibilityConfig = validateBannerProps(props);
const shouldShowBanner = useBannerVisibility(visibilityConfig);

const bannerClasses = computed(() =>
  buildBannerClasses({
    backgroundColor: props.backgroundColor,
    textColor: props.textColor,
    priority: props.priority,
  })
);
</script>

<template>
  <ShimmerContainer v-if="shouldShowBanner" :class="bannerClasses">
    <BannerContent :text="props.text!" :link="props.link" />
  </ShimmerContainer>
</template>
