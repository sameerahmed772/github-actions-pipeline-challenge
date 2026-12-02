# Booking Platform — CI/CD Pipeline

A demonstration of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using **GitHub Actions** for an online booking platform.

This project was developed as part of the GitHub Actions Pipeline Design Challenge.

## 1. Project Overview

The project demonstrates how developers can automatically check, test, build and prepare an application for deployment using GitHub Actions.

The application contains:
- A React frontend with a booking form.
- A Node.js backend using Express.
- A PostgreSQL database connection.
- Automated tests using Jest.
- Code quality checks using ESLint and Prettier.
- Docker images for the frontend and backend.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL |
| Package Manager | npm |
| Testing | Jest + Supertest |
| Code Quality | ESLint + Prettier |
| Containerization | Docker |
| CI/CD | GitHub Actions |

## 3. Project Structure

```text
github-actions-pipeline-challenge/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── index.html
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   ├── Dockerfile
│   └── tsconfig.json
│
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

Make sure you have installed:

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

## 5. Running the Application

### Start PostgreSQL

```bash
docker run -d \
  --name booking-postgres \
  -e
