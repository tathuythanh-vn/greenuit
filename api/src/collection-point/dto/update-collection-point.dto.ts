import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { EventStatus } from '../../../generated/prisma/client.js';

/**
 * UpdateCollectionPointDto — Validates payload for updating a collection point.
 */
export class UpdateCollectionPointDto {
  /** Updated parent location UUID */
  @IsOptional()
  @IsUUID()
  locationUuid?: string;

  /** Updated display name */
  @IsOptional()
  @IsString()
  name?: string;

  /** Updated description */
  @IsOptional()
  @IsString()
  description?: string;

  /** Updated start time as Unix timestamp (seconds) */
  @IsOptional()
  @IsInt()
  @Min(0)
  startTime?: number;

  /** Updated end time as Unix timestamp (seconds) */
  @IsOptional()
  @IsInt()
  @Min(0)
  endTime?: number;

  /** Updated status */
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;
}
