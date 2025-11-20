import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import {
  CreatePromotionDto,
  UpdatePromotionDto,
  CreatePromotionSlabDto,
} from './promotion.dto';

@Injectable()
export class PromotionService {
  constructor(private prisma: PrismaService) {}

  async getAllPromotions() {
    return await this.prisma.promotion.findMany({
      where: {
        enabled: true,
      },
      include: {
        slabs: true,
      },
    });
  }

  async getAllPromotionsWithDisabled() {
    return await this.prisma.promotion.findMany({
      include: {
        slabs: true,
      },
    });
  }

  async getPromotionById(id: number) {
    return await this.prisma.promotion.findUnique({
      where: { id },
      include: {
        slabs: true,
      },
    });
  }

  async createPromotion(data: CreatePromotionDto) {
    return await this.prisma.promotion.create({
      data: {
        title: data.title,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        type: data.type,
        percentage: data.percentage,
        fixedAmount: data.fixedAmount,
        enabled: data.enabled ?? true,
      },
    });
  }

  async updatePromotion(id: number, data: UpdatePromotionDto) {
    return await this.prisma.promotion.update({
      where: { id },
      data,
    });
  }

  async deletePromotion(id: number) {
    return await this.prisma.promotion.delete({
      where: { id },
    });
  }

  // Promotion slabs methods
  async getPromotionSlabs(promotionId: number) {
    return await this.prisma.promotionSlab.findMany({
      where: { promotionId },
    });
  }

  async createPromotionSlab(data: CreatePromotionSlabDto) {
    return await this.prisma.promotionSlab.create({
      data,
    });
  }

  async deletePromotionSlab(id: number) {
    return await this.prisma.promotionSlab.delete({
      where: { id },
    });
  }
}
