import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();
async function main() {
  // Create or update roles
  const rolesData = [
    {
      id: 1,
      role: 'SUPER_ADMIN',
      context: 'MT',
    },
    {
      id: 2,
      role: 'ADMIN',
      context: 'MT',
    },
    {
      id: 3,
      role: 'MANAGER',
      context: 'MT',
    },
    {
      id: 4,
      role: 'DEVELOPER',
      context: 'MT',
    },
    {
      id: 5,
      role: 'ADMIN',
      context: 'CLIENT',
    },
    {
      id: 6,
      role: 'USER',
      context: 'CLIENT',
    },
  ];

  for (const roleData of rolesData) {
    await prisma.roles.upsert({
      where: { id: roleData.id },
      update: {},
      create: roleData,
    });
  }

  const passwordHashed = await argon2.hash('123456');

  const abir = await prisma.users.upsert({
    where: { email: 'abir@manush.tech' },
    update: {},
    create: {
      uid: 'MANUSH-123987',
      email: 'abir@manush.tech',
      phone: '01711355057',
      name: 'Abir Rahman',
      password: passwordHashed,
      userWeight: 10,
      roleId: 1,
      isMfaEnabled: false,
      isPasswordValid: true,
      isPasswordResetRequired: false,
      lastPasswordResetDate: new Date(),
    },
  });

  // Clear existing data in correct order to respect foreign key constraints
  // Delete order items first (references products and orders)
  await prisma.orderItem.deleteMany({});
  // Delete orders (references users)
  await prisma.order.deleteMany({});
  // Delete products
  await prisma.product.deleteMany({});
  // Delete promotion slabs (references promotions)
  await prisma.promotionSlab.deleteMany({});
  // Delete promotions
  await prisma.promotion.deleteMany({});

  // Create sample products
  const products = await prisma.product.createMany({
    data: [
      {
        name: 'Milk Powder',
        description: 'High quality milk powder',
        price: 500,
        weight: 500, // 500gm
        enabled: true,
      },
      {
        name: 'Rice',
        description: 'Premium quality rice',
        price: 80,
        weight: 1000, // 1kg
        enabled: true,
      },
      {
        name: 'Sugar',
        description: 'Refined sugar',
        price: 60,
        weight: 1000, // 1kg
        enabled: true,
      },
      {
        name: 'Oil',
        description: 'Cooking oil',
        price: 120,
        weight: 1000, // 1L
        enabled: true,
      },
    ],
  });

  // Create sample promotions
  const percentagePromotion = await prisma.promotion.create({
    data: {
      title: 'Summer Sale',
      description: '10% off on all products',
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 30)),
      type: 'PERCENTAGE',
      percentage: 10, // 10% discount
      enabled: true,
    },
  });

  const fixedPromotion = await prisma.promotion.create({
    data: {
      title: 'Fixed Discount',
      description: 'Tk 50 off on orders over Tk 1000',
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 30)),
      type: 'FIXED',
      fixedAmount: 50, // 50 Tk discount
      enabled: true,
    },
  });

  // Create a weighted promotion with slabs
  const weightedPromotion = await prisma.promotion.create({
    data: {
      title: 'Weight Based Discount',
      description: 'Discount based on product weight',
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 30)),
      type: 'WEIGHTED',
      enabled: true,
      slabs: {
        create: [
          {
            minWeight: 0,
            maxWeight: 1000,
            discount: 2, // 2 tk per 500gm
          },
          {
            minWeight: 1001,
            maxWeight: 3000,
            discount: 5, // 5 tk per 500gm
          },
          {
            minWeight: 3001,
            maxWeight: 10000,
            discount: 10, // 10 tk per 500gm
          },
        ],
      },
    },
  });

  console.log({
    abir,
    products,
    percentagePromotion,
    fixedPromotion,
    weightedPromotion,
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
