import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

// JWT token lifetime in seconds (7 days)
const JWT_DEFAULT_EXPIRY_SECONDS = 7 * 24 * 60 * 60;

/**
 * AuthModule — Configures JWT, Passport, and registers auth providers.
 * Exports AuthService and JwtModule for use in other modules.
 */
@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'fallback-secret',
      signOptions: {
        expiresIn: JWT_DEFAULT_EXPIRY_SECONDS,
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
