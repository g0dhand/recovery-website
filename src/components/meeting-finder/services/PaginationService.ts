import type { IPaginationService, PaginationResult } from '../interfaces';

export class PaginationService implements IPaginationService {
  paginate<T>(items: T[], page: number, pageSize: number): PaginationResult<T> {
    const totalItems = items.length;
    const totalPages = this.calculateTotalPages(totalItems, pageSize);
    const currentPage = Math.max(1, Math.min(page, totalPages));

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    const paginatedItems = items.slice(startIndex, endIndex);

    return {
      items: paginatedItems,
      currentPage,
      totalPages,
      totalItems,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    };
  }

  calculateTotalPages(totalItems: number, pageSize: number): number {
    return Math.ceil(totalItems / pageSize);
  }
}
