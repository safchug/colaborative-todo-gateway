import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PresenceService } from './presence.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('presence')
@ApiBearerAuth()
@Controller('presence')
export class PresenceController {
  constructor(private readonly presenceService: PresenceService) {}

  @Get('boards/:boardId')
  @ApiOperation({ summary: 'Get online users for a board' })
  @ApiResponse({ status: 200, description: 'Online users retrieved successfully' })
  getOnlineUsers(@Param('boardId') boardId: string) {
    return this.presenceService.getOnlineUsers(boardId);
  }

  @Post('boards/:boardId')
  @ApiOperation({ summary: 'Update user presence on a board' })
  @ApiResponse({ status: 200, description: 'Presence updated successfully' })
  updatePresence(
    @CurrentUser('sub') userId: string,
    @Param('boardId') boardId: string,
    @Body('status') status: string,
  ) {
    return this.presenceService.updatePresence(userId, boardId, status);
  }
}
