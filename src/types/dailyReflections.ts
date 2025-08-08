import type { Theme } from '../utils/textStyles';

export interface DailyReflection {
  id: number;
  month: number;
  day: number;
  title: string;
  reading: string;
  source: string;
  thought: string;
}

export interface DailyReflectionsProps {
  // Data props
  reflection?: DailyReflection | null;
  date?: Date;
  showDate?: boolean;

  // Theme props for headless component flexibility
  theme?: Theme;
  titleThemeVariant?: 'primary' | 'secondary' | 'accent';
  reflectionTitleThemeVariant?: 'primary' | 'secondary' | 'accent';
  dateThemeVariant?: 'primary' | 'secondary' | 'muted';
  readingThemeVariant?: 'primary' | 'secondary' | 'muted';
  sourceThemeVariant?: 'primary' | 'secondary' | 'muted';
  thoughtThemeVariant?: 'primary' | 'secondary' | 'muted';

  // Layout props
  className?: string;
  id?: string;

  // Component behavior
  autoLoadToday?: boolean;
  showTitle?: boolean;
  showSource?: boolean;
  showDatePicker?: boolean;
}
