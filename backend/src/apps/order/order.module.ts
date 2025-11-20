import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { SharedModule } from 'src/modules/shared.module';

@Module({
  imports: [PrismaModule, SharedModule],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
