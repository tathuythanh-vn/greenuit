import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

/**
 * CreateLocationDto — Validates payload for creating a new location.
 */
export class CreateLocationDto {
  /** Display name for the location */
  @IsString()
  @IsNotEmpty()
  name: string;

  /** Optional description providing extra details about the location */
  @IsOptional()
  @IsString()
  description?: string;

  /** Full street address */
  @IsString()
  @IsNotEmpty()
  address: string;

  /** Geographic latitude in decimal degrees */
  @IsNumber()
  latitude: number;

  /** Geographic longitude in decimal degrees */
  @IsNumber()
  longitude: number;
}
