import { ref, computed } from 'vue';
import { ServiceFactory } from '../factories/ServiceFactory';
import type { PaginationResult } from '../interfaces';

export function usePagination<T>() {
  const paginationService = ServiceFactory.getPaginationService();

  const currentPage = ref(1);
  const pageSize = ref(12);

  const paginate = (items: T[]): PaginationResult<T> => {
    return paginationService.paginate(items, currentPage.value, pageSize.value);
  };

  const totalPages = computed(() => (totalItems: number) => {
    return paginationService.calculateTotalPages(totalItems, pageSize.value);
  });

  const setCurrentPage = (page: number): void => {
    currentPage.value = Math.max(1, page);
  };

  const setPageSize = (size: number): void => {
    pageSize.value = Math.max(1, size);
    currentPage.value = 1; // Reset to first page when page size changes
  };

  const nextPage = (maxPages: number): void => {
    if (currentPage.value < maxPages) {
      currentPage.value += 1;
    }
  };

  const previousPage = (): void => {
    if (currentPage.value > 1) {
      currentPage.value -= 1;
    }
  };

  const goToFirstPage = (): void => {
    currentPage.value = 1;
  };

  const goToLastPage = (maxPages: number): void => {
    currentPage.value = maxPages;
  };

  return {
    // State
    currentPage,
    pageSize,

    // Computed
    totalPages,

    // Actions
    paginate,
    setCurrentPage,
    setPageSize,
    nextPage,
    previousPage,
    goToFirstPage,
    goToLastPage,
  };
}
