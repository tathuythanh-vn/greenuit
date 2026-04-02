import { IsOptional, IsString } from 'class-validator';

/**
 * UpdateTrashCategoryDto — Validates payload for updating an existing trash category.
 */
export class UpdateTrashCategoryDto {
  /** Updated display name */
  @IsOptional()
  @IsString()
  name?: string;

  /** Updated description */
  @IsOptional()
  @IsString()
  description?: string;
}
