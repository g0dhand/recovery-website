export interface HeroAccessibilityConfig {
  section: {
    role: string;
    labelledBy: string;
    describedBy: string;
  };
  headline: {
    id: string;
    role: string;
    ariaLevel: string;
  };
  subheadline: {
    id: string;
  };
  navigation: {
    role: string;
    ariaLabel: string;
  };
}

export class HeroAccessibilityBuilder {
  private static readonly config: HeroAccessibilityConfig = {
    section: {
      role: 'banner',
      labelledBy: 'hero-headline',
      describedBy: 'hero-subheadline',
    },
    headline: {
      id: 'hero-headline',
      role: 'heading',
      ariaLevel: '1',
    },
    subheadline: {
      id: 'hero-subheadline',
    },
    navigation: {
      role: 'navigation',
      ariaLabel: 'Hero call-to-action buttons',
    },
  };

  static getSectionAttributes() {
    return this.config.section;
  }

  static getHeadlineAttributes() {
    return this.config.headline;
  }

  static getSubheadlineAttributes() {
    return this.config.subheadline;
  }

  static getNavigationAttributes() {
    return this.config.navigation;
  }

  static generateCtaAriaLabel(copy: string, href?: string): string {
    return `${copy} - ${href ? 'Navigate to ' + href : 'Learn more'}`;
  }
}
