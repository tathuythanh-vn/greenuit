import { Module } from '@nestjs/common';
import { CollectionPointController } from './collection-point.controller.js';
import { CollectionPointService } from './collection-point.service.js';

/**
 * CollectionPointModule — Registers the collection point controller and service.
 * PrismaService is globally available and doesn't need to be imported.
 */
@Module({
  controllers: [CollectionPointController],
  providers: [CollectionPointService],
  exports: [CollectionPointService],
})
export class CollectionPointModule {}
