import { ref, computed, onMounted, onUnmounted } from 'vue';

export interface ResponsiveConfig {
  mobile: string | object;
  tablet?: string | object;
  desktop: string | object;
}

export interface BreakpointConfig {
  mobile: number;
  tablet: number;
  desktop: number;
}

export function useResponsiveDesign(config: {
  breakpoints?: Partial<BreakpointConfig>;
  containerSelector?: string;
}) {
  const defaultBreakpoints: BreakpointConfig = {
    mobile: 0,
    tablet: 768,
    desktop: 1024,
  };

  const breakpoints = { ...defaultBreakpoints, ...config.breakpoints };

  // Use container width instead of viewport width for true component responsiveness
  const containerWidth = ref(0);
  const currentBreakpoint = ref<keyof BreakpointConfig>('mobile');

  let resizeObserver: globalThis.ResizeObserver | null = null;

  const updateBreakpoint = (width: number) => {
    containerWidth.value = width;

    if (width >= breakpoints.desktop) {
      currentBreakpoint.value = 'desktop';
    } else if (width >= breakpoints.tablet) {
      currentBreakpoint.value = 'tablet';
    } else {
      currentBreakpoint.value = 'mobile';
    }
  };

  const setupObserver = (element: globalThis.Element) => {
    if (typeof globalThis.ResizeObserver !== 'undefined') {
      resizeObserver = new globalThis.ResizeObserver((entries) => {
        for (const entry of entries) {
          updateBreakpoint(entry.contentRect.width);
        }
      });
      resizeObserver.observe(element);
    } else {
      // Fallback to window resize
      const handleResize = () => updateBreakpoint(window.innerWidth);
      window.addEventListener('resize', handleResize);
      handleResize();

      return () => window.removeEventListener('resize', handleResize);
    }
  };

  const cleanup = () => {
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
  };

  // Computed properties for easy breakpoint checking
  const isMobile = computed(() => currentBreakpoint.value === 'mobile');
  const isTablet = computed(() => currentBreakpoint.value === 'tablet');
  const isDesktop = computed(() => currentBreakpoint.value === 'desktop');
  const isTabletOrUp = computed(() =>
    ['tablet', 'desktop'].includes(currentBreakpoint.value)
  );
  const isDesktopOrUp = computed(() => currentBreakpoint.value === 'desktop');

  // Helper function to get responsive values
  const getResponsiveValue = <T>(config: {
    mobile: T;
    tablet?: T;
    desktop?: T;
  }): T => {
    if (isDesktop.value && config.desktop !== undefined) {
      return config.desktop;
    }
    if (isTabletOrUp.value && config.tablet !== undefined) {
      return config.tablet;
    }
    return config.mobile;
  };

  // Helper function to get responsive classes
  const getResponsiveClasses = (config: {
    mobile: string[];
    tablet?: string[];
    desktop?: string[];
  }): string[] => {
    return getResponsiveValue(config);
  };

  onMounted(() => {
    // Auto-detect container element or use body
    const container = config.containerSelector
      ? (document.querySelector(
          config.containerSelector
        ) as globalThis.HTMLElement)
      : document.body;

    if (container) {
      setupObserver(container);
    }
  });

  onUnmounted(() => {
    cleanup();
  });

  return {
    // State
    containerWidth,
    currentBreakpoint,

    // Computed breakpoint checks
    isMobile,
    isTablet,
    isDesktop,
    isTabletOrUp,
    isDesktopOrUp,

    // Helpers
    getResponsiveValue,
    getResponsiveClasses,

    // Manual setup (for custom containers)
    setupObserver,
    cleanup,
  };
}
