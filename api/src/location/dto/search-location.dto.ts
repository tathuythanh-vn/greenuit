import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

/**
 * SearchLocationDto — Validates body payload for searching locations.
 * Extends PaginationQueryDto to include pagination alongside search fields.
 * All search fields are optional and combined with AND logic.
 */
export class SearchLocationDto extends PaginationQueryDto {
  /** Filter by location name (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  name?: string;

  /** Filter by location description (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  description?: string;

  /** Filter by address (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  address?: string;
}
