import { onMounted, ref, type Ref } from 'vue';
import { HeroStyleBuilder } from '../utils/heroStyles';

export interface UseHeroAnimationReturn {
  isVisible: Ref<boolean>;
  containerClasses: Ref<string[]>;
  headlineVisible: Ref<boolean>;
  subheadlineVisible: Ref<boolean>;
  ctasVisible: Ref<boolean>;
  backgroundVisible: Ref<boolean>;
  imageVisible: Ref<boolean>;
}

export function useHeroAnimation(
  variant: 'full' | 'compact' = 'full',
  backgroundColor?: string
): UseHeroAnimationReturn {
  const isVisible = ref(false);
  const headlineVisible = ref(false);
  const subheadlineVisible = ref(false);
  const ctasVisible = ref(false);
  const backgroundVisible = ref(false);
  const imageVisible = ref(false);

  const containerClasses = ref(
    HeroStyleBuilder.getContainerClasses(
      isVisible.value,
      variant,
      backgroundColor
    )
  );

  onMounted(() => {
    // Start background animation immediately
    setTimeout(() => {
      backgroundVisible.value = true;
    }, 100);

    // Headline appears first
    setTimeout(() => {
      headlineVisible.value = true;
    }, 300);

    // Subheadline follows
    setTimeout(() => {
      subheadlineVisible.value = true;
    }, 600);

    // Image appears between subheadline and CTAs
    setTimeout(() => {
      imageVisible.value = true;
    }, 750);

    // CTAs appear last
    setTimeout(() => {
      ctasVisible.value = true;
    }, 900);

    // Overall visibility for container
    setTimeout(() => {
      isVisible.value = true;
      containerClasses.value = HeroStyleBuilder.getContainerClasses(
        true,
        variant,
        backgroundColor
      );
    }, 200);
  });

  return {
    isVisible,
    containerClasses,
    headlineVisible,
    subheadlineVisible,
    ctasVisible,
    backgroundVisible,
    imageVisible,
  };
}
