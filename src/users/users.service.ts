import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(createUserDto: CreateUserDto, lang: string = 'vi') {
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException(this.i18n.t('user.userAlreadyExists', { lang }));
    }

    const user = await this.prisma.user.create({
      data: createUserDto,
    });

    return {
      success: true,
      message: this.i18n.t('user.userCreated', { lang }),
      data: user,
    };
  }

  async findAll(lang: string = 'vi') {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return {
      success: true,
      message: this.i18n.t('user.userList', { lang }),
      data: users,
    };
  }

  async findOne(id: number, lang: string = 'vi') {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        tasks: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      throw new NotFoundException(this.i18n.t('user.userNotFound', { lang }));
    }

    return {
      success: true,
      message: this.i18n.t('user.userDetail', { lang }),
      data: user,
    };
  }

  async update(id: number, updateUserDto: UpdateUserDto, lang: string = 'vi') {
    // Check if user exists
    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw new NotFoundException(this.i18n.t('user.userNotFound', { lang }));
    }

    // Check if email is being updated and already exists
    if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
      const emailExists = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (emailExists) {
        throw new ConflictException(this.i18n.t('user.userAlreadyExists', { lang }));
      }
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });

    return {
      success: true,
      message: this.i18n.t('user.userUpdated', { lang }),
      data: user,
    };
  }

  async remove(id: number, lang: string = 'vi') {
    // Check if user exists
    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw new NotFoundException(this.i18n.t('user.userNotFound', { lang }));
    }

    await this.prisma.user.delete({
      where: { id },
    });

    return {
      success: true,
      message: this.i18n.t('user.userDeleted', { lang }),
    };
  }
}
