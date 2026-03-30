import { PaginatedResponse } from '../interfaces/paginated-response.interface.js';

/**
 * Build a standardised paginated response object from raw query results.
 * @returns PaginatedResponse<T> with computed total_page, page, page_size, total_item, and items.
 */
export function buildPaginatedResponse<T>(
  items: T[],
  totalItem: number,
  page: number,
  pageSize: number,
): PaginatedResponse<T> {
  // Compute total pages (at least 1 even when empty)
  const totalPage = Math.max(1, Math.ceil(totalItem / pageSize));

  return {
    total_page: totalPage,
    page,
    page_size: pageSize,
    total_item: totalItem,
    items,
  };
}
