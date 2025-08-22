# NestJS Todo API with Fastify

A web API built with NestJS and Fastify, featuring internationalization (i18n), Swagger documentation, and PostgreSQL database.

## 🚀 Features

- ✅ **NestJS with Fastify**: High performance with Fastify adapter
- ✅ **Swagger API Documentation**: Auto-generated documentation
- ✅ **i18n Internationalization**: Support for Vietnamese and English
- ✅ **Response Interceptor**: Standardized response format
- ✅ **PostgreSQL with Prisma**: Modern and type-safe ORM
- ✅ **Docker Support**: Easy deployment with Docker
- ✅ **Seed Data**: Sample data for testing
- ✅ **Validation**: Class-validator for input validation
- ✅ **Todo List Features**: CRUD operations for Users and Tasks

## 📋 System Requirements

- Node.js 18+
- Docker & Docker Compose
- npm or yarn

## 🛠️ Installation

### 1. Clone repository
```bash
git clone <repository-url>
cd basic-nest-js-template
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start PostgreSQL with Docker
```bash
npm run docker:up
```

### 4. Setup database
```bash
# Generate Prisma client
npm run prisma:generate

# Push schema to database
npm run prisma:push

# Seed data
npm run prisma:seed
```

### 5. Start application
```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

## 📚 API Documentation

After starting the application, access Swagger documentation at:
- **Swagger UI**: http://localhost:3000/api

## 🌐 Main Endpoints

### Health Check
- `GET /health` - Check application status

### Users
- `GET /users` - Get list of users
- `POST /users` - Create new user
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Tasks
- `GET /tasks` - Get list of tasks
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task
- `PATCH /tasks/:id/status` - Update task status
- `DELETE /tasks/:id` - Delete task

## 🌍 Internationalization (i18n)

API supports 2 languages:
- **vi**: Vietnamese (default)
- **en**: English

### Usage:
1. **Query parameter**: `?lang=en`
2. **Header**: `Accept-Language: en`

### Examples:
```bash
# Vietnamese (default)
curl -X GET "http://localhost:3000/users"

# English
curl -X GET "http://localhost:3000/users?lang=en"
curl -X GET "http://localhost:3000/users" -H "Accept-Language: en"
```

## 📊 Response Format

All API responses follow a standard format:

```json
{
  "success": true,
  "message": "Success",
  "data": { ... }
}
```

Error responses:
```json
{
  "success": false,
  "message": "An error occurred",
  "error": {
    "statusCode": 400,
    "timestamp": "2023-01-01T00:00:00.000Z",
    "path": "/api/endpoint"
  }
}
```

## 🗄️ Database Schema

### User
- `id`: Primary key
- `email`: Unique email address
- `name`: User's full name
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Task
- `id`: Primary key
- `title`: Task title
- `description`: Task description (optional)
- `status`: PENDING | IN_PROGRESS | COMPLETED | CANCELLED
- `priority`: LOW | MEDIUM | HIGH | URGENT
- `dueDate`: Due date (optional)
- `userId`: Foreign key to User
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

## 🐳 Docker

### PostgreSQL + pgAdmin
```bash
# Start services
npm run docker:up

# Stop services
npm run docker:down
```

**pgAdmin**: http://localhost:8080
- Email: admin@todoapp.com
- Password: admin123

### Build application with Docker
```bash
docker build -t nestjs-todo-api .
docker run -p 3000:3000 nestjs-todo-api
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📝 Scripts

```bash
npm run start:dev      # Start development mode
npm run start:prod     # Start production mode
npm run build          # Build application
npm run prisma:generate # Generate Prisma client
npm run prisma:push    # Push schema to database
npm run prisma:migrate # Create migration
npm run prisma:seed    # Seed data
npm run docker:up      # Start Docker services
npm run docker:down    # Stop Docker services
```

## 🔧 Environment Variables

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"

# Application
PORT=3000
NODE_ENV=development

# Default Language
DEFAULT_LANGUAGE=vi
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Create a Pull Request

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.
