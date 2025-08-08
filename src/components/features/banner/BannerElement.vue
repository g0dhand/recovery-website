<script setup lang="ts">
import { computed } from 'vue';
import {
  useBannerVisibility,
  validateBannerProps,
} from '../../../composables/useBannerVisibility';
import { buildBannerClasses } from '../../../utils/bannerStyles';
import ShimmerContainer from '../../common/ShimmerContainer.vue';
import BannerContent from './BannerContent.vue';
import type { BannerElementProps } from '../../../types/BannerElementProps';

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
    <BannerContent v-bind="props" />
  </ShimmerContainer>
</template>
