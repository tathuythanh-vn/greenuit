import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * LoginDto — Validates the request body for user login.
 */
export class LoginDto {
  @ApiProperty({ example: 'admin@example.com', description: 'Email address' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'admin' })
  @IsString()
  password: string;
}
