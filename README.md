# Booking Platform — CI/CD Pipeline

A demonstration of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using **GitHub Actions** for an online booking platform.

This project was developed as part of the GitHub Actions Pipeline Design Challenge.

## 1. Project Overview

The project demonstrates how developers can automatically check, test, build, and prepare an application for deployment using GitHub Actions.

The demonstration application contains:

- A React frontend with a booking form.
- A Node.js backend using Express.
- A PostgreSQL database connection.
- Automated tests using Jest and Supertest.
- Code quality checks using ESLint and Prettier.
- Docker images for the frontend and backend.

The booking form is currently a frontend demonstration. The backend exposes health-check endpoints and checks PostgreSQL connectivity; booking submissions are not yet saved as database records.

## 2. Technology Stack

- **Frontend:** React and TypeScript
- **Backend:** Node.js, Express, and TypeScript
- **Database:** PostgreSQL
- **Package manager:** npm
- **Testing:** Jest and Supertest
- **Code quality:** ESLint and Prettier
- **Containerization:** Docker
- **CI/CD:** GitHub Actions

## 3. Project Structure

```text
github-actions-pipeline-challenge/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── index.html
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   │   ├── app.test.ts
│   │   └── database.test.ts
│   ├── Dockerfile
│   └── tsconfig.json
├── pipeline-architecture.drawio
├── architecture.md
├── decisions.md
├── scenario-answers.md
├── package.json
├── package-lock.json
├── jest.config.js
├── eslint.config.mjs
└── README.md
```

## 4. Getting Started

### Prerequisites

Install the following tools:

- Node.js 24 or later
- npm
- Docker Desktop
- Git

### Clone the repository

```bash
git clone https://github.com/sameerahmed772/github-actions-pipeline-challenge.git
cd github-actions-pipeline-challenge
```

### Install dependencies

```bash
npm ci
```

## 5. Running the Application Locally

### Start PostgreSQL

Start a local PostgreSQL container:

```bash
docker run -d \
  --name booking-postgres \
  -e POSTGRES_USER=booking_user \
  -e POSTGRES_PASSWORD=booking_password \
  -e POSTGRES_DB=booking_test \
  -p 5432:5432 \
  postgres:16
```

Wait until PostgreSQL is ready:

```bash
docker ps
```

### Run the backend

In one terminal, set the database connection string and build the backend:

```bash
export DATABASE_URL="postgresql://booking_user:booking_password@localhost:5432/booking_test"
npm run build:backend
node backend/dist/server.js
```

The backend runs at `http://localhost:3000`.

Available endpoints:

- `GET /health` checks whether the backend is responding.
- `GET /db-health` checks whether the backend can connect to PostgreSQL.

### Run the frontend

In another terminal:

```bash
npx vite frontend --config frontend/vite.config.ts
```

Open `http://localhost:5173` in your browser.

## 6. Running Quality Checks and Tests

Run ESLint:

```bash
npm run lint
```

Check formatting with Prettier:

```bash
npm run format:check
```

Run Jest tests. PostgreSQL must be running, and the test process needs the database connection string:

```bash
DATABASE_URL="postgresql://booking_user:booking_password@localhost:5432/booking_test" npm test
```

Build the frontend and backend:

```bash
npm run build
```

## 7. Building Docker Images

Build the frontend image:

```bash
docker build -f frontend/Dockerfile -t booking-frontend .
```

Build the backend image:

```bash
docker build -f backend/Dockerfile -t booking-backend .
```

Run the frontend container:

```bash
docker run -d --name booking-frontend -p 8080:80 booking-frontend
```

Run the backend container:

```bash
docker run -d --name booking-backend \
  -p 3001:3000 \
  -e DATABASE_URL="postgresql://booking_user:booking_password@host.docker.internal:5432/booking_test" \
  booking-backend
```

The backend container uses `host.docker.internal` to reach a PostgreSQL port published by Docker Desktop on the Mac host.

## 8. GitHub Actions CI/CD Pipeline

The workflow is defined in `.github/workflows/ci-cd.yml`.

### Workflow triggers

- Pushes to `main`, `feature/*`, and `bugfix/*` branches.
- Pull requests targeting `main`.

### Pipeline jobs

**Code Quality**

- Installs dependencies.
- Runs ESLint.
- Checks formatting with Prettier.

**Automated Tests**

- Starts a temporary PostgreSQL 16 service container.
- Runs Jest tests against the test database.

**Build Application**

- Builds the React frontend.
- Compiles the Node.js backend.
- Builds frontend and backend Docker images.

**Deploy Application**

- Waits for the first three jobs to succeed.
- Runs only for a push to `main`.
- Uses a simulated deployment, as permitted by the assignment.

The Code Quality, Automated Tests, and Build Application jobs can run in parallel. The Deploy Application job uses `needs` to wait for all three jobs. If any required job fails, deployment is skipped.

The workflow uses `actions/setup-node` with `cache: npm` to cache downloaded npm package data based on the lockfile. Each job still runs `npm ci` on its own runner.

The Docker images are built but are not pushed to a container registry. The deployment step is a simulation, not a real cloud deployment.

## 9. Assignment Deliverables

- [Editable pipeline diagram (Draw.io)](pipeline-architecture.drawio)
- [Pipeline Architecture and Flow](architecture.md)
- [Design Decisions and Explanations](decisions.md)
- [Scenario Answers](scenario-answers.md)
- [GitHub Actions Workflow](.github/workflows/ci-cd.yml)

## 10. Notes

This is an educational demonstration project. It shows the CI/CD checks and Docker image builds locally and in GitHub Actions. It does not include a live production hosting environment or persistent booking creation.

**Author:** sameerahmed772  
**Project:** GitHub Actions Pipeline Design Challenge  
**Repository:** https://github.com/sameerahmed772/github-actions-pipeline-challenge
