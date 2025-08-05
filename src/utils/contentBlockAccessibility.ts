export class ContentBlockAccessibilityBuilder {
  /**
   * Get accessibility attributes for the main section
   */
  static getSectionAttributes() {
    return {
      role: 'region',
      'aria-labelledby': 'content-block-headline',
    };
  }

  /**
   * Get accessibility attributes for the headline
   */
  static getHeadlineAttributes() {
    return {
      id: 'content-block-headline',
    };
  }

  /**
   * Get accessibility attributes for the CTA navigation
   */
  static getNavigationAttributes() {
    return {
      role: 'navigation',
      'aria-label': 'Content block actions',
    };
  }

  /**
   * Get accessibility attributes for the image
   */
  static getImageAttributes() {
    return {
      role: 'img',
      loading: 'lazy' as const,
    };
  }
}
