import prisma from './src/config/prisma.js';
import { hashPassword } from './src/utils/auth.js';

const adminPassword = await hashPassword('Admin@123');
const ownerPassword = await hashPassword('Owner@123');

await prisma.user.update({
  where: { email: 'admin@roxiler.com' },
  data: { password: adminPassword }
});

await prisma.user.update({
  where: { email: 'owner1@roxiler.com' },
  data: { password: ownerPassword }
});

console.log('Passwords reset successfully');
console.log('Admin: admin@roxiler.com / Admin@123');
console.log('Owner: owner1@roxiler.com / Owner@123');

await prisma.$disconnect();