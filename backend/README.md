# GradeGleam Backend API

Production-ready backend for GradeGleam, an educational test management SaaS platform with multi-tenancy, real-time notifications, and comprehensive role-based access control.

## 📋 Overview

- **Framework:** Express.js with TypeScript
- **Database:** PostgreSQL with TypeORM
- **Cache/Sessions:** Redis
- **Real-time:** Socket.IO
- **File Storage:** AWS S3
- **Authentication:** JWT (Access + Refresh tokens)
- **API Documentation:** Swagger/OpenAPI
- **Testing:** Jest + Supertest

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- AWS Account (for S3)
- SMTP Server (for emails)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your configuration

# Run database migrations
npm run migration:run

# Start development server
npm run dev
```

### Using Docker

```bash
# Start all services (Postgres, Redis, Backend)
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop all services
docker-compose down
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── env.ts       # Environment validation
│   │   └── database.ts  # TypeORM configuration
│   ├── entities/        # Database entities
│   │   ├── Institute.ts
│   │   ├── User.ts
│   │   ├── Batch.ts
│   │   ├── Test.ts
│   │   ├── TestAssignment.ts
│   │   ├── Submission.ts
│   │   ├── Notification.ts
│   │   ├── RefreshToken.ts
│   │   └── AuditLog.ts
│   ├── modules/         # Feature modules
│   │   ├── auth/
│   │   ├── users/
│   │   ├── institutes/
│   │   ├── tests/
│   │   ├── submissions/
│   │   ├── batches/
│   │   ├── notifications/
│   │   ├── reports/
│   │   └── files/
│   ├── middleware/      # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   ├── utils/           # Utility functions
│   │   ├── jwt.ts
│   │   ├── password.ts
│   │   ├── logger.ts
│   │   └── AppError.ts
│   ├── gateways/        # WebSocket gateways
│   ├── migrations/      # Database migrations
│   └── index.ts         # Application entry point
├── tests/               # Test files
│   ├── unit/
│   └── integration/
├── logs/                # Application logs
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose setup
├── tsconfig.json        # TypeScript configuration
├── package.json
└── .env.example         # Environment variables template
```

## 🔑 Environment Variables

See `.env.example` for all required environment variables:

- **Server:** NODE_ENV, PORT, API_VERSION
- **Database:** DATABASE_HOST, DATABASE_PORT, DATABASE_USERNAME, DATABASE_PASSWORD, DATABASE_NAME
- **Redis:** REDIS_HOST, REDIS_PORT, REDIS_PASSWORD
- **JWT:** JWT_SECRET, JWT_REFRESH_SECRET, JWT_ACCESS_EXPIRY, JWT_REFRESH_EXPIRY
- **AWS S3:** AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, S3_BUCKET_NAME
- **Email:** SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM
- **Security:** RATE_LIMIT_WINDOW_MS, RATE_LIMIT_MAX_REQUESTS, MAX_FILE_SIZE

## 📊 Database Schema

### Core Tables

1. **institutes** - Multi-tenant root entity
2. **users** - Students, teachers, and admins
3. **batches** - Student grouping (e.g., "Grade 10-A")
4. **tests** - Test/exam definitions
5. **test_assignments** - Test-to-batch/student mapping
6. **submissions** - Student answers and evaluation
7. **notifications** - In-app notifications
8. **refresh_tokens** - JWT refresh token storage
9. **audit_logs** - Action tracking for compliance

## 🔐 Authentication Flow

1. **Registration:** POST `/api/v1/auth/register`
   - Creates institute + admin user
   - Returns access + refresh tokens

2. **Login:** POST `/api/v1/auth/login`
   - Validates credentials
   - Returns access (15min) + refresh (7d) tokens

3. **Refresh:** POST `/api/v1/auth/refresh`
   - Exchanges refresh token for new access token

4. **Logout:** POST `/api/v1/auth/logout`
   - Invalidates refresh token

## 🛡️ Security Features

- **Password Hashing:** bcrypt with 10 rounds
- **JWT Tokens:** Separate secrets for access and refresh
- **Rate Limiting:** 100 req/15min (general), 5 req/15min (auth)
- **Helmet.js:** Security headers
- **CORS:** Restricted to frontend origin
- **Input Validation:** Zod schemas for all endpoints
- **SQL Injection Prevention:** Parameterized queries via TypeORM
- **Multi-tenancy:** Row-level security via institute_id

## 📡 API Endpoints (Planned)

### Authentication
- `POST /api/v1/auth/register` - Register institute
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user

### Institutes
- `GET /api/v1/institutes` - Get institute details
- `PATCH /api/v1/institutes` - Update institute
- `GET /api/v1/institutes/stats` - Institute statistics

### Users
- `GET /api/v1/users` - List users (filterable)
- `POST /api/v1/users` - Create user
- `GET /api/v1/users/:id` - Get user details
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Deactivate user

### Batches
- `GET /api/v1/batches` - List batches
- `POST /api/v1/batches` - Create batch
- `GET /api/v1/batches/:id` - Get batch with students
- `PATCH /api/v1/batches/:id` - Update batch
- `DELETE /api/v1/batches/:id` - Delete batch

### Tests
- `POST /api/v1/tests` - Create test
- `GET /api/v1/tests` - List tests (role-filtered)
- `GET /api/v1/tests/:id` - Get test details
- `PATCH /api/v1/tests/:id` - Update test
- `DELETE /api/v1/tests/:id` - Delete test
- `POST /api/v1/tests/:id/upload-question-paper` - Upload PDF
- `POST /api/v1/tests/:id/assign` - Assign to batches/students

### Submissions
- `POST /api/v1/submissions` - Submit answer
- `GET /api/v1/submissions` - List submissions
- `GET /api/v1/submissions/:id` - Get submission details
- `PATCH /api/v1/submissions/:id/evaluate` - Evaluate submission
- `POST /api/v1/submissions/:id/upload-answer` - Upload answer PDF

### Notifications
- `GET /api/v1/notifications` - Get user notifications
- `GET /api/v1/notifications/unread-count` - Count unread
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `PATCH /api/v1/notifications/read-all` - Mark all as read

### Reports
- `GET /api/v1/reports/student/:studentId` - Student report card
- `GET /api/v1/reports/test/:testId/analytics` - Test analytics
- `GET /api/v1/reports/institute/performance` - Institute-wide performance

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build            # Build for production
npm start                # Start production server

# Database
npm run typeorm          # Run TypeORM CLI
npm run migration:generate  # Generate migration
npm run migration:run    # Run migrations
npm run migration:revert # Revert last migration

# Testing
npm test                 # Run tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report

# Linting
npm run lint             # Check code style
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- auth.test.ts
```

