# Shoofly Backend

A Node.js backend API for the Shoofly delivery application, providing services for delivery requests, offers, and user management.

## Features

- **User Authentication** - JWT-based authentication system
- **Delivery Requests** - Create and manage delivery requests
- **Delivery Offers** - Drivers can make offers on delivery requests
- **Real-time Updates** - WebSocket support for live updates
- **Location Services** - Google Maps integration for routing
- **File Uploads** - Support for image and document uploads
- **Database** - PostgreSQL with Knex.js migrations

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Knex.js
- **Authentication**: JWT
- **Validation**: Joi
- **File Upload**: Multer
- **Maps**: Google Maps API
- **Containerization**: Docker & Docker Compose

## Project Structure

```
shoofly-backend/
├── src/
│   ├── config/        # Database, environment, and maps configuration
│   ├── controllers/   # Route handlers (auth, request, offer, delivery)
│   ├── services/      # Business logic layer
│   ├── routes/        # Express route definitions
│   ├── middlewares/   # Custom middleware (auth, upload, validation)
│   ├── validators/    # Joi validation schemas
│   └── utils/         # Helper functions and utilities
├── database/
│   ├── migrations/    # Database schema migrations
│   └── seeds/         # Database seed data
├── .env.example       # Environment variables template
├── docker-compose.yml # Development environment setup
├── Dockerfile         # Container configuration
└── README.md          # This file
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 13+
- Docker and Docker Compose (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/elmahdy000/shoofly-backend.git
   cd shoofly-backend
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials and JWT secret
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up the database**
   ```bash
   npm run migrate
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

### Using Docker

1. **Start all services**
   ```bash
   docker-compose up -d
   ```

2. **Run migrations and seeds**
   ```bash
   docker-compose exec app npm run migrate
   docker-compose exec app npm run seed
   ```

## Environment Variables

Copy `.env.example` to `.env` and configure the following:

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 5432 |
| `DB_NAME` | Database name | shoofly_db |
| `DB_USER` | Database user | postgres |
| `DB_PASSWORD` | Database password | - |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRES_IN` | JWT expiration time | 7d |
| `PORT` | Server port | 3000 |
| `GOOGLE_MAPS_API_KEY` | Google Maps API key | - |

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token

### Delivery Requests
- `GET /api/requests` - List delivery requests
- `POST /api/requests` - Create delivery request
- `GET /api/requests/:id` - Get specific request
- `PUT /api/requests/:id` - Update request
- `DELETE /api/requests/:id` - Delete request

### Delivery Offers
- `GET /api/offers` - List offers
- `POST /api/offers` - Create offer
- `PUT /api/offers/:id/accept` - Accept offer
- `PUT /api/offers/:id/reject` - Reject offer

### Deliveries
- `GET /api/deliveries` - List deliveries
- `PUT /api/deliveries/:id/status` - Update delivery status

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload
- `npm run migrate` - Run database migrations
- `npm run migrate:rollback` - Rollback last migration
- `npm run seed` - Run database seeds
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Database

The application uses PostgreSQL with Knex.js for migrations and query building.

**Run migrations:**
```bash
npm run migrate
```

**Create new migration:**
```bash
npx knex migrate:make migration_name
```

**Seed database:**
```bash
npm run seed
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Deployment

### Production Environment

1. Set `NODE_ENV=production` in your environment
2. Configure production database credentials
3. Set a strong `JWT_SECRET`
4. Configure Google Maps API key
5. Set up proper logging and monitoring

### Docker Production

```bash
# Build production image
docker build -t shoofly-backend .

# Run container
docker run -p 3000:3000 --env-file .env shoofly-backend
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@shoofly.com or create an issue in this repository.
