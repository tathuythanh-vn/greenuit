import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LocationModule } from './location/location.module.js';
import { UserModule } from './user/user.module.js';
import { CollectionPointModule } from './collection-point/collection-point.module.js';
import { CampaignModule } from './campaign/campaign.module.js';
import { TrashCategoryModule } from './trash-category/trash-category.module.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    LocationModule,
    UserModule,
    CollectionPointModule,
    CampaignModule,
    TrashCategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
