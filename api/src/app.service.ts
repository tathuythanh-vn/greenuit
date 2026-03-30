import { Injectable } from '@nestjs/common';

/**
 * AppService — Provides system-level business logic (health check).
 */
@Injectable()
export class AppService {
  /**
   * Build the health check response payload.
   * @returns Object with status string and uptime in seconds.
   */
  getHealth() {
    return {
      status: 'ok',
      uptime: process.uptime(),
    };
  }
}
