import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

/**
 * CreateUserDto — Validates payload for creating a new user (admin use-case).
 * Note: Auth signup/login lives in AuthModule; this module is for user management.
 */
export class CreateUserDto {
  /** User email address (unique) */
  @IsEmail()
  email: string;

  /** Plaintext password to be hashed before persisting */
  @IsString()
  @IsNotEmpty()
  password: string;

  /** Display name */
  @IsString()
  @IsNotEmpty()
  name: string;

  /** Optional avatar URL */
  @IsOptional()
  @IsString()
  avatar?: string;

  /** Role UUID */
  @IsUUID()
  roleUuid: string;
}
