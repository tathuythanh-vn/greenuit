import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

/**
 * SearchTrashCategoryDto — Validates body payload for searching trash categories.
 * Extends PaginationQueryDto to include pagination alongside search fields.
 */
export class SearchTrashCategoryDto extends PaginationQueryDto {
  /** Filter by name (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  name?: string;

  /** Filter by description (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  description?: string;
}
