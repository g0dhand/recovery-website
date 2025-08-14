import type { UniversalThemeConfig, BaseContentProps } from './UniversalTheme';

export interface DailyReflection {
  id: number;
  month: number;
  day: number;
  title: string;
  reading: string;
  source: string;
  thought: string;
}

/**
 * Content-focused interface for DailyReflectionsViewer
 * All styling concerns are handled through the universal theme system
 */
export interface DailyReflectionsProps extends BaseContentProps {
  // Data props
  reflection?: DailyReflection | null;
  date?: Date;

  // Display behavior
  showDate?: boolean;
  showTitle?: boolean;
  showSource?: boolean;
  showDatePicker?: boolean;
  autoLoadToday?: boolean;

  // Universal theming replaces all style-specific props
  theme?: UniversalThemeConfig;
}
