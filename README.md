# Collaborative Todo Gateway Service

API Gateway for the Collaborative Todo/Kanban microservices application built with NestJS.

## Overview

This gateway service acts as the single entry point for all client applications, routing requests to appropriate microservices and providing WebSocket support for real-time features.

## Features

- **Authentication & Authorization** - JWT-based authentication with refresh tokens
- **API Gateway** - Routes HTTP requests to downstream microservices
- **WebSocket Gateway** - Real-time bidirectional communication for live updates
- **Request Validation** - Automatic DTO validation using class-validator
- **Swagger Documentation** - Interactive API documentation
- **Health Checks** - Liveness and readiness endpoints for monitoring
- **Logging** - Request/response logging with timing
- **Response Transformation** - Consistent API response format

## Architecture

The gateway follows the microservices architecture pattern:

```
Client Apps → Gateway → Microservices
              ↓
        WebSocket Events
```

### Modules

- **Auth Module** - User authentication and JWT management
- **Board Module** - Board management endpoints
- **Task Module** - Task CRUD operations
- **Notification Module** - User notifications
- **Presence Module** - User online/offline status
- **WebSocket Module** - Real-time event broadcasting
- **Health Module** - Service health monitoring

## Prerequisites

- Node.js 18+ and npm
- Redis (for session/presence)
- RabbitMQ (for event messaging)
- Downstream microservices running

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

## Configuration

Edit `.env` file with your settings:

```env
# Application
PORT=3000
API_PREFIX=api/v1

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h

# Microservices URLs
AUTH_SERVICE_URL=http://localhost:3001
BOARD_SERVICE_URL=http://localhost:3002
TASK_SERVICE_URL=http://localhost:3003
# ... etc
```

## Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

## API Documentation

Once running, access Swagger documentation at:

```
http://localhost:3000/api/docs
```

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/me` - Get current user profile

### Boards

- `POST /api/v1/boards` - Create board
- `GET /api/v1/boards` - List user's boards
- `GET /api/v1/boards/:id` - Get board details
- `PATCH /api/v1/boards/:id` - Update board
- `DELETE /api/v1/boards/:id` - Delete board

### Tasks

- `POST /api/v1/boards/:boardId/tasks` - Create task
- `GET /api/v1/boards/:boardId/tasks` - List board tasks
- `GET /api/v1/boards/:boardId/tasks/:id` - Get task details
- `PATCH /api/v1/boards/:boardId/tasks/:id` - Update task
- `DELETE /api/v1/boards/:boardId/tasks/:id` - Delete task

### Notifications

- `GET /api/v1/notifications` - Get user notifications
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `PATCH /api/v1/notifications/read-all` - Mark all as read

### Presence

- `GET /api/v1/presence/boards/:boardId` - Get online users
- `POST /api/v1/presence/boards/:boardId` - Update presence

### Health

- `GET /api/v1/health` - Health check
- `GET /api/v1/health/ready` - Readiness check
- `GET /api/v1/health/live` - Liveness check

## WebSocket Events

Connect to `ws://localhost:3000/events`

### Client → Server Events

- `join-board` - Join a board room
- `leave-board` - Leave a board room
- `task-update` - Update task (broadcasts to others)

### Server → Client Events

- `user-joined` - User joined board
- `user-left` - User left board
- `task-updated` - Task was updated
- `notification` - New notification

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Project Structure

```
src/
├── common/                 # Shared utilities
│   ├── decorators/        # Custom decorators
│   ├── guards/            # Auth guards
│   └── interceptors/      # Request/response interceptors
├── modules/               # Feature modules
│   ├── auth/             # Authentication
│   ├── board/            # Board management
│   ├── task/             # Task management
│   ├── notification/     # Notifications
│   ├── presence/         # User presence
│   ├── websocket/        # WebSocket gateway
│   └── health/           # Health checks
├── app.module.ts         # Root module
└── main.ts               # Application entry point
```

## Security

- JWT-based authentication
- Bearer token authorization
- Request validation and sanitization
- CORS configuration
- Rate limiting (TODO)
- Helmet security headers (TODO)

## Development

### Adding a New Module

```bash
# Generate module, controller, and service
nest g module modules/new-module
nest g controller modules/new-module
nest g service modules/new-module
```

### Adding a New DTO

```bash
nest g class modules/module-name/dto/dto-name.dto --no-spec
```

## Deployment

### Docker

```bash
# Build image
docker build -t todo-gateway .

# Run container
docker run -p 3000:3000 --env-file .env todo-gateway
```

### Environment Variables

Ensure all required environment variables are set in production:

- Change JWT secrets to strong random values
- Update service URLs to production endpoints
- Configure Redis and RabbitMQ connections
- Set appropriate CORS origins

## Monitoring

- Health checks available at `/api/v1/health`
- Logs output to console (integrate with logging service)
- TODO: Prometheus metrics
- TODO: Distributed tracing

## Contributing

1. Create feature branch
2. Make changes with tests
3. Submit pull request

## License

ISC

## TODO

- [ ] Implement actual microservice communication
- [ ] Add Redis integration for caching
- [ ] Add RabbitMQ event handling
- [ ] Implement rate limiting
- [ ] Add Helmet for security headers
- [ ] Add Prometheus metrics
- [ ] Add distributed tracing
- [ ] Add E2E tests
- [ ] Add Docker support
- [ ] Add CI/CD pipeline
