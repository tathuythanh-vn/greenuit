import { Module } from '@nestjs/common';
import { CampaignController } from './campaign.controller.js';
import { CampaignService } from './campaign.service.js';

/**
 * CampaignModule — Registers the campaign controller and service.
 * PrismaService is globally available and doesn't need to be imported.
 */
@Module({
  controllers: [CampaignController],
  providers: [CampaignService],
  exports: [CampaignService],
})
export class CampaignModule {}
