import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

/**
 * AppController — Provides system-level endpoints (health check).
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * Return the current health status of the API.
   * @returns Object with status and uptime in seconds.
   */
  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }
}
