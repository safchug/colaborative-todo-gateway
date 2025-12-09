import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
    credentials: true,
  },
  namespace: '/events',
})
export class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('EventsGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket Gateway initialized');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log(`Client connected: ${client.id}`);
    // TODO: Authenticate client using JWT from handshake
    // const token = client.handshake.auth.token;
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    // TODO: Update presence status
  }

  @SubscribeMessage('join-board')
  handleJoinBoard(@MessageBody() data: { boardId: string }, @ConnectedSocket() client: Socket) {
    this.logger.log(`Client ${client.id} joining board ${data.boardId}`);
    client.join(`board:${data.boardId}`);

    // Notify other users in the board
    client.to(`board:${data.boardId}`).emit('user-joined', {
      userId: 'user-id', // TODO: Get from authenticated user
      boardId: data.boardId,
      timestamp: new Date().toISOString(),
    });

    return { success: true, boardId: data.boardId };
  }

  @SubscribeMessage('leave-board')
  handleLeaveBoard(@MessageBody() data: { boardId: string }, @ConnectedSocket() client: Socket) {
    this.logger.log(`Client ${client.id} leaving board ${data.boardId}`);
    client.leave(`board:${data.boardId}`);

    // Notify other users in the board
    client.to(`board:${data.boardId}`).emit('user-left', {
      userId: 'user-id', // TODO: Get from authenticated user
      boardId: data.boardId,
      timestamp: new Date().toISOString(),
    });

    return { success: true, boardId: data.boardId };
  }

  @SubscribeMessage('task-update')
  handleTaskUpdate(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    const { boardId, taskId, ...updates } = data;
    this.logger.log(`Task update for task ${taskId} on board ${boardId}`);

    // Broadcast to all users in the board except sender
    client.to(`board:${boardId}`).emit('task-updated', {
      taskId,
      updates,
      timestamp: new Date().toISOString(),
    });

    return { success: true };
  }

  /**
   * Broadcast event to a specific board
   */
  broadcastToBoard(boardId: string, event: string, data: any) {
    this.server.to(`board:${boardId}`).emit(event, data);
  }

  /**
   * Broadcast event to a specific user
   */
  broadcastToUser(userId: string, event: string, data: any) {
    this.server.to(`user:${userId}`).emit(event, data);
  }
}
