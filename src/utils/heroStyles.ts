export interface HeroAnimationConfig {
  container: {
    base: string;
    visible: string;
    hidden: string;
  };
  timing: {
    delay: number;
    duration: string;
  };
}

export class HeroStyleBuilder {
  private static readonly config: HeroAnimationConfig = {
    container: {
      base: 'flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-blue-50 to-white transition-all ease-out',
      visible: 'opacity-100 translate-y-0',
      hidden: 'opacity-0 -translate-y-10',
    },
    timing: {
      delay: 50,
      duration: 'duration-700',
    },
  };

  static getContainerClasses(isVisible: boolean): string[] {
    const { container, timing } = this.config;

    return [
      container.base,
      timing.duration,
      isVisible ? container.visible : container.hidden,
    ];
  }

  static getAnimationDelay(): number {
    return this.config.timing.delay;
  }

  static getNavigationClasses(): string {
    return 'flex flex-wrap gap-4 justify-center mt-6';
  }
}
