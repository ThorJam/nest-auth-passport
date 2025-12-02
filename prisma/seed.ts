// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');
  
  // Hash de la contraseña del usuario de prueba
  
  // Eliminar datos existentes (opcional pero recomendado para empezar de cero)
  await prisma.user.deleteMany({});
  await prisma.organization.deleteMany({});
  await prisma.organizationMembership.deleteMany({});
  await prisma.task.deleteMany({});

  // Crear un usuario de prueba (User)
  const user1 = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: 'qwerty',
      type: 'ADMIN', // Puedes definir el rol
    },
  });

  // Crear una organización de prueba (Organization)
  const org1 = await prisma.organization.create({
    data: {
      name: 'Acme Corporation',
    },
  });

  // Crear una membresía de prueba (OrganizationMembership)
  await prisma.organizationMembership.create({
    data: {
      userId: user1.id,
      organizationId: org1.id,
    },
  });

  // Crear algunas tareas de prueba (Tasks)
  await prisma.task.createMany({
    data: [
      {
        title: 'Learn NestJS',
        description: 'Learn the fundamentals of the NestJS framework.',
      },
      {
        title: 'Set up Docker',
        description: 'Configure Docker and Docker Compose for the project.',
        done: true,
      },
      {
        title: 'Implement CRUD',
        description: 'Create, read, update, and delete endpoints for tasks.',
      },
    ],
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });