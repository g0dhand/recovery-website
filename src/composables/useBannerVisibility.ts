import type { BannerElementProps } from '../types/BannerElementProps';

export interface BannerVisibilityConfig {
  isActive?: boolean;
  text?: string;
}

export function useBannerVisibility(config: BannerVisibilityConfig): boolean {
  return Boolean(config.isActive && config.text);
}

export function validateBannerProps(
  props: BannerElementProps
): BannerVisibilityConfig {
  return {
    isActive: props.isActive,
    text: props.text,
  };
}
