// src/tasks/tasks.module.ts
import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { PrismaModule } from 'src/prisma/prisma.module'; // 👈 Importar

@Module({
  imports: [PrismaModule], // 👈 Añadir a los imports
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
