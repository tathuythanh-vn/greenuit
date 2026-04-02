import { IsOptional, IsString, IsUUID } from 'class-validator';

/**
 * UpdateUserDto — Validates payload for updating an existing user.
 * Password updates are intentionally excluded (handled via a dedicated flow).
 */
export class UpdateUserDto {
  /** Updated display name */
  @IsOptional()
  @IsString()
  name?: string;

  /** Updated avatar URL */
  @IsOptional()
  @IsString()
  avatar?: string;

  /** Updated role UUID */
  @IsOptional()
  @IsUUID()
  roleUuid?: string;
}
