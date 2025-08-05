import { onMounted, ref } from 'vue';

export function useContentBlockAnimation() {
  // Animation state refs
  const sectionVisible = ref(false);
  const headlineVisible = ref(false);
  const subheadlineVisible = ref(false);
  const copyVisible = ref(false);
  const ctasVisible = ref(false);
  const imageVisible = ref(false);

  // CSS classes for animations
  const sectionClasses = ref([
    'transition-all',
    'duration-1000',
    'ease-out',
    'transform',
    sectionVisible.value
      ? 'translate-y-0 opacity-100'
      : 'translate-y-8 opacity-0',
  ]);

  const headlineClasses = ref([
    'transition-all',
    'duration-700',
    'delay-200',
    'ease-out',
    'transform',
    headlineVisible.value
      ? 'translate-y-0 opacity-100'
      : 'translate-y-4 opacity-0',
  ]);

  const subheadlineClasses = ref([
    'transition-all',
    'duration-600',
    'delay-400',
    'ease-out',
    'transform',
    subheadlineVisible.value
      ? 'translate-y-0 opacity-100'
      : 'translate-y-4 opacity-0',
  ]);

  const copyClasses = ref([
    'transition-all',
    'duration-600',
    'delay-600',
    'ease-out',
    'transform',
    copyVisible.value ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
  ]);

  const ctaClasses = ref([
    'transition-all',
    'duration-500',
    'delay-800',
    'ease-out',
    'transform',
    ctasVisible.value
      ? 'translate-y-0 opacity-100 scale-100'
      : 'translate-y-2 opacity-0 scale-95',
  ]);

  const imageClasses = ref([
    'transition-all',
    'duration-800',
    'delay-300',
    'ease-out',
    'transform',
    imageVisible.value
      ? 'translate-x-0 opacity-100 scale-100'
      : 'translate-x-4 opacity-0 scale-98',
  ]);

  // Animation sequence
  const startAnimation = () => {
    // Section appears first
    setTimeout(() => {
      sectionVisible.value = true;
      sectionClasses.value = [
        'transition-all',
        'duration-1000',
        'ease-out',
        'transform',
        'translate-y-0',
        'opacity-100',
      ];
    }, 100);

    // Headline appears
    setTimeout(() => {
      headlineVisible.value = true;
      headlineClasses.value = [
        'transition-all',
        'duration-700',
        'delay-200',
        'ease-out',
        'transform',
        'translate-y-0',
        'opacity-100',
      ];
    }, 200);

    // Image appears (slightly offset)
    setTimeout(() => {
      imageVisible.value = true;
      imageClasses.value = [
        'transition-all',
        'duration-800',
        'delay-300',
        'ease-out',
        'transform',
        'translate-x-0',
        'opacity-100',
        'scale-100',
      ];
    }, 300);

    // Subheadline appears
    setTimeout(() => {
      subheadlineVisible.value = true;
      subheadlineClasses.value = [
        'transition-all',
        'duration-600',
        'delay-400',
        'ease-out',
        'transform',
        'translate-y-0',
        'opacity-100',
      ];
    }, 400);

    // Copy appears
    setTimeout(() => {
      copyVisible.value = true;
      copyClasses.value = [
        'transition-all',
        'duration-600',
        'delay-600',
        'ease-out',
        'transform',
        'translate-y-0',
        'opacity-100',
      ];
    }, 600);

    // CTAs appear last
    setTimeout(() => {
      ctasVisible.value = true;
      ctaClasses.value = [
        'transition-all',
        'duration-500',
        'delay-800',
        'ease-out',
        'transform',
        'translate-y-0',
        'opacity-100',
        'scale-100',
      ];
    }, 800);
  };

  // Start animation when component mounts
  onMounted(() => {
    startAnimation();
  });

  return {
    // Animation state
    sectionVisible,
    headlineVisible,
    subheadlineVisible,
    copyVisible,
    ctasVisible,
    imageVisible,

    // CSS classes
    sectionClasses,
    headlineClasses,
    subheadlineClasses,
    copyClasses,
    ctaClasses,
    imageClasses,
  };
}
