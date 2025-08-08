import { format } from 'date-fns';
import { ref, computed, readonly } from 'vue';

/**
 * Composable for year-agnostic date selection
 * Single Responsibility: Manages month/day selection and date formatting
 */
export function useDateSelection() {
  // Internal state - only month and day matter
  const selectedMonth = ref<number>(new Date().getMonth());
  const selectedDay = ref<number>(new Date().getDate());
  const isDatePickerOpen = ref<boolean>(false);

  // Computed display date (always current year)
  const currentDate = computed(() => {
    const currentYear = new Date().getFullYear();
    return new Date(currentYear, selectedMonth.value, selectedDay.value);
  });

  const formattedDate = computed(() => {
    return format(currentDate.value, 'MMMM d');
  });

  const formattedDateInput = computed({
    get: () => format(currentDate.value, 'yyyy-MM-dd'),
    set: (value: string) => {
      // Parse date string manually to avoid timezone issues
      const parts = value.split('-');
      if (parts.length === 3) {
        const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
        const day = parseInt(parts[2], 10);

        selectedMonth.value = month;
        selectedDay.value = day;
      }
    },
  });

  // Today comparison (month/day only)
  const isToday = computed(() => {
    const today = new Date();
    return (
      today.getMonth() === selectedMonth.value &&
      today.getDate() === selectedDay.value
    );
  });

  // Actions
  const goToToday = () => {
    const today = new Date();
    selectedMonth.value = today.getMonth();
    selectedDay.value = today.getDate();
  };

  const toggleDatePicker = () => {
    isDatePickerOpen.value = !isDatePickerOpen.value;
  };

  const setDate = (month: number, day: number) => {
    selectedMonth.value = month;
    selectedDay.value = day;
  };

  return {
    // State
    selectedMonth: readonly(selectedMonth),
    selectedDay: readonly(selectedDay),
    isDatePickerOpen,

    // Computed
    currentDate,
    formattedDate,
    formattedDateInput,
    isToday,

    // Actions
    goToToday,
    toggleDatePicker,
    setDate,
  };
}
