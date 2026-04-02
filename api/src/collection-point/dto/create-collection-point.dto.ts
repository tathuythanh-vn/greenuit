import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

/**
 * CreateCollectionPointDto — Validates payload for creating a new collection point.
 */
export class CreateCollectionPointDto {
  /** Parent location UUID */
  @IsUUID()
  locationUuid: string;

  /** Display name */
  @IsString()
  @IsNotEmpty()
  name: string;

  /** Optional description */
  @IsOptional()
  @IsString()
  description?: string;

  /** Start time as Unix timestamp (seconds) */
  @IsInt()
  @Min(0)
  startTime: number;

  /** End time as Unix timestamp (seconds) */
  @IsInt()
  @Min(0)
  endTime: number;
}
