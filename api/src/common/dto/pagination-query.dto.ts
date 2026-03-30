import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

// Default number of items per page
const DEFAULT_PAGE = 1;

// Default page size when not specified by the client
const DEFAULT_PAGE_SIZE = 20;

/**
 * PaginationQueryDto — Reusable query parameter DTO for paginated list endpoints.
 * Provides sensible defaults (page = 1, page_size = 20).
 */
export class PaginationQueryDto {
  /** Current page number (1-indexed) */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = DEFAULT_PAGE;

  /** Number of items per page */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page_size: number = DEFAULT_PAGE_SIZE;
}
