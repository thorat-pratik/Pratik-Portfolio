# Pratik Portfolio (Spring Boot + MongoDB)

This repository contains a backend portfolio application built with **Java 17**, **Spring Boot**, and **MongoDB**.

## Features
- REST API to fetch and create portfolio entries.
- Preloaded portfolio data (skills, education, projects, certifications).
- MongoDB persistence using Spring Data MongoDB.
- Dockerized setup for running app + database using Docker Compose.

## Tech Stack
- Java 17
- Spring Boot 3
- MongoDB
- Maven
- Docker / Docker Compose

## API Endpoints
- `GET /api/portfolio` → Fetch portfolio content
- `POST /api/portfolio` → Add/update a portfolio entry

## Run Locally (without Docker)
### 1) Start MongoDB
Make sure MongoDB is running locally on:
`mongodb://localhost:27017/pratik_portfolio`

Or set custom connection:
```bash
export MONGODB_URI="mongodb://<host>:<port>/<db>"
```

### 2) Build and run
```bash
mvn spring-boot:run
```

### 3) Test API
```bash
curl http://localhost:8080/api/portfolio
```

## Run with Docker Compose
### 1) Build and start containers
```bash
docker compose up --build
```

### 2) Verify API
```bash
curl http://localhost:8080/api/portfolio
```

### 3) Stop containers
```bash
docker compose down
```

To remove database volume too:
```bash
docker compose down -v
```

## Docker Files
- `Dockerfile` – Multi-stage build for Spring Boot jar image.
- `docker-compose.yml` – Runs app + MongoDB together.
- `.dockerignore` – Keeps Docker build context small.

## Project Structure
- `src/main/java/com/pratik/portfolio/controller` – REST Controller
- `src/main/java/com/pratik/portfolio/service` – Business service
- `src/main/java/com/pratik/portfolio/repository` – Mongo repository
- `src/main/java/com/pratik/portfolio/config` – Seed data loader
- `src/main/java/com/pratik/portfolio/model` – Domain models
