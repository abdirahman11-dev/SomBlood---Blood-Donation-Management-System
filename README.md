# SomBlood — Blood Donation Management System

SomBlood connects blood donors, hospitals, and administrators on one platform. Hospitals post urgent blood requests and manage inventory, donors browse open requests and track their donation history, and admins oversee users and network-wide stats.

The whole stack — database, backend API, and frontend — is containerized, so anyone can clone this repo and have it running locally in a couple of minutes with Docker.

## Tech stack

| Layer               | Technology                                                |
| ------------------- | --------------------------------------------------------- |
| Frontend            | React 19 + Vite, Tailwind CSS, Recharts, served via Nginx |
| Backend             | Spring Boot 3 (Java 21), Spring Security, JWT auth        |
| Database            | PostgreSQL 16                                             |
| DB Admin (optional) | pgAdmin 4                                                 |
| Orchestration       | Docker Compose                                            |

## Prerequisites

You only need **Docker** and **Docker Compose** installed — nothing else (no local Java, Node, or Postgres install required, since everything runs inside containers).

- [Install Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose) — Windows/macOS
- On Linux: install [Docker Engine](https://docs.docker.com/engine/install/) and the [Compose plugin](https://docs.docker.com/compose/install/linux/)

Check both are available:

```bash
docker --version
docker compose version
```

## Getting Started

### 1. Navigate to the directory where you want to store the repository

Open your terminal and move to your preferred location:

```bash
cd Desktop
```

### 2. Clone the repository

Clone the SomBlood Blood Donation Management System repository:

```bash
git clone https://github.com/abdirahman11-dev/SomBlood---Blood-Donation-Management-System.git
```

### 3. Navigate into the project directory

```bash
cd SomBlood---Blood-Donation-Management-System
```

### 2. Start the stack

From the project root (where `docker-compose.yml` lives), run:

```bash
docker compose up -d --build
```

What this does:

- `--build` builds fresh images for the `backend` and `frontend` services from their Dockerfiles (needed the first time, or any time their source code changes).
- `-d` runs everything in the background ("detached") so your terminal stays free.
- Docker Compose also pulls the `postgres:16` and `dpage/pgadmin4` images automatically the first time.

The first run takes a few minutes (Maven building the Java backend, npm installing and building the React frontend). Subsequent runs are much faster since Docker caches layers.

### 3. Check everything is running

```bash
docker compose ps
```

You should see four containers, all `Up`: `somblood-postgres`, `somblood-pgadmin`, `somblood-backend`, `somblood-frontend`.

### 4. Open the app

| Service                                | URL                   | Notes                                                     |
| -------------------------------------- | --------------------- | --------------------------------------------------------- |
| **Frontend (the app)**                 | http://localhost:3000 | Main UI — start here                                      |
| Backend API                            | http://localhost:8081 | REST API, used by the frontend                            |
| pgAdmin (optional)                     | http://localhost:5050 | Login: `abdirahman@somblood.so` / `abdirahman10`          |
| PostgreSQL (optional, for a DB client) | `localhost:5432`      | User/password: `postgres` / `postgres`, DB: `somblood_db` |

### 5. Seed initial data (first run only)

The database tables are created automatically on first boot (Hibernate `ddl-auto: update`), but they start **empty** — there's no admin account and no reference data (cities, blood types) yet. Load the provided seed script once, after the stack is up:

```bash
docker compose exec -T postgres psql -U postgres -d somblood_db < seed.sql
```

This creates:

- A default **admin** account — `admin@somblood.so` / `Admin@123` (change this password after your first login)
- Reference data for Somali cities and the standard blood type list

### 6. Log in

Go to http://localhost:3000, sign in with the admin account above (or register a new donor/hospital account), and explore the dashboard.

## Everyday commands

```bash
# View logs (all services, follow mode)
docker compose logs -f

# View logs for just one service
docker compose logs -f backend

# Stop everything (containers stop, data is kept)
docker compose down

# Stop everything AND wipe the database volume (fresh start)
docker compose down -v

# Rebuild after pulling new code / making changes
docker compose up -d --build
```

## Project structure

```
.
├── docker-compose.yml        # orchestrates all four containers
├── seed.sql                  # optional first-run seed data
├── somblood/                 # Spring Boot backend (Java 21, Maven)
│   └── Dockerfile
└── somblood-frontend/        # React + Vite frontend
    └── Dockerfile
```

## Troubleshooting

- **Port already in use** (3000 / 8081 / 5432 / 5050): stop whatever else is using that port, or edit the left-hand side of the port mapping in `docker-compose.yml` (e.g. `"3001:80"`) and re-run `docker compose up -d --build`.
- **Frontend loads but API calls fail**: give the backend a little longer to finish starting up (check with `docker compose logs -f backend`), then refresh.
- **Changes to the code aren't showing up**: make sure you ran `docker compose up -d --build` (with `--build`), not just `up -d`, so Docker rebuilds the image with your latest changes.

## License

Add your license of choice here.
