/**
 * PaginatedResponse — Generic paginated list format used across all entity list endpoints.
 * Returned as the `data` field inside `BaseResponse<PaginatedResponse<T>>`.
 */
export interface PaginatedResponse<T> {
  total_page: number;
  page: number;
  page_size: number;
  total_item: number;
  items: T[];
}
