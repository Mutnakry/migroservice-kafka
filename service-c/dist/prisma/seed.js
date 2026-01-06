"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding Product Service database...');
    await prisma.product.deleteMany();
    const product1 = await prisma.product.create({
        data: {
            name: 'Laptop',
            description: 'High-performance laptop with 16GB RAM and 512GB SSD',
            price: 999.99,
            category: 'Electronics',
            stock: 50,
            imageUrl: 'https://example.com/images/laptop.jpg',
        },
    });
    const product2 = await prisma.product.create({
        data: {
            name: 'Mouse',
            description: 'Wireless optical mouse with ergonomic design',
            price: 29.99,
            category: 'Accessories',
            stock: 200,
            imageUrl: 'https://example.com/images/mouse.jpg',
        },
    });
    const product3 = await prisma.product.create({
        data: {
            name: 'Keyboard',
            description: 'Mechanical keyboard with RGB backlighting',
            price: 79.99,
            category: 'Accessories',
            stock: 150,
            imageUrl: 'https://example.com/images/keyboard.jpg',
        },
    });
    const product4 = await prisma.product.create({
        data: {
            name: 'Monitor',
            description: '27-inch 4K UHD monitor with HDR support',
            price: 299.99,
            category: 'Electronics',
            stock: 75,
            imageUrl: 'https://example.com/images/monitor.jpg',
        },
    });
    const product5 = await prisma.product.create({
        data: {
            name: 'Headphones',
            description: 'Wireless noise-cancelling headphones',
            price: 149.99,
            category: 'Audio',
            stock: 100,
            imageUrl: 'https://example.com/images/headphones.jpg',
        },
    });
    const product6 = await prisma.product.create({
        data: {
            name: 'Webcam',
            description: '1080p HD webcam with built-in microphone',
            price: 89.99,
            category: 'Electronics',
            stock: 120,
            imageUrl: 'https://example.com/images/webcam.jpg',
        },
    });
    const product7 = await prisma.product.create({
        data: {
            name: 'USB Cable',
            description: 'USB-C to USB-A cable, 6 feet',
            price: 9.99,
            category: 'Accessories',
            stock: 500,
            imageUrl: 'https://example.com/images/usb-cable.jpg',
        },
    });
    const product8 = await prisma.product.create({
        data: {
            name: 'External Hard Drive',
            description: '1TB portable external hard drive',
            price: 59.99,
            category: 'Storage',
            stock: 80,
            imageUrl: 'https://example.com/images/hard-drive.jpg',
        },
    });
    const product9 = await prisma.product.create({
        data: {
            name: 'Tablet',
            description: '10-inch Android tablet with 64GB storage',
            price: 199.99,
            category: 'Electronics',
            stock: 60,
            imageUrl: 'https://example.com/images/tablet.jpg',
        },
    });
    const product10 = await prisma.product.create({
        data: {
            name: 'Smartphone',
            description: 'Latest smartphone with 128GB storage',
            price: 699.99,
            category: 'Electronics',
            stock: 40,
            imageUrl: 'https://example.com/images/smartphone.jpg',
        },
    });
    const products = [
        product1,
        product2,
        product3,
        product4,
        product5,
        product6,
        product7,
        product8,
        product9,
        product10,
    ];
    console.log(`✅ Created ${products.length} products`);
    console.log('Products with UUIDs:');
    products.forEach((p) => {
        console.log(`  - ${p.name} (ID: ${p.id}, Category: ${p.category})`);
    });
    console.log('\n📋 Product IDs for Order Service:');
    console.log(`  product1.id (Laptop) = "${product1.id}"`);
    console.log(`  product2.id (Mouse) = "${product2.id}"`);
    console.log(`  product3.id (Keyboard) = "${product3.id}"`);
    console.log(`  product4.id (Monitor) = "${product4.id}"`);
    console.log(`  product5.id (Headphones) = "${product5.id}"`);
    console.log(`  product6.id (Webcam) = "${product6.id}"`);
    console.log(`  product7.id (USB Cable) = "${product7.id}"`);
    console.log(`  product8.id (External Hard Drive) = "${product8.id}"`);
    console.log(`  product9.id (Tablet) = "${product9.id}"`);
    console.log(`  product10.id (Smartphone) = "${product10.id}"`);
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map