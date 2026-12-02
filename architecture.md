# CI/CD Pipeline Architecture

## Workflow diagram

The workflow starts for pushes to `main`, `feature/*`, and `bugfix/*`, and for pull requests targeting `main`.

```mermaid
flowchart TD
    A[Push to main, feature or bugfix branch / PR to main] --> B[GitHub Actions starts]
    B --> C[Code Quality: ESLint and Prettier]
    B --> D[Automated Tests: Jest + PostgreSQL]
    B --> E[Build: React, Node.js and Docker images]

    C --> F{All three jobs successful?}
    D --> F
    E --> F

    F -->|No| G[Stop: report failed checks]
    F -->|Yes| H{Push event to main?}

    H -->|No| I[CI complete: wait for review and merge]
    H -->|Yes| J[Deploy job: simulated deployment]
    J --> K[Deployment step completed]
```

## Pipeline decisions

- **Triggers:** Pushes to `main`, `feature/*`, and `bugfix/*`; pull requests targeting `main`.
- **Parallel jobs:** Code quality, automated tests, and application/Docker builds run independently and can execute at the same time.
- **Dependencies:** The deploy job uses `needs: [lint, test, build]`, so it waits for all three jobs to succeed.
- **Testing:** Jest tests run against a temporary PostgreSQL 16 service with a readiness health check.
- **Dependency installation:** Each job runs `npm ci` on its own GitHub-hosted runner.
- **Caching:** `actions/setup-node` uses `cache: npm` to reuse npm's downloaded package data. The lockfile is used to identify the dependency set; the cache does not share the installed `node_modules` folder between jobs.
- **Build:** The build job compiles the React frontend and Node.js backend and builds Docker images for both.
- **Deployment condition:** Deployment runs only after all checks pass and the event is a push to `main`. Feature-branch pushes and pull-request runs do not deploy.
- **Deployment implementation:** The current deploy step is a simulation, as permitted by the assignment. The Docker images are built but are not pushed to a registry or deployed by this demo.
- **Production protection:** The workflow declares the `production` GitHub Environment. Required reviewers and other protection rules must also be configured in repository Settings → Environments → production; the YAML declaration alone does not enable manual approval.
- **Failure handling:** A failed lint, test, or build job prevents the deploy job from running. The concurrency setting can cancel an older run when a newer run starts for the same Git reference.
