import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

/**
 * CreateTrashCategoryDto — Validates payload for creating a new trash category.
 */
export class CreateTrashCategoryDto {
  /** Display name */
  @IsString()
  @IsNotEmpty()
  name: string;

  /** Optional description */
  @IsOptional()
  @IsString()
  description?: string;
}
