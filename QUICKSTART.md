# 🚀 Quick Start Guide

Get the gateway up and running in 5 minutes!

## Prerequisites

- ✅ Node.js 18+ installed
- ✅ npm or yarn
- ✅ (Optional) Docker & Docker Compose

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env

# The default values work for local development!
# Edit .env if you need custom configuration
```

## Step 3: Start the Server

```bash
# Development mode with hot reload
npm run start:dev

# OR production mode
npm run build
npm run start:prod
```

## Step 4: Verify It's Running

Open your browser:

- **API**: http://localhost:3000/api/v1
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/api/v1/health

Or use curl:

```bash
curl http://localhost:3000/api/v1/health
```

## Step 5: Test the API

### Using Swagger UI

1. Navigate to http://localhost:3000/api/docs
2. Try the endpoints interactively

### Using curl

**Register a user:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "name": "Test User"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

**Get Profile (with token):**

```bash
# Replace YOUR_TOKEN with the accessToken from login response
curl http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create a Board:**

```bash
curl -X POST http://localhost:3000/api/v1/boards \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "My First Board",
    "description": "Getting started with the gateway"
  }'
```

### Using Postman

Import the `postman-collection.json` file into Postman.

## Alternative: Docker

```bash
# Start with Docker Compose
docker-compose up

# Or build and run manually
docker build -t todo-gateway .
docker run -p 3000:3000 --env-file .env todo-gateway
```

## WebSocket Testing

You can test WebSocket connections using the browser console:

```javascript
// Connect to WebSocket
const socket = io('http://localhost:3000/events', {
  auth: {
    token: 'YOUR_JWT_TOKEN',
  },
});

// Join a board
socket.emit('join-board', { boardId: 'board-123' });

// Listen for events
socket.on('user-joined', (data) => {
  console.log('User joined:', data);
});

socket.on('task-updated', (data) => {
  console.log('Task updated:', data);
});
```

## Available Scripts

```bash
npm run start        # Start in production mode
npm run start:dev    # Start in development mode (hot reload)
npm run start:debug  # Start in debug mode
npm run build        # Build for production
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:cov     # Generate coverage report
```

## Project Structure Quick Reference

```
src/
├── common/           # Shared utilities (guards, decorators, interceptors)
├── modules/
│   ├── auth/        # Authentication (login, register)
│   ├── board/       # Board management
│   ├── task/        # Task management
│   ├── notification/# Notifications
│   ├── presence/    # User presence
│   ├── websocket/   # Real-time events
│   └── health/      # Health checks
├── app.module.ts    # Root module
└── main.ts          # Entry point
```

## Troubleshooting

### Port 3000 already in use

```bash
# Change PORT in .env file
PORT=3001

# Or kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

### Cannot find module errors

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build errors

```bash
# Clean and rebuild
rm -rf dist
npm run build
```

## Next Steps

1. **Explore the API** - Use Swagger docs at http://localhost:3000/api/docs
2. **Check the README** - Full documentation in `README.md`
3. **Review Architecture** - See `ARCHITECTURE.md` for system design
4. **Read Project Summary** - See `PROJECT_SUMMARY.md` for implementation details

## Support

- Check `README.md` for detailed documentation
- Review `ARCHITECTURE.md` for system design
- See `PROJECT_SUMMARY.md` for what's implemented

## 🎉 You're Ready!

The gateway is now running and ready to route requests to your microservices. As you build out the actual microservices (auth, board, task, etc.), simply update the service URLs in `.env` and the gateway will route requests appropriately.

Happy coding! 🚀
