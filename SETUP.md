# Setup Guide

Detailed guide to setup and run the NestJS Todo API project.

## 📋 System Requirements

- **Node.js**: 18.x or higher
- **npm**: 8.x or higher
- **Docker**: 20.x or higher
- **Docker Compose**: 2.x or higher

## 🚀 Quick Start

### 1. Clone and install

```bash
# Clone repository
git clone <repository-url>
cd basic-nest-js-template

# Install dependencies
npm install
```

### 2. Setup Database

```bash
# Start PostgreSQL container
npm run docker:up

# Wait 10-15 seconds for PostgreSQL to fully start

# Generate Prisma client
npm run prisma:generate

# Push database schema
npm run prisma:push

# Seed sample data
npm run prisma:seed
```

### 3. Start application

```bash
# Development mode with hot reload
npm run start:dev
```

Application will run at:
- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/api
- **pgAdmin**: http://localhost:8080

## 🔧 Environment Configuration

### .env file

Create `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"

# Application
PORT=3000
NODE_ENV=development

# Default Language
DEFAULT_LANGUAGE=vi
```

### Database URLs for different environments

```bash
# Development (Docker)
DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"

# Production
DATABASE_URL="postgresql://username:password@host:5432/database?schema=public"

# Docker Compose
DATABASE_URL="postgresql://postgres:password@postgres:5432/todoapp?schema=public"
```

## 🐳 Docker Setup

### PostgreSQL + pgAdmin

```bash
# Start services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs postgres
docker-compose logs pgadmin

# Stop services
docker-compose down
```

### pgAdmin Access

1. Access: http://localhost:8080
2. Login:
   - Email: `admin@todoapp.com`
   - Password: `admin123`
3. Add Server:
   - Name: `TodoApp`
   - Host: `postgres`
   - Port: `5432`
   - Database: `todoapp`
   - Username: `postgres`
   - Password: `password`

## 🗄️ Database Management

### Prisma Commands

```bash
# Generate client after schema changes
npm run prisma:generate

# Push schema changes to database (development)
npm run prisma:push

# Create migration (production)
npm run prisma:migrate

# Reset database
npx prisma migrate reset

# View database in browser
npx prisma studio
```

### Seed Data

```bash
# Run seed script
npm run prisma:seed

# Seed script will create:
# - 4 sample users
# - 10 sample tasks with different statuses and priorities
```

## 🏗️ Build and Deploy

### Development

```bash
# Start with hot reload
npm run start:dev

# Debug mode
npm run start:debug
```

### Production

```bash
# Build application
npm run build

# Start production
npm run start:prod
```

### Docker Build

```bash
# Build image
docker build -t nestjs-todo-api .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://postgres:password@host.docker.internal:5432/todoapp?schema=public" \
  nestjs-todo-api
```

## 🧪 Testing

### Unit Tests

```bash
# Run all tests
npm run test

# Watch mode
npm run test:watch

# Coverage report
npm run test:cov
```

### E2E Tests

```bash
# Run E2E tests
npm run test:e2e
```

### Manual Testing

```bash
# Test health endpoint
curl http://localhost:3000/health

# Test users endpoint
curl http://localhost:3000/users

# Test tasks endpoint
curl http://localhost:3000/tasks
```

## 🔍 Troubleshooting

### Common Issues

#### 1. Database Connection Error

```bash
# Check PostgreSQL container
docker ps | grep postgres

# Restart PostgreSQL
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

#### 2. Prisma Client Error

```bash
# Regenerate Prisma client
npm run prisma:generate

# Reset database
npx prisma migrate reset
```

#### 3. Port Already in Use

```bash
# Find process using port 3000
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # macOS/Linux

# Kill process
taskkill /PID <PID> /F        # Windows
kill -9 <PID>                 # macOS/Linux
```

#### 4. i18n Files Not Found

```bash
# Check directory structure
ls -la src/i18n/

# Rebuild application
npm run build
npm run start:dev
```

### Debug Mode

```bash
# Start with debug
npm run start:debug

# Attach debugger at port 9229
```

### Logs

```bash
# Application logs
tail -f logs/application.log

# Docker logs
docker-compose logs -f

# Specific service logs
docker-compose logs -f postgres
docker-compose logs -f pgadmin
```

## 📊 Performance Monitoring

### Health Check

```bash
# Basic health check
curl http://localhost:3000/health

# Response time test
time curl http://localhost:3000/health
```

### Database Performance

```bash
# Prisma Studio
npx prisma studio

# Query analysis in pgAdmin
# Use EXPLAIN ANALYZE for complex queries
```

## 🔐 Security

### Environment Variables

```bash
# Don't commit .env files
echo ".env" >> .gitignore

# Use .env.example for template
cp .env .env.example
# Remove sensitive data from .env.example
```

### Database Security

```bash
# Change default passwords
# Use strong passwords in production
# Enable SSL for database connections
```

## 📝 Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Develop and test
npm run start:dev

# Run tests
npm run test
npm run test:e2e

# Commit changes
git add .
git commit -m "Add new feature"
```

### 2. Database Changes

```bash
# Modify schema.prisma
# Generate migration
npm run prisma:migrate

# Test migration
npm run prisma:seed
```

### 3. API Changes

```bash
# Update controllers/services
# Update DTOs
# Update Swagger documentation
# Test endpoints
# Update API_EXAMPLES.md
```

## 🚀 Deployment

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] SSL certificates installed
- [ ] Monitoring setup
- [ ] Backup strategy implemented
- [ ] Load balancer configured
- [ ] Health checks enabled

### Docker Compose Production

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://...
    depends_on:
      - postgres

  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=todoapp
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
