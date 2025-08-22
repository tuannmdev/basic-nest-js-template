import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsDateString, IsInt } from 'class-validator';
import { TaskStatus, Priority } from '@prisma/client';

export class CreateTaskDto {
  @ApiProperty({
    description: 'Task title',
    example: 'Complete project documentation',
  })
  @IsString()
  @IsNotEmpty({ message: 'task.titleRequired' })
  title: string;

  @ApiProperty({
    description: 'Task description',
    example: 'Write comprehensive documentation for the project',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Task status',
    enum: TaskStatus,
    example: TaskStatus.PENDING,
    required: false,
  })
  @IsEnum(TaskStatus, { message: 'task.invalidStatus' })
  @IsOptional()
  status?: TaskStatus;

  @ApiProperty({
    description: 'Task priority',
    enum: Priority,
    example: Priority.MEDIUM,
    required: false,
  })
  @IsEnum(Priority, { message: 'task.invalidPriority' })
  @IsOptional()
  priority?: Priority;

  @ApiProperty({
    description: 'Task due date',
    example: '2023-12-31T23:59:59.000Z',
    required: false,
  })
  @IsDateString({}, { message: 'task.invalidDueDate' })
  @IsOptional()
  dueDate?: string;

  @ApiProperty({
    description: 'User ID who owns this task',
    example: 1,
  })
  @IsInt({ message: 'task.invalidUserId' })
  @IsNotEmpty({ message: 'task.userIdRequired' })
  userId: number;
}
