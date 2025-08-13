import type { CallToActionElementProps } from './CallToActionElementProps';
import type { UniversalThemeConfig, BaseContentProps } from './UniversalTheme';
import type { OptimizedImageProps } from '../components/common/OptimizedImage.vue';
import type { HeadlineElement } from '../utils/textStyles';

export type ContentBlockLayout = 'image-left' | 'image-right';

/**
 * Content-focused interface for ContentBlockResponsive
 * All styling concerns are handled through the universal theme system
 */
export interface ContentBlockProps extends BaseContentProps {
  // Content properties only
  headline: string;
  headlineAs?: HeadlineElement;
  subHeadline?: string;
  copy: string;
  ctas?: Pick<
    CallToActionElementProps,
    'copy' | 'href' | 'variant' | 'themeVariant' | 'theme'
  >[];
  image?: Pick<OptimizedImageProps, 'src' | 'alt' | 'width' | 'height'>;
  layout?: ContentBlockLayout;

  // Universal theming replaces all style-specific props
  theme?: UniversalThemeConfig;
}
