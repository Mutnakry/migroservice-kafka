"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const axios_1 = require("axios");
const prisma = new client_1.PrismaClient();
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:4501';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:4502';
const MANUAL_USER_IDS = process.env.MANUAL_USER_IDS?.split(',') || [];
const MANUAL_PRODUCT_IDS = process.env.MANUAL_PRODUCT_IDS?.split(',') || [];
async function fetchUserIds() {
    if (MANUAL_USER_IDS.length >= 4) {
        console.log(`  ✅ Using ${MANUAL_USER_IDS.length} user IDs from MANUAL_USER_IDS environment variable`);
        return MANUAL_USER_IDS;
    }
    try {
        console.log(`  📡 Fetching users from ${USER_SERVICE_URL}/users...`);
        const response = await axios_1.default.get(`${USER_SERVICE_URL}/users`, {
            timeout: 5000,
        });
        const users = response.data.data || [];
        if (users.length > 0) {
            console.log(`  ✅ Found ${users.length} users`);
            return users.map((user) => user.id);
        }
        throw new Error('No users found');
    }
    catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
            console.warn(`  ⚠️  Cannot connect to User Service at ${USER_SERVICE_URL}`);
        }
        else {
            console.warn(`  ⚠️  Error fetching users: ${error.message}`);
        }
        return [];
    }
}
async function fetchProductIds() {
    if (MANUAL_PRODUCT_IDS.length >= 7) {
        console.log(`  ✅ Using ${MANUAL_PRODUCT_IDS.length} product IDs from MANUAL_PRODUCT_IDS environment variable`);
        return MANUAL_PRODUCT_IDS;
    }
    try {
        console.log(`  📡 Fetching products from ${PRODUCT_SERVICE_URL}/products...`);
        const response = await axios_1.default.get(`${PRODUCT_SERVICE_URL}/products`, {
            timeout: 5000,
        });
        const products = response.data.data || [];
        if (products.length > 0) {
            console.log(`  ✅ Found ${products.length} products`);
            return products.map((product) => product.id);
        }
        throw new Error('No products found');
    }
    catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
            console.warn(`  ⚠️  Cannot connect to Product Service at ${PRODUCT_SERVICE_URL}`);
        }
        else {
            console.warn(`  ⚠️  Error fetching products: ${error.message}`);
        }
        return [];
    }
}
async function getProductName(productId, productIds) {
    try {
        const response = await axios_1.default.get(`${PRODUCT_SERVICE_URL}/products/${productId}`, {
            timeout: 5000,
        });
        return response.data.data?.name || 'Unknown Product';
    }
    catch (error) {
        const productNames = [
            'Laptop',
            'Mouse',
            'Keyboard',
            'Monitor',
            'Headphones',
            'Webcam',
            'USB Cable',
            'External Hard Drive',
            'Tablet',
            'Smartphone',
        ];
        const index = productIds.indexOf(productId);
        return productNames[index] || 'Unknown Product';
    }
}
async function main() {
    console.log('🌱 Seeding Order Service database...\n');
    console.log('📡 Fetching User and Product IDs from other services...\n');
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    const userIds = await fetchUserIds();
    const productIds = await fetchProductIds();
    console.log('');
    if (userIds.length < 4) {
        console.error('❌ Not enough users found. Please do one of the following:\n');
        console.error('Option 1: Start Service-B and seed it first:');
        console.error('   1. cd Service-B');
        console.error('   2. npm run prisma:seed');
        console.error('   3. npm run start:dev (in a separate terminal)');
        console.error('   4. Then run this seed again\n');
        console.error('Option 2: Provide user IDs manually via environment variable:');
        console.error('   MANUAL_USER_IDS="id1,id2,id3,id4,id5" npm run prisma:seed\n');
        console.error(`   Found ${userIds.length} users (need at least 4)\n`);
        process.exit(1);
    }
    if (productIds.length < 7) {
        console.error('❌ Not enough products found. Please do one of the following:\n');
        console.error('Option 1: Start Service-C and seed it first:');
        console.error('   1. cd Service-C');
        console.error('   2. npm run prisma:seed');
        console.error('   3. npm run start:dev (in a separate terminal)');
        console.error('   4. Then run this seed again\n');
        console.error('Option 2: Provide product IDs manually via environment variable:');
        console.error('   MANUAL_PRODUCT_IDS="id1,id2,id3,id4,id5,id6,id7" npm run prisma:seed\n');
        console.error(`   Found ${productIds.length} products (need at least 7)\n`);
        process.exit(1);
    }
    console.log(`✅ Ready to create orders with ${userIds.length} users and ${productIds.length} products\n`);
    console.log('📦 Creating orders...\n');
    const order1 = await prisma.order.create({
        data: {
            userId: userIds[0],
            total: 1059.97,
            status: 'completed',
            items: {
                create: [
                    {
                        productId: productIds[0],
                        productName: await getProductName(productIds[0], productIds),
                        quantity: 1,
                        price: 999.99,
                    },
                    {
                        productId: productIds[1],
                        productName: await getProductName(productIds[1], productIds),
                        quantity: 2,
                        price: 29.99,
                    },
                ],
            },
        },
    });
    console.log(`  ✅ Order 1 created (ID: ${order1.id})`);
    const order2 = await prisma.order.create({
        data: {
            userId: userIds[1],
            total: 79.99,
            status: 'processing',
            items: {
                create: [
                    {
                        productId: productIds[2],
                        productName: await getProductName(productIds[2], productIds),
                        quantity: 1,
                        price: 79.99,
                    },
                ],
            },
        },
    });
    console.log(`  ✅ Order 2 created (ID: ${order2.id})`);
    const order3 = await prisma.order.create({
        data: {
            userId: userIds[0],
            total: 299.99,
            status: 'pending',
            items: {
                create: [
                    {
                        productId: productIds[3],
                        productName: await getProductName(productIds[3], productIds),
                        quantity: 1,
                        price: 299.99,
                    },
                ],
            },
        },
    });
    console.log(`  ✅ Order 3 created (ID: ${order3.id})`);
    const order4 = await prisma.order.create({
        data: {
            userId: userIds[2],
            total: 239.98,
            status: 'completed',
            items: {
                create: [
                    {
                        productId: productIds[4],
                        productName: await getProductName(productIds[4], productIds),
                        quantity: 1,
                        price: 149.99,
                    },
                    {
                        productId: productIds[5],
                        productName: await getProductName(productIds[5], productIds),
                        quantity: 1,
                        price: 89.99,
                    },
                ],
            },
        },
    });
    console.log(`  ✅ Order 4 created (ID: ${order4.id})`);
    const order5 = await prisma.order.create({
        data: {
            userId: userIds[3],
            total: 29.97,
            status: 'cancelled',
            items: {
                create: [
                    {
                        productId: productIds[6],
                        productName: await getProductName(productIds[6], productIds),
                        quantity: 3,
                        price: 9.99,
                    },
                ],
            },
        },
    });
    console.log(`  ✅ Order 5 created (ID: ${order5.id})`);
    const orders = [order1, order2, order3, order4, order5];
    console.log(`\n✅ Successfully created ${orders.length} orders with items`);
    console.log('\n📋 Orders Summary:');
    orders.forEach((order, index) => {
        console.log(`  Order ${index + 1}: ID=${order.id}, UserID=${order.userId}, Status=${order.status}, Total=$${order.total}`);
    });
}
main()
    .catch((e) => {
    console.error('\n❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map