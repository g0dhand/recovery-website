import { format } from 'date-fns';
import { ref, computed, readonly } from 'vue';

/**
 * Composable for year-agnostic date selection
 * Single Responsibility: Manages month/day selection and date formatting
 */
export function useDateSelection() {
  // Internal state - only month and day matter
  // Note: CSV uses 1-based months, so we add 1 to JavaScript's 0-based getMonth()
  const selectedMonth = ref<number>(new Date().getMonth() + 1);
  const selectedDay = ref<number>(new Date().getDate());
  const isDatePickerOpen = ref<boolean>(false);

  // Computed display date (always current year)
  const currentDate = computed(() => {
    const currentYear = new Date().getFullYear();
    // Convert back to 0-based month for Date constructor
    return new Date(currentYear, selectedMonth.value - 1, selectedDay.value);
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
        const month = parseInt(parts[1], 10); // Keep as 1-based for CSV compatibility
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
      today.getMonth() + 1 === selectedMonth.value && // Convert to 1-based for comparison
      today.getDate() === selectedDay.value
    );
  });

  // Actions
  const goToToday = () => {
    const today = new Date();
    selectedMonth.value = today.getMonth() + 1; // Convert to 1-based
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
