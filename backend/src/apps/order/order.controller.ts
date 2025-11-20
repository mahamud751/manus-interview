import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { PublicRoute } from 'src/decorators/public-route.decorator';
import { CreateOrderDto } from './order.dto';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  @PublicRoute()
  async getAllOrders() {
    return await this.orderService.getAllOrders();
  }

  @Get(':id')
  @PublicRoute()
  async getOrderById(@Param('id', ParseIntPipe) id: number) {
    return await this.orderService.getOrderById(id);
  }

  @Post()
  @PublicRoute()
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    return await this.orderService.createOrder(createOrderDto);
  }
}
