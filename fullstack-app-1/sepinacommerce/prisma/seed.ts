import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@sepinacommerce.com' },
        update: {},
        create: {
            email: 'admin@sepinacommerce.com',
            password: adminPassword,
            firstName: 'Admin',
            lastName: 'User',
            emailVerified: true,
            emailVerifiedAt: new Date(),
        },
    });

    console.log('✅ Admin user created:', admin.email);

    // Create demo vendor
    const vendorPassword = await bcrypt.hash('vendor123', 12);
    const vendor = await prisma.user.upsert({
        where: { email: 'vendor@example.com' },
        update: {},
        create: {
            email: 'vendor@example.com',
            password: vendorPassword,
            firstName: 'Demo',
            lastName: 'Vendor',
            emailVerified: true,
            emailVerifiedAt: new Date(),
        },
    });

    console.log('✅ Demo vendor created:', vendor.email);

    // Create demo store
    const store = await prisma.store.upsert({
        where: { slug: 'demo-store' },
        update: {},
        create: {
            name: 'Demo Store',
            slug: 'demo-store',
            description: 'Una tienda de demostración para mostrar las capacidades de SepinaCommerce',
            ownerId: vendor.id,
            currency: 'EUR',
            languages: ['es', 'en'],
            isActive: true,
            isVerified: true,
        },
    });

    console.log('✅ Demo store created:', store.name);

    // Create store role for vendor
    await prisma.storeRole.upsert({
        where: {
            userId_storeId: {
                userId: vendor.id,
                storeId: store.id,
            },
        },
        update: {},
        create: {
            userId: vendor.id,
            storeId: store.id,
            role: 'OWNER',
        },
    });

    // Create demo category
    const category = await prisma.category.upsert({
        where: {
            storeId_slug: {
                storeId: store.id,
                slug: 'electronica',
            },
        },
        update: {},
        create: {
            name: 'Electrónica',
            slug: 'electronica',
            description: 'Productos electrónicos y tecnología',
            storeId: store.id,
            isActive: true,
        },
    });

    console.log('✅ Demo category created:', category.name);

    // Create demo products
    const products = [
        {
            name: 'Smartphone Samsung Galaxy S24',
            slug: 'smartphone-samsung-galaxy-s24',
            description: 'El último smartphone de Samsung con tecnología de vanguardia',
            shortDescription: 'Smartphone premium con cámara profesional',
            sku: 'SAMSUNG-S24-001',
            images: ['https://via.placeholder.com/400x400/007bff/ffffff?text=Samsung+S24'],
            tags: ['smartphone', 'samsung', 'android', 'premium'],
            storeId: store.id,
            categoryId: category.id,
            isActive: true,
            trackInventory: true,
        },
        {
            name: 'Auriculares Sony WH-1000XM5',
            slug: 'auriculares-sony-wh-1000xm5',
            description: 'Auriculares inalámbricos con cancelación de ruido líder en la industria',
            shortDescription: 'Auriculares premium con cancelación de ruido',
            sku: 'SONY-WH1000XM5-001',
            images: ['https://via.placeholder.com/400x400/28a745/ffffff?text=Sony+WH-1000XM5'],
            tags: ['auriculares', 'sony', 'inalambricos', 'cancelacion-ruido'],
            storeId: store.id,
            categoryId: category.id,
            isActive: true,
            trackInventory: true,
        },
        {
            name: 'Portátil MacBook Pro M3',
            slug: 'portatil-macbook-pro-m3',
            description: 'Portátil profesional de Apple con chip M3 para máximo rendimiento',
            shortDescription: 'Portátil profesional con chip M3',
            sku: 'APPLE-MBP-M3-001',
            images: ['https://via.placeholder.com/400x400/6c757d/ffffff?text=MacBook+Pro+M3'],
            tags: ['portatil', 'apple', 'macbook', 'profesional'],
            storeId: store.id,
            categoryId: category.id,
            isActive: true,
            trackInventory: true,
        },
    ];

    for (const productData of products) {
        const product = await prisma.product.upsert({
            where: {
                storeId_slug: {
                    storeId: productData.storeId,
                    slug: productData.slug,
                },
            },
            update: {},
            create: productData,
        });

        // Create product price
        await prisma.productPrice.upsert({
            where: {
                productId_variantId_currency: {
                    productId: product.id,
                    variantId: null,
                    currency: 'EUR',
                },
            },
            update: {},
            create: {
                productId: product.id,
                currency: 'EUR',
                amount: Math.floor(Math.random() * 500) + 100, // Random price between 100-600 EUR
            },
        });

        // Create inventory
        await prisma.inventory.upsert({
            where: {
                productId_variantId: {
                    productId: product.id,
                    variantId: null,
                },
            },
            update: {},
            create: {
                productId: product.id,
                quantity: Math.floor(Math.random() * 50) + 10, // Random stock between 10-60
            },
        });

        console.log('✅ Product created:', product.name);
    }

    // Create feature flags for demo store
    const featureFlags = [
        { feature: 'blog', enabled: true },
        { feature: 'reviews', enabled: true },
        { feature: 'guest_checkout', enabled: true },
        { feature: 'social_login', enabled: true },
    ];

    for (const flag of featureFlags) {
        await prisma.storeFeatureFlag.upsert({
            where: {
                storeId_feature: {
                    storeId: store.id,
                    feature: flag.feature,
                },
            },
            update: {},
            create: {
                storeId: store.id,
                feature: flag.feature,
                enabled: flag.enabled,
            },
        });
    }

    console.log('✅ Feature flags created');

    // Create demo blog post
    const blogPost = await prisma.blogPost.upsert({
        where: {
            storeId_slug: {
                storeId: store.id,
                slug: 'bienvenidos-a-nuestra-tienda',
            },
        },
        update: {},
        create: {
            title: '¡Bienvenidos a nuestra tienda!',
            slug: 'bienvenidos-a-nuestra-tienda',
            excerpt: 'Descubre los mejores productos de tecnología en nuestra nueva tienda online.',
            content: `
# ¡Bienvenidos a nuestra tienda!

Estamos emocionados de presentarles nuestra nueva tienda online donde podrán encontrar los mejores productos de tecnología.

## ¿Qué ofrecemos?

- **Smartphones** de las mejores marcas
- **Auriculares** con cancelación de ruido
- **Portátiles** para trabajo y gaming
- **Accesorios** para todos tus dispositivos

## Envío gratuito

Todos nuestros productos incluyen envío gratuito a toda España.

¡Gracias por confiar en nosotros!
      `,
            storeId: store.id,
            authorId: vendor.id,
            isPublished: true,
            publishedAt: new Date(),
            tags: ['bienvenida', 'tecnologia', 'novedades'],
        },
    });

    console.log('✅ Blog post created:', blogPost.title);

    // Create demo page
    const page = await prisma.page.upsert({
        where: {
            storeId_slug: {
                storeId: store.id,
                slug: 'sobre-nosotros',
            },
        },
        update: {},
        create: {
            title: 'Sobre Nosotros',
            slug: 'sobre-nosotros',
            content: `
# Sobre Nosotros

Somos una empresa especializada en tecnología con más de 10 años de experiencia en el sector.

## Nuestra misión

Proporcionar productos de tecnología de la más alta calidad a precios competitivos.

## Contacto

- Email: info@demostore.com
- Teléfono: +34 900 123 456
- Dirección: Calle Tecnología 123, Madrid, España
      `,
            storeId: store.id,
            isPublished: true,
        },
    });

    console.log('✅ Page created:', page.title);

    console.log('🎉 Database seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Error during seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
