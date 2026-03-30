import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service.js';

/** Shape of the decoded JWT payload stored in the token. */
export interface JwtPayload {
  /** User UUID (subject claim) */
  sub: string;
  /** User email address */
  email: string;
}

/**
 * JwtStrategy — Passport strategy that validates JWT Bearer tokens.
 * Extracts the token from the Authorization header, verifies it,
 * and attaches the user object to the request.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'fallback-secret',
    });
  }

  /**
   * Validate the decoded JWT payload and return the user context.
   * Called automatically by Passport after token verification succeeds.
   * @returns Sanitised user object attached to `req.user`.
   */
  async validate(payload: JwtPayload) {
    // Look up user by UUID from the token subject claim
    const user = await this.prisma.user.findUnique({
      where: { uuid: payload.sub },
      include: { role: true },
    });

    // Reject if user not found or soft-deleted
    if (!user || user.deletedAt) {
      throw new UnauthorizedException('User not found or deactivated');
    }

    return {
      uuid: user.uuid,
      email: user.email,
      name: user.name,
      role: user.role.name,
    };
  }
}