## 🚢 Deployment

### Production Checklist

- [ ] Set NODE_ENV=production
- [ ] Use strong JWT secrets (32+ characters)
- [ ] Configure proper CORS origins
- [ ] Set up SSL/TLS certificates
- [ ] Enable database backups
- [ ] Configure monitoring (Sentry)
- [ ] Set up log aggregation
- [ ] Review rate limits
- [ ] Test disaster recovery

### Docker Deployment

```bash
# Build image
docker build -t gradegleam-backend .

# Run with docker-compose
docker-compose -f docker-compose.yml up -d

# Check logs
docker-compose logs -f backend
```

## 📝 Development Status

### ✅ Completed
- Project structure and configuration
- TypeScript setup with strict mode
- Database entities (all 11 tables)
- Environment configuration with Zod validation
- JWT utilities and middleware
- Authentication middleware
- Error handling middleware
- Validation middleware
- Password utilities with bcrypt
- Winston logging setup
- Docker and docker-compose configuration

### 🚧 In Progress
- Authentication module (register, login, refresh)
- User management APIs
- Institute management APIs
- Batch management APIs
- Test management APIs
- File upload with S3
- Submission workflow
- Real-time notifications with Socket.IO
- Report generation
- Swagger API documentation
- Unit and integration tests

## 🤝 Contributing

1. Follow TypeScript strict mode
2. Use conventional commits
3. Write tests for new features
4. Update documentation
5. Follow ESLint rules

## 📄 License

MIT License - see LICENSE file

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@gradegleam.com

---

**Built with ❤️ by the GradeGleam Team**
