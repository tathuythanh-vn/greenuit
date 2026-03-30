import { IsEnum, IsOptional, IsString } from 'class-validator';
import { EventStatus } from '../../../generated/prisma/client.js';

/**
 * UpdateLocationDto — Validates payload for updating a location.
 * Name and description can be modified by admin or creator.
 * Status can only be changed by admin (enforced at service level).
 */
export class UpdateLocationDto {
  /** Updated display name */
  @IsString()
  name: string;

  /** Updated description */
  @IsOptional()
  @IsString()
  description?: string;

  /** Updated status — only admin may change this field */
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;
}
