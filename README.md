# Gym MCP Backend

Spring Boot 3 / Java 17 REST API for exercises, gym members, check-in/check-out records, current gym presence, and JWT login. Data is stored in PostgreSQL.

## Architecture

- **Controllers** expose versioned REST endpoints and OpenAPI annotations.
- **Services** contain CRUD, login, and attendance rules (one active check-in per member).
- **Repositories** use Spring Data JPA.
- **Entities** model exercises, members, attendance records, and login accounts. A member has many check-in records.
- **Security** issues HS256 JWTs valid for 60 minutes. Per the development configuration, all routes are permitted by the filter chain.
- **Validation** uses Jakarta Bean Validation on request bodies and pagination parameters.

## Run locally

Requirements: JDK 17+, Maven 3.9+, and PostgreSQL available using the configured database.

```bash
chmod +x ./start.sh
bash ./start.sh
```

The application listens on `http://localhost:48545`. Swagger UI is at `http://localhost:48545/docs`, OpenAPI JSON at `http://localhost:48545/api-docs`, and actuator health at `http://localhost:48545/actuator/health`.

Seeded users are `admin`, `staff`, and `trainer`; each uses password `password`.

## Docker

```bash
docker compose up --build
```

This starts PostgreSQL and the API. Persisted database data uses the `gym_postgres_data` volume.

## API endpoints

All business endpoints use the `/api/v1` prefix. List endpoints accept `offset` (default `0`) and `limit` (default `20`).

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register an account and return a JWT |
| POST | `/api/v1/auth/login` | Log in and return a JWT |
| GET | `/api/v1/exercises` | List exercises |
| POST | `/api/v1/exercises` | Create an exercise |
| GET | `/api/v1/exercises/{id}` | Get an exercise |
| PUT | `/api/v1/exercises/{id}` | Update an exercise |
| DELETE | `/api/v1/exercises/{id}` | Delete an exercise |
| GET | `/api/v1/members` | List members |
| POST | `/api/v1/members` | Create a member |
| GET | `/api/v1/members/{id}` | Get a member |
| PUT | `/api/v1/members/{id}` | Update a member |
| DELETE | `/api/v1/members/{id}` | Delete a member |
| POST | `/api/v1/check-ins/members/{memberId}/check-in` | Check in a member |
| POST | `/api/v1/check-ins/members/{memberId}/check-out` | Check out a member |
| GET | `/api/v1/check-ins` | List attendance records |
| GET | `/api/v1/check-ins/present-count` | Count currently checked-in members |
| GET | `/health` | Lightweight API health check |
| GET | `/actuator/health` | Spring Boot health indicator |

## Environment variables

| Variable | Default / configuration | Purpose |
|---|---|---|
| `JWT_SECRET` | Safe development fallback | HS256 signing secret; set a strong secret in production |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/gen_eb514c38aa4f` | PostgreSQL JDBC URL |
| `SPRING_DATASOURCE_USERNAME` | `myuser` | Database username |
| `SPRING_DATASOURCE_PASSWORD` | `mypassword` | Database password |

## Build and verification

```bash
mvn compile -q
mvn package -DskipTests -q
```

No automated testing framework was requested. Delivery verification consists of two clean Maven compilation checks and JDK availability verification.
