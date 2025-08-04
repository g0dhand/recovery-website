import { ref, onMounted, type Ref } from 'vue';
import { HeroStyleBuilder } from '../utils/heroStyles';

export interface UseHeroAnimationReturn {
  isVisible: Ref<boolean>;
  containerClasses: Ref<string[]>;
}

export function useHeroAnimation(): UseHeroAnimationReturn {
  const isVisible = ref(false);

  const containerClasses = ref(
    HeroStyleBuilder.getContainerClasses(isVisible.value)
  );

  onMounted(() => {
    const delay = HeroStyleBuilder.getAnimationDelay();

    setTimeout(() => {
      isVisible.value = true;
      containerClasses.value = HeroStyleBuilder.getContainerClasses(true);
    }, delay);
  });

  return {
    isVisible,
    containerClasses,
  };
}
