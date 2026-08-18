# Gym MCP Backend

Spring Boot 3 / Java 17 REST backend for exercises, gym members, check-in/check-out records, current attendance count, and JWT login.

## Architecture

Layered package structure under `com.example.app`: REST controllers, validated DTOs, transactional services, Spring Data JPA repositories, PostgreSQL entities, and JWT security utilities. `Member` has a one-to-many relationship with `CheckInRecord`; each record has a required member, check-in timestamp, and optional check-out timestamp.

## Run locally

Prerequisites: Java 17, Maven, and PostgreSQL available with the configured database.

```bash
chmod +x ./start.sh
bash ./start.sh
```

The API runs on `http://localhost:35459`. Swagger UI is at `http://localhost:35459/docs`, OpenAPI JSON at `/api-docs`, and actuator health at `/actuator/health`.

Seed login: `admin` / `password123`.

## Docker

```bash
docker compose up --build
```

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Simple health response |
| GET | `/actuator/health` | Actuator health |
| POST | `/api/v1/auth/login` | Login and receive a 60-minute HS256 JWT |
| POST | `/api/v1/auth/register` | Create a login account |
| GET/POST | `/api/v1/exercises` | List/create exercises |
| GET/PUT/DELETE | `/api/v1/exercises/{id}` | Read/update/delete an exercise |
| GET/POST | `/api/v1/members` | List/create members |
| GET/PUT/DELETE | `/api/v1/members/{id}` | Read/update/delete a member |
| GET/POST | `/api/v1/check-ins` | List records/check a member in |
| PUT | `/api/v1/check-ins/{memberId}/check-out` | Check a member out |
| GET | `/api/v1/check-ins/current-count` | Current number present |
| GET | `/docs` | Swagger UI |
| GET | `/api-docs` | OpenAPI JSON |

List endpoints support offset pagination with `offset` (default `0`) and `limit` (default `20`, maximum `100`).

## Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `JWT_SECRET` | HS256 signing secret (minimum 32 characters recommended) | Safe development fallback |
| `SPRING_DATASOURCE_URL` | PostgreSQL JDBC URL | `jdbc:postgresql://localhost:5432/gen_f09c5efcf1ef` |
| `SPRING_DATASOURCE_USERNAME` | Database username | `myuser` |
| `SPRING_DATASOURCE_PASSWORD` | Database password | `mypassword` |

All routes are permit-all for development convenience. JWTs are issued and can be supplied as `Authorization: Bearer <token>`; no refresh-token or RBAC flows are present.

## Verification

```bash
mvn compile -q
mvn package -DskipTests -q
java -version
```

No automated API test suite is configured. The generated `api_test_report.xlsx` records endpoints as skipped because the requested workflow performs compilation verification only.
