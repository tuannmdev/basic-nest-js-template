# API Examples

Examples of using the API with curl commands.

## 🏥 Health Check

```bash
curl -X GET "http://localhost:3000/health"
```

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "status": "ok",
    "timestamp": "2025-08-22T17:01:34.064Z",
    "uptime": 42.9277187
  }
}
```

## 👥 Users API

### 1. Get list of users

```bash
# Vietnamese (default)
curl -X GET "http://localhost:3000/users"

# English
curl -X GET "http://localhost:3000/users?lang=en"
```

### 2. Create new user

```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "name": "New User"
  }'
```

### 3. Get user by ID

```bash
curl -X GET "http://localhost:3000/users/1"
```

### 4. Update user

```bash
curl -X PATCH "http://localhost:3000/users/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name"
  }'
```

### 5. Delete user

```bash
curl -X DELETE "http://localhost:3000/users/1"
```

## 📋 Tasks API

### 1. Get list of tasks

```bash
# All tasks
curl -X GET "http://localhost:3000/tasks"

# Filter by user
curl -X GET "http://localhost:3000/tasks?userId=1"

# Filter by status
curl -X GET "http://localhost:3000/tasks?status=PENDING"

# Combine filters
curl -X GET "http://localhost:3000/tasks?userId=1&status=IN_PROGRESS"
```

### 2. Create new task

```bash
curl -X POST "http://localhost:3000/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive documentation for the API",
    "userId": 1,
    "priority": "HIGH",
    "dueDate": "2024-02-01T00:00:00.000Z"
  }'
```

### 3. Get task by ID

```bash
curl -X GET "http://localhost:3000/tasks/1"
```

### 4. Update task

```bash
curl -X PATCH "http://localhost:3000/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Task Title",
    "priority": "URGENT",
    "status": "IN_PROGRESS"
  }'
```

### 5. Update task status

```bash
curl -X PATCH "http://localhost:3000/tasks/1/status" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "COMPLETED"
  }'
```

### 6. Delete task

```bash
curl -X DELETE "http://localhost:3000/tasks/1"
```

## 🌍 i18n Examples

### Vietnamese (default)

```bash
curl -X GET "http://localhost:3000/users"
```

Response:
```json
{
  "success": true,
  "message": "Danh sách người dùng",
  "data": [...]
}
```

### English

```bash
curl -X GET "http://localhost:3000/users?lang=en"
```

Response:
```json
{
  "success": true,
  "message": "User list",
  "data": [...]
}
```

### Using Header

```bash
curl -X GET "http://localhost:3000/users" \
  -H "Accept-Language: en"
```

## 🚨 Error Examples

### Validation Error

```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "invalid-email",
    "name": ""
  }'
```

Response:
```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "statusCode": 400,
    "timestamp": "2025-08-22T17:01:34.064Z",
    "path": "/users"
  }
}
```

### Not Found Error

```bash
curl -X GET "http://localhost:3000/users/999"
```

Response:
```json
{
  "success": false,
  "message": "User not found",
  "error": {
    "statusCode": 404,
    "timestamp": "2025-08-22T17:01:34.064Z",
    "path": "/users/999"
  }
}
```

## 📊 Task Status Values

- `PENDING`: Pending
- `IN_PROGRESS`: In Progress
- `COMPLETED`: Completed
- `CANCELLED`: Cancelled

## 🎯 Priority Values

- `LOW`: Low
- `MEDIUM`: Medium
- `HIGH`: High
- `URGENT`: Urgent

## 📅 Date Format

Use ISO 8601 format:
```
2024-02-01T00:00:00.000Z
```

## 🔍 Query Parameters

### Users
- `lang`: Language (vi, en)

### Tasks
- `lang`: Language (vi, en)
- `userId`: Filter by user ID
- `status`: Filter by status (PENDING, IN_PROGRESS, COMPLETED, CANCELLED)

## 📝 Request Headers

- `Content-Type: application/json` (for POST/PATCH requests)
- `Accept-Language: vi|en` (for i18n)
- `Accept: application/json`
