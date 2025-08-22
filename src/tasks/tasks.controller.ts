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
  ParseEnumPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiHeader,
} from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { TaskStatus } from '@prisma/client';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiResponse({
    status: 201,
    description: 'Task created successfully',
    type: Task,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  create(
    @Body() createTaskDto: CreateTaskDto,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.tasksService.create(createTaskDto, language);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks' })
  @ApiResponse({
    status: 200,
    description: 'Tasks retrieved successfully',
    type: [Task],
  })
  @ApiQuery({
    name: 'lang',
    description: 'Language preference (vi, en)',
    required: false,
  })
  @ApiQuery({
    name: 'userId',
    description: 'Filter by user ID',
    required: false,
    type: 'number',
  })
  @ApiQuery({
    name: 'status',
    description: 'Filter by task status',
    required: false,
    enum: TaskStatus,
  })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  findAll(
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
    @Query('userId') userId?: string,
    @Query('status') status?: TaskStatus,
  ) {
    const language = queryLang || lang || 'vi';
    const userIdNumber = userId ? parseInt(userId, 10) : undefined;
    return this.tasksService.findAll(language, userIdNumber, status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  @ApiParam({ name: 'id', description: 'Task ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Task retrieved successfully',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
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
    return this.tasksService.findOne(id, language);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task by ID' })
  @ApiParam({ name: 'id', description: 'Task ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Task updated successfully',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.tasksService.update(id, updateTaskDto, language);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update task status' })
  @ApiParam({ name: 'id', description: 'Task ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Task status updated successfully',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiHeader({
    name: 'accept-language',
    description: 'Language preference (vi, en)',
    required: false,
  })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status', new ParseEnumPipe(TaskStatus)) status: TaskStatus,
    @Headers('accept-language') lang?: string,
    @Query('lang') queryLang?: string,
  ) {
    const language = queryLang || lang || 'vi';
    return this.tasksService.updateStatus(id, status, language);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task by ID' })
  @ApiParam({ name: 'id', description: 'Task ID', type: 'number' })
  @ApiResponse({ status: 200, description: 'Task deleted successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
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
    return this.tasksService.remove(id, language);
  }
}
