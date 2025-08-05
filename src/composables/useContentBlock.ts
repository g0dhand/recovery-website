import { computed } from 'vue';
import type { ContentBlockProps } from '../types/ContentBlockProps';
import { ContentBlockStyleBuilder } from '../utils/contentBlockStyles';

export function useContentBlock(props: ContentBlockProps) {
  // Create style builder instance
  const styleBuilder = new ContentBlockStyleBuilder(props);

  // Computed classes using the style builder
  const containerClasses = computed(() => styleBuilder.buildContainerClasses());
  const innerContainerClasses = computed(() =>
    styleBuilder.buildInnerContainerClasses()
  );
  const contentClasses = computed(() => styleBuilder.buildContentClasses());
  const imageClasses = computed(() => styleBuilder.buildImageClasses());
  const imageInnerClasses = computed(() =>
    styleBuilder.buildImageInnerClasses()
  );
  const ctaNavClasses = computed(() => styleBuilder.buildCtaNavClasses());

  // Computed properties for conditional rendering
  const hasSubHeadline = computed(() => Boolean(props.subHeadline));
  const hasImage = computed(() => Boolean(props.image));
  const hasCtas = computed(() => Boolean(props.ctas && props.ctas.length > 0));

  return {
    // Style classes
    containerClasses,
    innerContainerClasses,
    contentClasses,
    imageClasses,
    imageInnerClasses,
    ctaNavClasses,

    // Computed properties
    hasSubHeadline,
    hasImage,
    hasCtas,
  };
}
