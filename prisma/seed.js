const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Criar categoria base
  const category = await prisma.category.upsert({
    where: { slug: 'conjuntos' },
    update: {},
    create: {
      name: 'Conjuntos',
      slug: 'conjuntos',
    },
  });

  const products = [
    {
      name: 'Conjunto Lilás',
      slug: 'conjunto-lilas',
      price: 237.41,
      imageUrl: '/assets/images/products/conjunto-lilas.jpeg',
      badge: 'Lançamento',
      isNew: true,
      categoryId: category.id,
    },
    {
      name: 'Conjunto Plus Size 2',
      slug: 'conjunto-plus-size-2',
      price: 132.91,
      imageUrl: '/assets/images/products/plussize2.jpeg',
      badge: 'Lançamento',
      isNew: true,
      categoryId: category.id,
    },
    {
      name: 'Conjunto Rosa',
      slug: 'conjunto-rosa',
      price: 237.41,
      imageUrl: '/assets/images/products/conjunto-rosa.jpeg',
      badge: 'Lançamento',
      isNew: true,
      categoryId: category.id,
    },
    {
      name: 'Conjunto Verde',
      slug: 'conjunto-verde',
      price: 227.91,
      imageUrl: '/assets/images/products/conjunto-verde.jpeg',
      badge: 'Lançamento',
      isNew: true,
      categoryId: category.id,
    },
    {
      name: 'Conjunto Plus Size 1',
      slug: 'conjunto-plus-size-1',
      price: 236.55,
      imageUrl: '/assets/images/products/plussize1.jpeg',
      categoryId: category.id,
    },
    {
      name: 'Conjunto Bege',
      slug: 'conjunto-bege',
      price: 151.05,
      imageUrl: '/assets/images/products/conjunto-bege.jpeg',
      categoryId: category.id,
    },
    {
      name: 'Conjunto Vermelho',
      slug: 'conjunto-vermelho',
      price: 237.41,
      imageUrl: '/assets/images/products/conjunto-vermelho.jpeg',
      categoryId: category.id,
    },
    {
      name: 'Conjunto Tricolor',
      slug: 'conjunto-tricolor',
      price: 322.91,
      imageUrl: '/assets/images/products/conjunto-tricolor.jpeg',
      categoryId: category.id,
    }
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 1. Limpar pedidos antigos para garantir um seed limpo
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});

  // 2. Criar clientes de demonstração (Usuários normais)
  const user1 = await prisma.user.upsert({
    where: { email: 'mariana.costa@example.com' },
    update: {},
    create: {
      name: 'Mariana Costa',
      email: 'mariana.costa@example.com',
      role: 'USER',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'carlos.mendes@example.com' },
    update: {},
    create: {
      name: 'Carlos Mendes',
      email: 'carlos.mendes@example.com',
      role: 'USER',
    },
  });

  // 3. Buscar produtos para vincular aos pedidos
  const productLilas = await prisma.product.findUnique({ where: { slug: 'conjunto-lilas' } });
  const productPlus2 = await prisma.product.findUnique({ where: { slug: 'conjunto-plus-size-2' } });
  const productVerde = await prisma.product.findUnique({ where: { slug: 'conjunto-verde' } });
  const productBege = await prisma.product.findUnique({ where: { slug: 'conjunto-bege' } });

  // 4. Criar compras de exemplo (Pedidos e Itens do Pedido)
  
  // Pedido 1: Mariana Costa - Pendente (PIX)
  if (productLilas) {
    await prisma.order.create({
      data: {
        userId: user1.id,
        status: 'PENDING',
        total: 474.82,
        shippingAddressId: 'mock-address-1',
        paymentMethod: 'PIX',
        items: {
          create: {
            productId: productLilas.id,
            quantity: 2,
            unitPrice: 237.41,
          }
        }
      }
    });
  }

  // Pedido 2: Mariana Costa - Entregue (Cartão)
  if (productPlus2) {
    await prisma.order.create({
      data: {
        userId: user1.id,
        status: 'DELIVERED',
        total: 132.91,
        shippingAddressId: 'mock-address-2',
        paymentMethod: 'Cartão de Crédito',
        items: {
          create: {
            productId: productPlus2.id,
            quantity: 1,
            unitPrice: 132.91,
          }
        }
      }
    });
  }

  // Pedido 3: Carlos Mendes - Enviado (PIX)
  if (productVerde && productBege) {
    await prisma.order.create({
      data: {
        userId: user2.id,
        status: 'SHIPPED',
        total: 378.96,
        shippingAddressId: 'mock-address-3',
        paymentMethod: 'PIX',
        items: {
          create: [
            {
              productId: productVerde.id,
              quantity: 1,
              unitPrice: 227.91,
            },
            {
              productId: productBege.id,
              quantity: 1,
              unitPrice: 151.05,
            }
          ]
        }
      }
    });
  }

  console.log('Seed completo: Categoria, Produtos, Clientes e Pedidos de demonstração inseridos.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
