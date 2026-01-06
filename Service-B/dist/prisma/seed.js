"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding User Service database...');
    await prisma.user.deleteMany();
    const passwordHash = await bcrypt.hash('admin123', 10);
    console.log('🔐 Password "admin123" hashed for all users\n');
    const user1 = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            passwordHash: passwordHash,
            role: client_1.Role.USER,
            status: client_1.UserStatus.ACTIVE,
            walletCurrency: client_1.Currency.USD,
            balance: 1000.0,
        },
    });
    const user2 = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            passwordHash: passwordHash,
            role: client_1.Role.USER,
            status: client_1.UserStatus.ACTIVE,
            walletCurrency: client_1.Currency.USD,
            balance: 500.0,
        },
    });
    const user3 = await prisma.user.create({
        data: {
            name: 'Bob Johnson',
            email: 'bob.johnson@example.com',
            passwordHash: passwordHash,
            role: client_1.Role.USER,
            status: client_1.UserStatus.ACTIVE,
            walletCurrency: client_1.Currency.USD,
            balance: 2000.0,
        },
    });
    const user4 = await prisma.user.create({
        data: {
            name: 'Alice Williams',
            email: 'alice.williams@example.com',
            passwordHash: passwordHash,
            role: client_1.Role.USER,
            status: client_1.UserStatus.ACTIVE,
            walletCurrency: client_1.Currency.USD,
            balance: 750.0,
        },
    });
    const user5 = await prisma.user.create({
        data: {
            name: 'Charlie Brown',
            email: 'charlie.brown@example.com',
            passwordHash: passwordHash,
            role: client_1.Role.ADMIN,
            status: client_1.UserStatus.ACTIVE,
            walletCurrency: client_1.Currency.USD,
            balance: 5000.0,
        },
    });
    const users = [user1, user2, user3, user4, user5];
    console.log(`✅ Created ${users.length} users`);
    console.log('Users with UUIDs:');
    users.forEach((u) => {
        console.log(`  - ${u.name} (ID: ${u.id}, Email: ${u.email}, Role: ${u.role})`);
    });
    console.log('\n📋 User IDs for Order Service:');
    console.log(`  user1.id = "${user1.id}"`);
    console.log(`  user2.id = "${user2.id}"`);
    console.log(`  user3.id = "${user3.id}"`);
    console.log(`  user4.id = "${user4.id}"`);
    console.log(`  user5.id = "${user5.id}"`);
    console.log('\n🔑 All users have password: admin123');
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