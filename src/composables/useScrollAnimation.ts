import { onMounted, onUnmounted, ref } from 'vue';

export function useScrollAnimation() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const elementRef = ref<any>(null);
  const isVisible = ref(false);
  const hasAnimated = ref(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let observer: any = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const observerCallback = (entries: any[]) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    entries.forEach((entry: any) => {
      if (entry.isIntersecting && !hasAnimated.value) {
        isVisible.value = true;
        hasAnimated.value = true; // Only animate once
      }
    });
  };

  const setupObserver = () => {
    if (!elementRef.value) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IntersectionObserverConstructor = (window as any)
      .IntersectionObserver;

    if (!IntersectionObserverConstructor) return;

    observer = new IntersectionObserverConstructor(observerCallback, {
      threshold: 0.1, // Trigger when 10% of element is visible
      rootMargin: '0px 0px -50px 0px', // Start animation 50px before element enters viewport
    });

    observer.observe(elementRef.value);
  };

  const cleanupObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  };

  onMounted(() => {
    // Setup observer after next tick to ensure element is rendered
    setTimeout(setupObserver, 100);
  });

  onUnmounted(cleanupObserver);

  // CSS classes for scroll animations
  const getAnimationClasses = () => {
    return [
      'transition-all',
      'duration-800',
      'ease-out',
      'transform',
      isVisible.value
        ? 'translate-y-0 opacity-100 scale-100'
        : 'translate-y-12 opacity-0 scale-95',
    ];
  };

  const getSlideInLeftClasses = (delay = 0) => {
    return [
      'transition-all',
      'duration-700',
      delay > 0 ? `delay-${delay}` : '',
      'ease-out',
      'transform',
      isVisible.value
        ? 'translate-x-0 opacity-100'
        : '-translate-x-8 opacity-0',
    ].filter(Boolean);
  };

  const getSlideInRightClasses = (delay = 0) => {
    return [
      'transition-all',
      'duration-700',
      delay > 0 ? `delay-${delay}` : '',
      'ease-out',
      'transform',
      isVisible.value ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0',
    ].filter(Boolean);
  };

  const getFadeInUpClasses = (delay = 0) => {
    return [
      'transition-all',
      'duration-600',
      delay > 0 ? `delay-${delay}` : '',
      'ease-out',
      'transform',
      isVisible.value ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
    ].filter(Boolean);
  };

  const getScaleInClasses = (delay = 0) => {
    return [
      'transition-all',
      'duration-500',
      delay > 0 ? `delay-${delay}` : '',
      'ease-out',
      'transform',
      isVisible.value ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
    ].filter(Boolean);
  };

  return {
    elementRef,
    isVisible,
    hasAnimated,
    getAnimationClasses,
    getSlideInLeftClasses,
    getSlideInRightClasses,
    getFadeInUpClasses,
    getScaleInClasses,
  };
}
