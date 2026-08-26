import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

const main = async () => {
  const password = await bcrypt.hash('AdminPassword123', 10);

  const admin = await prisma.user.upsert({
    where: {
      email: 'admin@roxiler.com'
    },
    update: {
      role: 'ADMIN',
      password
    },
    create: {
      name: 'System Administrator',
      email: 'admin@roxiler.com',
      password,
      address: 'Admin Address',
      role: 'ADMIN'
    }
  });

  console.log('Admin created:', {
    id: admin.id,
    email: admin.email,
    role: admin.role
  });
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });