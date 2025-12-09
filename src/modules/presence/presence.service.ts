import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PresenceService {
  private readonly logger = new Logger(PresenceService.name);

  constructor(private configService: ConfigService) {}

  async getOnlineUsers(boardId: string) {
    // TODO: Forward to Presence microservice or use Redis directly
    const presenceServiceUrl = this.configService.get<string>('PRESENCE_SERVICE_URL');
    this.logger.log(`Forwarding get online users for board ${boardId} to ${presenceServiceUrl}`);

    return [
      {
        userId: 'user-1',
        name: 'John Doe',
        status: 'online',
        lastSeen: new Date().toISOString(),
      },
    ];
  }

  async updatePresence(userId: string, boardId: string, status: string) {
    // TODO: Forward to Presence microservice or use Redis directly
    const presenceServiceUrl = this.configService.get<string>('PRESENCE_SERVICE_URL');
    this.logger.log(`Updating presence for user ${userId} on board ${boardId} to ${status}`);

    return {
      userId,
      boardId,
      status,
      timestamp: new Date().toISOString(),
    };
  }
}
