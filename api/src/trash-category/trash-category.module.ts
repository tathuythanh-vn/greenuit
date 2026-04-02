import { Module } from '@nestjs/common';
import { TrashCategoryController } from './trash-category.controller.js';
import { TrashCategoryService } from './trash-category.service.js';

/**
 * TrashCategoryModule — Registers the trash category controller and service.
 * PrismaService is globally available and doesn't need to be imported.
 */
@Module({
  controllers: [TrashCategoryController],
  providers: [TrashCategoryService],
  exports: [TrashCategoryService],
})
export class TrashCategoryModule {}

