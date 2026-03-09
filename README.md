# Auth Project Solution

A full-stack authentication project built with:

- **Frontend:** React + Vite
- **Backend:** ASP.NET 8 Web API (C#)
- **Database:** PostgreSQL
- **Containers:** Docker + Docker Compose
- **Authentication:** JWT Bearer tokens
- **Tests:** Unit tests and integration tests

## Features

- Register a user
- Log in a user
- View authenticated user details
- Protected frontend route for user details
- Password hashing with BCrypt
- PostgreSQL persistence via Entity Framework Core
- Dockerized frontend, backend, and database
- Unit and integration test projects
- Simple build script

---

## How It Works

### Backend

The API exposes three endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/me`

When a user registers:

1. The password is hashed using BCrypt.
2. The user record is stored in PostgreSQL.
3. A JWT token is returned together with the created user details.

When a user logs in:

1. The email is matched against the database.
2. The password is verified against the stored hash.
3. A JWT token is returned if valid.

When the frontend calls `GET /api/users/me`:

1. The JWT token is sent in the `Authorization: Bearer <token>` header.
2. The API validates the token.
3. The API returns the authenticated user's first name, last name, and email.

### Frontend

The React app includes:

- **Register page**
- **Login page**
- **User Details page** (protected route)

The JWT token is stored in `localStorage` and used for authenticated API calls.

---

## Running the Application

### Prerequisites

- Docker Desktop
- Docker Compose

### Start everything

From the project root:

```bash
docker compose up --build
```

### Application URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`
- Backend API (Swagger): `http://localhost:8080/swagger`
- PostgreSQL: `localhost:5432`

---

## Environment Configuration

### Backend

The backend uses the following environment variables:

- `ConnectionStrings__DefaultConnection`
- `Jwt__Key`
- `Jwt__Issuer`
- `Jwt__Audience`

These are already configured in `docker-compose.yml` for local development.

---

## Database

PostgreSQL runs in Docker and the API automatically applies Entity Framework migrations on startup.

Default local database settings:

- Database: `authprojectdb`
- Username: `postgres`
- Password: `postgres`

---

## Tests

### Unit tests

```bash
cd backend
dotnet test tests/AuthProject.Api.Tests/AuthProject.Api.Tests.csproj
```

### Integration tests

```bash
cd backend
dotnet test tests/AuthProject.IntegrationTests/AuthProject.IntegrationTests.csproj
```

> Integration tests use an in-memory test host and do not require Docker.

---

## Build Script

A helper script is included:

```bash
./build.sh
```

It performs:

1. Frontend dependency installation and build
2. Backend restore/build/test
3. Docker Compose build

---

## Notes

- This solution uses a modular service-based structure in the backend for maintainability.
- A lightweight microservice-style separation is hinted at through clear boundaries between auth, user, infrastructure, and token services, while still keeping the solution efficient.
- The user details page is protected both on the frontend and backend.

---

## Git Steps

```bash
git init
git add .
git commit -m "Initial project solution"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

