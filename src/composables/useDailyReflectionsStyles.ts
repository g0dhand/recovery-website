import { computed } from 'vue';
import { useResponsiveDesign } from './useResponsiveDesign';
import { useTextElement } from './useTextElement';
import type { DailyReflectionsProps } from '../types/dailyReflections';

/**
 * Composable for managing Daily Reflections styling
 * Single Responsibility: All styling and theme-related logic
 */
export function useDailyReflectionsStyles(props: DailyReflectionsProps) {
  const { getResponsiveClasses } = useResponsiveDesign({
    breakpoints: {
      tablet: 768,
      desktop: 1024,
    },
  });

  // Container classes
  const containerClasses = computed(() => {
    return getResponsiveClasses({
      mobile: ['py-4', 'px-4', 'max-w-7xl', 'mx-auto'],
      desktop: ['py-8', 'px-6', 'max-w-7xl', 'mx-auto'],
    });
  });

  // Wrapper classes
  const wrapperClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'rounded-2xl',
        'border',
        'border-gray-200',
        'bg-white',
        'shadow-lg',
        'overflow-hidden',
        'transition-all',
        'duration-300',
      ],
      desktop: [
        'rounded-3xl',
        'border',
        'border-gray-200',
        'bg-white',
        'shadow-xl',
        'overflow-hidden',
        'transition-all',
        'duration-300',
      ],
    });
  });

  // Header classes
  const headerClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'bg-gradient-to-br',
        'from-purple-600',
        'via-blue-600',
        'to-indigo-700',
        'px-6',
        'py-8',
        'text-white',
        'relative',
        'overflow-hidden',
      ],
      desktop: [
        'bg-gradient-to-br',
        'from-purple-600',
        'via-blue-600',
        'to-indigo-700',
        'px-8',
        'py-12',
        'text-white',
        'relative',
        'overflow-hidden',
      ],
    });
  });

  // Content classes
  const contentClasses = computed(() => {
    return getResponsiveClasses({
      mobile: ['p-6', 'space-y-6'],
      desktop: ['p-8', 'space-y-8'],
    });
  });

  // Date picker classes
  const datePickerClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'flex',
        'flex-col',
        'sm:flex-row',
        'gap-3',
        'items-start',
        'sm:items-center',
      ],
      desktop: ['flex', 'flex-row', 'gap-4', 'items-center'],
    });
  });

  // Badge classes
  const badgeClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'inline-flex',
        'items-center',
        'px-3',
        'py-1',
        'rounded-full',
        'text-xs',
        'font-medium',
        'bg-amber-100',
        'text-amber-800',
        'border',
        'border-amber-200',
        'shadow-sm',
      ],
      desktop: [
        'inline-flex',
        'items-center',
        'px-4',
        'py-2',
        'rounded-full',
        'text-sm',
        'font-medium',
        'bg-amber-100',
        'text-amber-800',
        'border',
        'border-amber-200',
        'shadow-sm',
      ],
    });
  });

  // Button classes
  const buttonClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'px-4',
        'py-2',
        'bg-blue-600',
        'hover:bg-blue-700',
        'text-white',
        'rounded-lg',
        'font-medium',
        'transition-colors',
        'duration-200',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:ring-offset-2',
        'text-sm',
      ],
      desktop: [
        'px-5',
        'py-2.5',
        'bg-blue-600',
        'hover:bg-blue-700',
        'text-white',
        'rounded-lg',
        'font-medium',
        'transition-colors',
        'duration-200',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:ring-offset-2',
        'text-base',
      ],
    });
  });

  // Input classes
  const inputClasses = computed(() => {
    return getResponsiveClasses({
      mobile: [
        'px-3',
        'py-2',
        'border',
        'border-gray-300',
        'rounded-lg',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:border-transparent',
        'transition-colors',
        'duration-200',
        'text-sm',
        'bg-white',
      ],
      desktop: [
        'px-4',
        'py-2.5',
        'border',
        'border-gray-300',
        'rounded-lg',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:border-transparent',
        'transition-colors',
        'duration-200',
        'text-base',
        'bg-white',
      ],
    });
  });

  // Helper function to get text classes using the actual useTextElement API
  const getTextClassesForElement = (
    elementType: 'body' | 'headline',
    variant: string
  ) => {
    const textProps = {
      theme: props.theme,
      themeColorVariant: variant as
        | 'primary'
        | 'secondary'
        | 'muted'
        | 'accent',
    };

    const { textClasses } = useTextElement(textProps, elementType);
    return textClasses;
  };

  // Text style classes based on theme variants
  const titleClasses = computed(() => {
    return getTextClassesForElement(
      'headline',
      props.titleThemeVariant || 'primary'
    );
  });

  const reflectionTitleClasses = computed(() => {
    return getTextClassesForElement(
      'headline',
      props.reflectionTitleThemeVariant || 'primary'
    );
  });

  const dateClasses = computed(() => {
    return getTextClassesForElement('body', props.dateThemeVariant || 'muted');
  });

  const readingClasses = computed(() => {
    return getTextClassesForElement(
      'body',
      props.readingThemeVariant || 'primary'
    );
  });

  const sourceClasses = computed(() => {
    return getTextClassesForElement(
      'body',
      props.sourceThemeVariant || 'muted'
    );
  });

  const thoughtClasses = computed(() => {
    return getTextClassesForElement(
      'body',
      props.thoughtThemeVariant || 'secondary'
    );
  });

  return {
    // Layout classes
    containerClasses,
    wrapperClasses,
    headerClasses,
    contentClasses,
    datePickerClasses,

    // UI element classes
    badgeClasses,
    buttonClasses,
    inputClasses,

    // Text classes
    titleClasses,
    reflectionTitleClasses,
    dateClasses,
    readingClasses,
    sourceClasses,
    thoughtClasses,
  };
}
