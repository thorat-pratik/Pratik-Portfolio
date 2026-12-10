# Pratik Portfolio

A responsive personal portfolio website served by Spring Boot. The app uses in-memory sample profile data and does not require a database, Docker, or Kubernetes.

## Run locally

Requirements: Java 17 and Maven.

From this directory, run:

```bash
mvn spring-boot:run
```

Open [http://localhost:8080](http://localhost:8080) to view the portfolio. The sample portfolio API is available at [http://localhost:8080/api/portfolio](http://localhost:8080/api/portfolio).

Set `PORT` to choose a different port. Edit `src/main/resources/static/profile-config.js` to update the displayed headline, work history, role details, technology tags, skills, certifications, links, and UPI ID. The page includes a dark/light theme toggle, a resume download, a hire section, and a UPI coffee contribution option. The QR code is generated from the configured UPI ID; the website does not receive payment status. Bajaj Finserv technology tags remain blank until confirmed. The API profile data is held in memory in `PortfolioService`.

## Project structure

- `src/main/resources/static` — portfolio page, styling, and small navigation script
- `src/main/java/com/pratik/portfolio/controller` — portfolio API endpoint
- `src/main/java/com/pratik/portfolio/service` — in-memory profile content
- `src/main/java/com/pratik/portfolio/model` — profile data models
