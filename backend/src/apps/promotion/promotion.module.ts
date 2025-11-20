import { Module } from '@nestjs/common';
import { PromotionController } from './promotion.controller';
import { PromotionService } from './promotion.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { SharedModule } from 'src/modules/shared.module';

@Module({
  imports: [PrismaModule, SharedModule],
  controllers: [PromotionController],
  providers: [PromotionService],
  exports: [PromotionService],
})
export class PromotionModule {}
