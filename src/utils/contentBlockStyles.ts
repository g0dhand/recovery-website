import type { ContentBlockProps } from '../types/ContentBlockProps';

export class ContentBlockStyleBuilder {
  private props: ContentBlockProps;

  constructor(props: ContentBlockProps) {
    this.props = props;
  }

  /**
   * Build container classes for the main section wrapper
   */
  buildContainerClasses(): string[] {
    const baseClasses = ['py-8', 'px-4', 'max-w-7xl', 'mx-auto'];

    if (this.props.className) {
      baseClasses.push(this.props.className);
    }

    return baseClasses;
  }

  /**
   * Build inner container classes for flex layout control
   */
  buildInnerContainerClasses(): string[] {
    const baseClasses = ['flex', 'gap-8', 'items-center'];

    if (this.props.image) {
      baseClasses.push('flex-row');
      if (this.props.layout === 'image-right') {
        baseClasses.push('flex-row-reverse');
      }
    } else {
      baseClasses.push('flex-col');
    }

    return baseClasses;
  }

  /**
   * Build content section classes
   */
  buildContentClasses(): string[] {
    return [
      'flex-1',
      'bg-white',
      'p-4',
      'rounded',
      'flex',
      'flex-col',
      'gap-4',
      'relative',
      'z-10',
      this.props.image ? 'text-left' : 'text-center',
    ];
  }

  /**
   * Build image container classes
   */
  buildImageClasses(): string[] {
    return [
      'flex-[1.5]', // Give image more space than content
      'relative', // Position context for the inner image
    ];
  }

  /**
   * Build image inner wrapper classes with positioning effects
   */
  buildImageInnerClasses(): string[] {
    return [
      'rounded',
      'overflow-hidden',
      'relative',
      'z-10',
      '-translate-y-20', // Move image up without affecting layout
    ];
  }

  /**
   * Build CTA navigation classes
   */
  buildCtaNavClasses(): string[] {
    const baseClasses = ['flex', 'flex-wrap', 'gap-4', 'justify-center'];

    if (this.props.image) {
      baseClasses.push('lg:justify-start');
    }

    return baseClasses;
  }
}
