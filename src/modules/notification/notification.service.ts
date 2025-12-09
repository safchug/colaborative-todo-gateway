import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(private configService: ConfigService) {}

  async getNotifications(userId: string) {
    // TODO: Forward to Notification microservice
    const notificationServiceUrl = this.configService.get<string>('NOTIFICATION_SERVICE_URL');
    this.logger.log(`Forwarding get notifications to ${notificationServiceUrl}`);

    return [
      {
        id: 'notif-1',
        type: 'task_assigned',
        message: 'You have been assigned to a new task',
        read: false,
        createdAt: new Date().toISOString(),
      },
    ];
  }

  async markAsRead(notificationId: string) {
    // TODO: Forward to Notification microservice
    const notificationServiceUrl = this.configService.get<string>('NOTIFICATION_SERVICE_URL');
    this.logger.log(
      `Forwarding mark notification ${notificationId} as read to ${notificationServiceUrl}`,
    );

    return { message: 'Notification marked as read' };
  }

  async markAllAsRead(userId: string) {
    // TODO: Forward to Notification microservice
    const notificationServiceUrl = this.configService.get<string>('NOTIFICATION_SERVICE_URL');
    this.logger.log(
      `Forwarding mark all notifications as read for user ${userId} to ${notificationServiceUrl}`,
    );

    return { message: 'All notifications marked as read' };
  }
}
