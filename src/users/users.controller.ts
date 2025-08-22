import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Headers,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiHeader,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    type: User,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'User already exists' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  create(
    @Body() createUserDto: CreateUserDto,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.usersService.create(createUserDto, language);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({
    status: 200,
    description: 'Users retrieved successfully',
    type: [User],
  })
  @ApiQuery({
    name: 'lang',
    description: 'Language preference (vi, en)',
    required: false,
  })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  findAll(
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.usersService.findAll(language);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'User retrieved successfully',
    type: User,
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.usersService.findOne(id, language);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'User updated successfully',
    type: User,
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.usersService.update(id, updateUserDto, language);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.usersService.remove(id, language);
  }
}
