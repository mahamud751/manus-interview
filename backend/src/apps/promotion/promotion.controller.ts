import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { PublicRoute } from 'src/decorators/public-route.decorator';
import {
  CreatePromotionDto,
  UpdatePromotionDto,
  CreatePromotionSlabDto,
} from './promotion.dto';

@Controller('promotions')
export class PromotionController {
  constructor(private readonly promotionService: PromotionService) {}

  @Get()
  @PublicRoute()
  async getAllPromotions() {
    return await this.promotionService.getAllPromotions();
  }

  @Get('all')
  @PublicRoute()
  async getAllPromotionsWithDisabled() {
    return await this.promotionService.getAllPromotionsWithDisabled();
  }

  @Get(':id')
  @PublicRoute()
  async getPromotionById(@Param('id', ParseIntPipe) id: number) {
    return await this.promotionService.getPromotionById(id);
  }

  @Post()
  @PublicRoute()
  async createPromotion(@Body() createPromotionDto: CreatePromotionDto) {
    return await this.promotionService.createPromotion(createPromotionDto);
  }

  @Put(':id')
  @PublicRoute()
  async updatePromotion(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePromotionDto: UpdatePromotionDto,
  ) {
    return await this.promotionService.updatePromotion(id, updatePromotionDto);
  }

  @Delete(':id')
  @PublicRoute()
  async deletePromotion(@Param('id', ParseIntPipe) id: number) {
    return await this.promotionService.deletePromotion(id);
  }

  // Promotion slabs endpoints
  @Get(':id/slabs')
  @PublicRoute()
  async getPromotionSlabs(@Param('id', ParseIntPipe) id: number) {
    return await this.promotionService.getPromotionSlabs(id);
  }

  @Post('slabs')
  @PublicRoute()
  async createPromotionSlab(
    @Body() createPromotionSlabDto: CreatePromotionSlabDto,
  ) {
    return await this.promotionService.createPromotionSlab(
      createPromotionSlabDto,
    );
  }

  @Delete('slabs/:id')
  @PublicRoute()
  async deletePromotionSlab(@Param('id', ParseIntPipe) id: number) {
    return await this.promotionService.deletePromotionSlab(id);
  }
}
