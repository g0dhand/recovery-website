export interface HeroAnimationConfig {
  container: {
    base: {
      full: string;
      compact: string;
    };
    visible: string;
    hidden: string;
  };
  elements: {
    headline: {
      base: string;
      visible: string;
      hidden: string;
    };
    subheadline: {
      base: string;
      visible: string;
      hidden: string;
    };
    ctas: {
      base: string;
      visible: string;
      hidden: string;
    };
    background: {
      base: string;
      visible: string;
      hidden: string;
    };
    image: {
      base: string;
      visible: string;
      hidden: string;
    };
  };
  timing: {
    delay: number;
    duration: string;
  };
}

export class HeroStyleBuilder {
  private static readonly config: HeroAnimationConfig = {
    container: {
      base: {
        full: 'flex flex-col items-center justify-center text-center py-20 min-h-screen relative overflow-hidden transition-all ease-out',
        compact:
          'flex flex-col items-center justify-center text-center py-8 min-h-[50vh] relative overflow-hidden transition-all ease-out',
      },
      visible: 'opacity-100',
      hidden: 'opacity-95',
    },
    elements: {
      headline: {
        base: 'transition-all duration-1000 ease-out transform relative z-20 text-white drop-shadow-2xl',
        visible: 'opacity-100 translate-y-0 scale-100',
        hidden: 'opacity-0 translate-y-8 scale-95',
      },
      subheadline: {
        base: 'transition-all duration-1000 ease-out transform delay-300 relative z-20 text-white drop-shadow-xl',
        visible: 'opacity-100 translate-y-0 scale-100',
        hidden: 'opacity-0 translate-y-6 scale-98',
      },
      ctas: {
        base: 'transition-all duration-1000 ease-out transform delay-600 relative z-20',
        visible: 'opacity-100 translate-y-0 scale-100',
        hidden: 'opacity-0 translate-y-4 scale-95',
      },
      background: {
        base: 'absolute inset-0 transition-all duration-2000 ease-out',
        visible: 'opacity-100 scale-100',
        hidden: 'opacity-0 scale-105',
      },
      image: {
        base: 'absolute inset-0 transition-all duration-1500 ease-out bg-cover bg-center bg-no-repeat',
        visible: 'opacity-90 scale-100',
        hidden: 'opacity-0 scale-105',
      },
    },
    timing: {
      delay: 100,
      duration: 'duration-1000',
    },
  };

  static getContainerClasses(
    isVisible: boolean,
    variant: 'full' | 'compact' = 'full',
    backgroundColor?: string
  ): string[] {
    const { container, timing } = this.config;

    const classes = [
      container.base[variant],
      timing.duration,
      isVisible ? container.visible : container.hidden,
    ];

    // Add custom background color if provided
    if (backgroundColor) {
      classes.push(backgroundColor);
    }

    return classes;
  }

  static getHeadlineClasses(isVisible: boolean): string[] {
    const { headline } = this.config.elements;

    return [headline.base, isVisible ? headline.visible : headline.hidden];
  }

  static getSubheadlineClasses(isVisible: boolean): string[] {
    const { subheadline } = this.config.elements;

    return [
      subheadline.base,
      isVisible ? subheadline.visible : subheadline.hidden,
    ];
  }

  static getCtasClasses(isVisible: boolean): string[] {
    const { ctas } = this.config.elements;

    return [ctas.base, isVisible ? ctas.visible : ctas.hidden];
  }

  static getBackgroundClasses(isVisible: boolean): string[] {
    const { background } = this.config.elements;

    return [
      background.base,
      'bg-gradient-to-br from-teal-50 via-blue-50 to-white',
      isVisible ? background.visible : background.hidden,
    ];
  }

  static getAnimationDelay(): number {
    return this.config.timing.delay;
  }

  static getNavigationClasses(): string {
    return 'flex flex-wrap gap-4 justify-center mt-8';
  }
}
