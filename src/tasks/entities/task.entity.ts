import { ApiProperty } from '@nestjs/swagger';
import { Task as PrismaTask, TaskStatus, Priority } from '@prisma/client';

export class Task implements PrismaTask {
  @ApiProperty({
    description: 'Task unique identifier',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Task title',
    example: 'Complete project documentation',
  })
  title: string;

  @ApiProperty({
    description: 'Task description',
    example: 'Write comprehensive documentation for the project',
    nullable: true,
  })
  description: string | null;

  @ApiProperty({
    description: 'Task status',
    enum: TaskStatus,
    example: TaskStatus.PENDING,
  })
  status: TaskStatus;

  @ApiProperty({
    description: 'Task priority',
    enum: Priority,
    example: Priority.MEDIUM,
  })
  priority: Priority;

  @ApiProperty({
    description: 'Task due date',
    example: '2023-12-31T23:59:59.000Z',
    nullable: true,
  })
  dueDate: Date | null;

  @ApiProperty({
    description: 'User ID who owns this task',
    example: 1,
  })
  userId: number;

  @ApiProperty({
    description: 'Task creation timestamp',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Task last update timestamp',
    example: '2023-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
