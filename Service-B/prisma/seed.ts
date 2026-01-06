import { PrismaClient, Role, UserStatus, Currency } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding User Service database...');

  // Clear existing data
  await prisma.user.deleteMany();

  // Hash password for all users
  const passwordHash = await bcrypt.hash('admin123', 10);
  console.log('🔐 Password "admin123" hashed for all users\n');

  // Create users with explicit UUIDs for reference in other services
  const user1 = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      passwordHash: passwordHash,
      role: Role.USER,
      status: UserStatus.ACTIVE,
      walletCurrency: Currency.USD,
      balance: 1000.0,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      passwordHash: passwordHash,
      role: Role.USER,
      status: UserStatus.ACTIVE,
      walletCurrency: Currency.USD,
      balance: 500.0,
    },
  });

  const user3 = await prisma.user.create({
    data: {
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      passwordHash: passwordHash,
      role: Role.USER,
      status: UserStatus.ACTIVE,
      walletCurrency: Currency.USD,
      balance: 2000.0,
    },
  });

  const user4 = await prisma.user.create({
    data: {
      name: 'Alice Williams',
      email: 'alice.williams@example.com',
      passwordHash: passwordHash,
      role: Role.USER,
      status: UserStatus.ACTIVE,
      walletCurrency: Currency.USD,
      balance: 750.0,
    },
  });

  const user5 = await prisma.user.create({
    data: {
      name: 'Charlie Brown',
      email: 'charlie.brown@example.com',
      passwordHash: passwordHash,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
      walletCurrency: Currency.USD,
      balance: 5000.0,
    },
  });

  const users = [user1, user2, user3, user4, user5];

  console.log(`✅ Created ${users.length} users`);
  console.log('Users with UUIDs:');
  users.forEach((u) => {
    console.log(`  - ${u.name} (ID: ${u.id}, Email: ${u.email}, Role: ${u.role})`);
  });

  // Export user IDs for use in other services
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
