import type { BannerElementProps } from '../types/BannerElementProps';

export const backgroundColorClasses = {
  amber: 'bg-amber-600',
  red: 'bg-red-600',
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  gray: 'bg-gray-600',
} as const;

export const textColorClasses = {
  white: 'text-white',
  black: 'text-black',
  gray: 'text-gray-800',
} as const;

export const priorityClasses = {
  high: 'border-l-4 border-red-500',
  medium: 'border-l-4 border-yellow-500',
  low: 'border-l-4 border-blue-500',
} as const;

export const baseBannerClasses =
  'z-50 px-4 py-3 text-sm font-medium text-center shimmer-banner';

export function buildBannerClasses(props: {
  backgroundColor?: BannerElementProps['backgroundColor'];
  textColor?: BannerElementProps['textColor'];
  priority?: BannerElementProps['priority'];
}): string {
  const classes = [baseBannerClasses];

  if (props.backgroundColor) {
    classes.push(backgroundColorClasses[props.backgroundColor]);
  }

  if (props.textColor) {
    classes.push(textColorClasses[props.textColor]);
  }

  if (props.priority) {
    classes.push(priorityClasses[props.priority]);
  }

  return classes.join(' ');
}
