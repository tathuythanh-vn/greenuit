import { IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

/**
 * SearchUserDto — Validates body payload for searching users.
 * Extends PaginationQueryDto to include pagination alongside search fields.
 */
export class SearchUserDto extends PaginationQueryDto {
  /** Filter by email (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  email?: string;

  /** Filter by name (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  name?: string;

  /** Filter by role UUID */
  @IsOptional()
  @IsUUID()
  roleUuid?: string;
}
