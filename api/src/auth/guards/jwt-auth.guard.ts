import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * JwtAuthGuard — Route guard that requires a valid JWT Bearer token.
 * Apply via `@UseGuards(JwtAuthGuard)` on controllers or individual routes.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
