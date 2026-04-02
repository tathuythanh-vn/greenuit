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
 * UpdateCampaignDto — Validates payload for updating an existing campaign.
 */
export class UpdateCampaignDto {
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

  /** Updated parent location UUID */
  @IsOptional()
  @IsUUID()
  locationUuid?: string;

  /** Updated reward points */
  @IsOptional()
  @IsInt()
  @Min(0)
  rewardPoints?: number;

  /** Updated status */
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;

  /** Updated QR token */
  @IsOptional()
  @IsString()
  qrCodeToken?: string;
}
