import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateOrderDto } from './order.dto';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async getAllOrders() {
    return await this.prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true,
            promotion: true,
          },
        },
        user: true,
      },
    });
  }

  async getOrderById(id: number) {
    return await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
            promotion: true,
          },
        },
        user: true,
      },
    });
  }

  async createOrder(data: CreateOrderDto) {
    // Calculate totals
    let subtotal = 0;
    let totalDiscount = 0;

    // Calculate item prices and discounts
    const orderItems = await Promise.all(
      data.items.map(async (item) => {
        const product = await this.prisma.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new Error(`Product with id ${item.productId} not found`);
        }

        const itemTotal = item.unitPrice * item.quantity;
        subtotal += itemTotal;

        // Calculate discount based on promotion
        let discount = 0;
        if (item.promotionId) {
          const promotion = await this.prisma.promotion.findUnique({
            where: { id: item.promotionId },
            include: { slabs: true },
          });

          if (promotion && promotion.enabled) {
            // Check if promotion is active
            const now = new Date();
            if (now >= promotion.startDate && now <= promotion.endDate) {
              switch (promotion.type) {
                case 'PERCENTAGE':
                  // Use the percentage from the promotion
                  const percentage = promotion.percentage || 0;
                  discount = itemTotal * (percentage / 100);
                  break;
                case 'FIXED':
                  // Use the fixed amount from the promotion
                  const fixedAmount = promotion.fixedAmount || 0;
                  discount = fixedAmount;
                  break;
                case 'WEIGHTED':
                  // Calculate weighted discount based on slabs
                  const totalWeight = product.weight * item.quantity;
                  const applicableSlab = promotion.slabs.find(
                    (slab) =>
                      totalWeight >= slab.minWeight &&
                      totalWeight <= slab.maxWeight,
                  );
                  if (applicableSlab) {
                    // Calculate discount per 500gm unit
                    const unitWeight = 500; // Standard unit is 500gm
                    const units = Math.floor(totalWeight / unitWeight);
                    // Discount per unit weight * number of units
                    discount = applicableSlab.discount * units;
                  }
                  break;
              }
            }
          }
        }

        totalDiscount += discount;

        return {
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discount: discount,
          promotionId: item.promotionId,
        };
      }),
    );

    const grandTotal = subtotal - totalDiscount;

    return await this.prisma.order.create({
      data: {
        userId: data.userId,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        subtotal,
        totalDiscount,
        grandTotal,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
            promotion: true,
          },
        },
        user: true,
      },
    });
  }
}
