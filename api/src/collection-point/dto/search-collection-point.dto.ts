import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { EventStatus } from '../../../generated/prisma/client.js';

/**
 * SearchCollectionPointDto — Validates body payload for searching collection points.
 * Extends PaginationQueryDto to include pagination alongside search fields.
 */
export class SearchCollectionPointDto extends PaginationQueryDto {
  /** Filter by name (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  name?: string;

  /** Filter by description (case-insensitive partial match) */
  @IsOptional()
  @IsString()
  description?: string;

  /** Filter by parent location UUID */
  @IsOptional()
  @IsUUID()
  locationUuid?: string;

  @IsOptional()
  startTime?: string;

  @IsOptional()
  endTime?: string;

  /** Filter by status */
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;
}
