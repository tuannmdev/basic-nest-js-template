import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(createTaskDto: CreateTaskDto, lang: string = 'vi') {
    // Check if user exists
    const user = await this.prisma.user.findUnique({
      where: { id: createTaskDto.userId },
    });

    if (!user) {
      throw new BadRequestException(this.i18n.t('user.userNotFound', { lang }));
    }

    const task = await this.prisma.task.create({
      data: {
        ...createTaskDto,
        dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return {
      success: true,
      message: this.i18n.t('task.taskCreated', { lang }),
      data: task,
    };
  }

  async findAll(lang: string = 'vi', userId?: number, status?: TaskStatus) {
    const where: any = {};
    
    if (userId) {
      where.userId = userId;
    }
    
    if (status) {
      where.status = status;
    }

    const tasks = await this.prisma.task.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      success: true,
      message: this.i18n.t('task.taskList', { lang }),
      data: tasks,
    };
  }

  async findOne(id: number, lang: string = 'vi') {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException(this.i18n.t('task.taskNotFound', { lang }));
    }

    return {
      success: true,
      message: this.i18n.t('task.taskDetail', { lang }),
      data: task,
    };
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, lang: string = 'vi') {
    // Check if task exists
    const existingTask = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw new NotFoundException(this.i18n.t('task.taskNotFound', { lang }));
    }

    const task = await this.prisma.task.update({
      where: { id },
      data: {
        ...updateTaskDto,
        dueDate: updateTaskDto.dueDate ? new Date(updateTaskDto.dueDate) : undefined,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return {
      success: true,
      message: this.i18n.t('task.taskUpdated', { lang }),
      data: task,
    };
  }

  async remove(id: number, lang: string = 'vi') {
    // Check if task exists
    const existingTask = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw new NotFoundException(this.i18n.t('task.taskNotFound', { lang }));
    }

    await this.prisma.task.delete({
      where: { id },
    });

    return {
      success: true,
      message: this.i18n.t('task.taskDeleted', { lang }),
    };
  }

  async updateStatus(id: number, status: TaskStatus, lang: string = 'vi') {
    // Check if task exists
    const existingTask = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw new NotFoundException(this.i18n.t('task.taskNotFound', { lang }));
    }

    const task = await this.prisma.task.update({
      where: { id },
      data: { status },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    const statusMessage = status === TaskStatus.COMPLETED 
      ? this.i18n.t('task.taskCompleted', { lang })
      : this.i18n.t('task.taskUpdated', { lang });

    return {
      success: true,
      message: statusMessage,
      data: task,
    };
  }
}
