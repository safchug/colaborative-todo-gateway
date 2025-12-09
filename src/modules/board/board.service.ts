import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@Injectable()
export class BoardService {
  private readonly logger = new Logger(BoardService.name);

  constructor(private configService: ConfigService) {}

  async create(userId: string, createBoardDto: CreateBoardDto) {
    // TODO: Forward to Board microservice
    const boardServiceUrl = this.configService.get<string>('BOARD_SERVICE_URL');
    this.logger.log(`Forwarding create board to ${boardServiceUrl}`);

    return {
      id: 'board-' + Date.now(),
      ...createBoardDto,
      ownerId: userId,
      createdAt: new Date().toISOString(),
    };
  }

  async findAll(userId: string) {
    // TODO: Forward to Board microservice
    const boardServiceUrl = this.configService.get<string>('BOARD_SERVICE_URL');
    this.logger.log(`Forwarding get boards to ${boardServiceUrl}`);

    return [
      {
        id: 'board-1',
        name: 'My First Board',
        description: 'A sample board',
        ownerId: userId,
        createdAt: new Date().toISOString(),
      },
    ];
  }

  async findOne(boardId: string) {
    // TODO: Forward to Board microservice
    const boardServiceUrl = this.configService.get<string>('BOARD_SERVICE_URL');
    this.logger.log(`Forwarding get board ${boardId} to ${boardServiceUrl}`);

    return {
      id: boardId,
      name: 'My First Board',
      description: 'A sample board',
      columns: [
        { id: 'col-1', name: 'To Do', order: 1 },
        { id: 'col-2', name: 'In Progress', order: 2 },
        { id: 'col-3', name: 'Done', order: 3 },
      ],
    };
  }

  async update(boardId: string, updateBoardDto: UpdateBoardDto) {
    // TODO: Forward to Board microservice
    const boardServiceUrl = this.configService.get<string>('BOARD_SERVICE_URL');
    this.logger.log(`Forwarding update board ${boardId} to ${boardServiceUrl}`);

    return {
      id: boardId,
      ...updateBoardDto,
      updatedAt: new Date().toISOString(),
    };
  }

  async remove(boardId: string) {
    // TODO: Forward to Board microservice
    const boardServiceUrl = this.configService.get<string>('BOARD_SERVICE_URL');
    this.logger.log(`Forwarding delete board ${boardId} to ${boardServiceUrl}`);

    return { message: 'Board deleted successfully' };
  }
}
