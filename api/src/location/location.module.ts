import { Module } from '@nestjs/common';
import { LocationController } from './location.controller.js';
import { LocationService } from './location.service.js';

/**
 * LocationModule — Registers the location controller and service.
 * PrismaService is globally available and doesn't need to be imported.
 */
@Module({
  controllers: [LocationController],
  providers: [LocationService],
  exports: [LocationService],
})
export class LocationModule {}
