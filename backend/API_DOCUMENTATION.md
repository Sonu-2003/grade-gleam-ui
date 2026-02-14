# GradeGleam API Documentation

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication

All authenticated endpoints require an `Authorization` header with a Bearer token:
```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### Register Institute
Creates a new institute with an admin user account.

**Endpoint:** `POST /auth/register`

**Access:** Public

**Request Body:**
```json
{
  "instituteName": "Springfield Academy",
  "instituteEmail": "admin@springfield.edu",
  "institutePhone": "+1234567890",
  "adminName": "John Doe",
  "adminEmail": "john@springfield.edu",
  "password": "SecurePass123!"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "institute": {
      "id": "uuid",
      "name": "Springfield Academy",
      "email": "admin@springfield.edu",
      "subscriptionPlan": "starter",
      "trialEndsAt": "2026-02-27T00:00:00.000Z"
    },
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@springfield.edu",
      "role": "institute_admin"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Login
Authenticates a user and returns access and refresh tokens.

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@springfield.edu",
  "password": "SecurePass123!"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@springfield.edu",
      "role": "institute_admin",
      "instituteId": "uuid",
      "avatarUrl": null,
      "batchId": null
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

---

### Refresh Token
Exchanges a refresh token for a new access token.

**Endpoint:** `POST /auth/refresh`

**Access:** Public

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

---

### Logout
Invalidates the user's refresh token.

**Endpoint:** `POST /auth/logout`

**Access:** Private (Authenticated users only)

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### Get Current User
Retrieves the currently authenticated user's profile.

**Endpoint:** `GET /auth/me`

**Access:** Private

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@springfield.edu",
      "role": "institute_admin",
      "instituteId": "uuid",
      "avatarUrl": null,
      "batchId": null,
      "isActive": true,
      "emailVerified": false,
      "lastLogin": "2026-02-13T12:00:00.000Z"
    }
  }
}
```

---

### Update Profile
Updates the current user's profile information.

**Endpoint:** `PATCH /auth/profile`

**Access:** Private

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "name": "John Smith",
  "email": "johnsmith@springfield.edu"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Smith",
      "email": "johnsmith@springfield.edu",
      "role": "institute_admin"
    }
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": [],
    "timestamp": "2026-02-13T12:00:00.000Z"
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `AUTHENTICATION_ERROR` | 401 | Authentication failed or token invalid |
| `AUTHORIZATION_ERROR` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT_ERROR` | 409 | Resource already exists |
| `TOO_MANY_REQUESTS` | 429 | Rate limit exceeded |
| `INTERNAL_ERROR` | 500 | Internal server error |

---

## Rate Limiting

- **Authentication endpoints:** 5 requests per 15 minutes
- **General API endpoints:** 100 requests per 15 minutes

When rate limit is exceeded, you'll receive a `429 Too Many Requests` response.

---

## Validation Rules

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%*?&)

### Email Requirements
- Must be a valid email format
- Must be unique within an institute

---

## Additional Endpoints (Coming Soon)

The following endpoints are planned for future implementation:

### Users
- `GET /users` - List users
- `POST /users` - Create user
- `GET /users/:id` - Get user details
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Institutes
- `GET /institutes` - Get institute details
- `PATCH /institutes` - Update institute
- `GET /institutes/stats` - Get statistics

### Batches
- `GET /batches` - List batches
- `POST /batches` - Create batch
- `GET /batches/:id` - Get batch details
- `PATCH /batches/:id` - Update batch
- `DELETE /batches/:id` - Delete batch

### Tests
- `GET /tests` - List tests
- `POST /tests` - Create test
- `GET /tests/:id` - Get test details
- `PATCH /tests/:id` - Update test
- `DELETE /tests/:id` - Delete test
- `POST /tests/:id/assign` - Assign test
- `POST /tests/:id/upload-question-paper` - Upload question paper

### Submissions
- `GET /submissions` - List submissions
- `POST /submissions` - Submit answer
- `GET /submissions/:id` - Get submission details
- `PATCH /submissions/:id/evaluate` - Evaluate submission
- `POST /submissions/:id/upload-answer` - Upload answer

### Notifications
- `GET /notifications` - Get notifications
- `GET /notifications/unread-count` - Count unread
- `PATCH /notifications/:id/read` - Mark as read
- `PATCH /notifications/read-all` - Mark all as read

### Reports
- `GET /reports/student/:studentId` - Student report
- `GET /reports/test/:testId/analytics` - Test analytics
- `GET /reports/institute/performance` - Institute performance

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "instituteName": "Test Academy",
    "instituteEmail": "admin@test.edu",
    "adminName": "Admin User",
    "adminEmail": "admin@test.edu",
    "password": "SecurePass123!"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.edu",
    "password": "SecurePass123!"
  }'
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer <your_access_token>"
```

---

## WebSocket Events (Planned)

Real-time notifications will be implemented using Socket.IO:

### Server → Client Events
- `notification:new` - New notification
- `test:assigned` - Test assigned
- `submission:evaluated` - Submission evaluated
- `test:deadline-approaching` - Deadline reminder

### Client → Server Events
- `notification:read` - Mark notification as read
- `subscribe:notifications` - Subscribe to notifications

---

## Support

For API support and questions:
- GitHub: https://github.com/your-org/gradegleam
- Email: support@gradegleam.com

---

**Last Updated:** February 13, 2026
