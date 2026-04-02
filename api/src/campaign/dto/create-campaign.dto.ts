import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

/**
 * CreateCampaignDto — Validates payload for creating a new campaign.
 */
export class CreateCampaignDto {
  /** Display name */
  @IsString()
  @IsNotEmpty()
  name: string;

  /** Optional description */
  @IsOptional()
  @IsString()
  description?: string;

  /** Campaign start time as Unix timestamp (seconds) */
  @IsInt()
  @Min(0)
  startTime: number;

  /** Campaign end time as Unix timestamp (seconds) */
  @IsInt()
  @Min(0)
  endTime: number;

  /** Parent location UUID */
  @IsUUID()
  locationUuid: string;

  /** Reward points for check-in */
  @IsOptional()
  @IsInt()
  @Min(0)
  rewardPoints?: number;

  /** Optional QR token (usually generated server-side) */
  @IsOptional()
  @IsString()
  qrCodeToken?: string;
}
