import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  private readonly logger = new Logger(TaskService.name);

  constructor(private configService: ConfigService) {}

  async create(boardId: string, createTaskDto: CreateTaskDto) {
    // TODO: Forward to Task microservice
    const taskServiceUrl = this.configService.get<string>('TASK_SERVICE_URL');
    this.logger.log(`Forwarding create task to ${taskServiceUrl}`);

    return {
      id: 'task-' + Date.now(),
      boardId,
      ...createTaskDto,
      createdAt: new Date().toISOString(),
    };
  }

  async findAll(boardId: string) {
    // TODO: Forward to Task microservice
    const taskServiceUrl = this.configService.get<string>('TASK_SERVICE_URL');
    this.logger.log(`Forwarding get tasks for board ${boardId} to ${taskServiceUrl}`);

    return [
      {
        id: 'task-1',
        title: 'Sample Task',
        description: 'This is a sample task',
        status: 'todo',
        boardId,
        columnId: 'col-1',
        createdAt: new Date().toISOString(),
      },
    ];
  }

  async findOne(taskId: string) {
    // TODO: Forward to Task microservice
    const taskServiceUrl = this.configService.get<string>('TASK_SERVICE_URL');
    this.logger.log(`Forwarding get task ${taskId} to ${taskServiceUrl}`);

    return {
      id: taskId,
      title: 'Sample Task',
      description: 'This is a sample task',
      status: 'todo',
      columnId: 'col-1',
      assignees: [],
      tags: [],
      createdAt: new Date().toISOString(),
    };
  }

  async update(taskId: string, updateTaskDto: UpdateTaskDto) {
    // TODO: Forward to Task microservice
    const taskServiceUrl = this.configService.get<string>('TASK_SERVICE_URL');
    this.logger.log(`Forwarding update task ${taskId} to ${taskServiceUrl}`);

    return {
      id: taskId,
      ...updateTaskDto,
      updatedAt: new Date().toISOString(),
    };
  }

  async remove(taskId: string) {
    // TODO: Forward to Task microservice
    const taskServiceUrl = this.configService.get<string>('TASK_SERVICE_URL');
    this.logger.log(`Forwarding delete task ${taskId} to ${taskServiceUrl}`);

    return { message: 'Task deleted successfully' };
  }
}
