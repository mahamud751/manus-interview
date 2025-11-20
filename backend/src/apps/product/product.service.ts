import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateProductDto, UpdateProductDto } from './product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async getAllProducts() {
    return await this.prisma.product.findMany({
      where: {
        enabled: true,
      },
    });
  }

  async getAllProductsWithDisabled() {
    return await this.prisma.product.findMany();
  }

  async getProductById(id: number) {
    return await this.prisma.product.findUnique({
      where: { id },
    });
  }

  async createProduct(data: CreateProductDto) {
    return await this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        weight: data.weight,
        enabled: data.enabled ?? true,
      },
    });
  }

  async updateProduct(id: number, data: UpdateProductDto) {
    return await this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async deleteProduct(id: number) {
    return await this.prisma.product.delete({
      where: { id },
    });
  }
}
