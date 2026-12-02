# CI/CD Pipeline Design Decisions

## 1. Project and Assumptions

The example application is an online booking platform with a React and TypeScript frontend, a Node.js and TypeScript backend, PostgreSQL, npm, Jest, ESLint, Prettier, and Docker.

The implementation makes these assumptions:

- The repository uses `main` as its integration branch.
- Developers work on `feature/*` and `bugfix/*` branches and open pull requests targeting `main`.
- Node.js 24 and npm are used in the workflow.
- PostgreSQL 16 is started as a temporary GitHub Actions service for automated tests.
- Docker images are built for the frontend and backend.
- Deployment is simulated with an `echo` command, which is permitted by the assignment. No cloud account or deployment credentials are required.

## 2. Workflow Triggers

The workflow runs when:

- Code is pushed to `main`, `feature/*`, or `bugfix/*`.
- A pull request targeting `main` is opened or updated.

This gives developers feedback while they work on a branch and checks proposed changes before they are merged. A push to `main` runs the checks again after the merge.

The deploy job has an additional condition: it only runs for a push event to `main`. Therefore, a feature-branch push or pull-request run performs CI checks but does not deploy.

## 3. Jobs and Parallel Execution

The workflow has four jobs:

- **`lint`:** Runs ESLint and Prettier checks. It has no job dependencies.
- **`test`:** Runs Jest tests against PostgreSQL. It has no job dependencies.
- **`build`:** Builds the frontend and backend and builds both Docker images. It has no job dependencies.
- **`deploy`:** Runs the simulated deployment. It depends on `lint`, `test`, and `build`.

The `lint`, `test`, and `build` jobs do not depend on one another, so GitHub Actions can run them in parallel on separate runners. They check different things and do not need each other's output.

The `deploy` job uses `needs: [lint, test, build]`. This makes deployment wait until all three CI jobs have completed successfully. If one fails, deployment is skipped.

## 4. Dependency Installation and Caching

Each job checks out the repository and runs `npm ci`. GitHub-hosted jobs run on separate, temporary runners, so they do not share an installed `node_modules` directory. Installing dependencies in each job keeps the jobs independent and reproducible.

The workflow uses `actions/setup-node` with `cache: npm`. This caches npm's downloaded package data, using the lockfile as the cache key input. When the lockfile has not changed, a later run can reuse cached downloads and reduce installation time. When dependencies change and `package-lock.json` changes, the cache key changes and npm uses the new dependency set.

This cache does not share the installed `node_modules` directory between jobs. The Dockerfiles also run `npm ci` inside their build stages.

## 5. Build Outputs and Artifacts

The build job compiles the React frontend and TypeScript backend, then builds the `booking-frontend` and `booking-backend` Docker images.

For this assignment, the deploy job only prints a successful simulated-deployment message. It does not need the Docker images, so the workflow does not upload build artifacts or transfer images between jobs. The Docker images created by the build job remain on that job's runner and are not published to a registry.

For a real deployment, the build job should tag the images with the commit SHA, push them to a container registry (for example, GitHub Container Registry), and the deploy job should pull that exact image version. This avoids rebuilding different code during deployment and makes rollback easier.

## 6. PostgreSQL Testing

The test job starts a PostgreSQL 16 service container with a dedicated test database and user. A `pg_isready` health check makes the database readiness explicit. The job sets `DATABASE_URL` to connect the backend tests to that service.

The database credentials in this workflow are test-only values for an ephemeral database. They are not production credentials. A production database password must never be committed to the repository; it should be stored as a protected GitHub Environment secret or in the cloud secret manager.

## 7. Failure Handling

The workflow treats lint, formatting, test, and build failures as blockers:

- If ESLint or Prettier fails, the lint job fails.
- If a Jest test fails or PostgreSQL is unavailable, the test job fails.
- If either application build or a Docker image build fails, the build job fails.
- The deploy job requires all three CI jobs to succeed, so a failed check prevents deployment.

The workflow also uses a concurrency group based on the workflow and Git reference, with `cancel-in-progress: true`. When a newer run starts for the same reference, an older in-progress run can be cancelled. This avoids spending runner time on outdated commits. Different branches have different references and do not cancel each other's runs.

## 8. Deployment and Production Protection

Deployment is kept as a separate job in the same workflow because it depends on successful CI but has a different purpose and stricter trigger. It runs only after a push to `main` and after all three CI jobs pass.

The job declares the GitHub Environment `production`. To require human approval, repository administrators must configure required reviewers and any other protection rules under **Settings → Environments → production**. Declaring the environment in YAML alone does not automatically enable an approval requirement.

The current deployment step is intentionally simulated. A real deployment would use environment-scoped secrets, least-privilege permissions, immutable image tags, a health check, and a rollback strategy.

## 9. Design Trade-offs

This design is easy to understand and demonstrates parallel execution, dependencies, caching, automated tests, Docker builds, and a gated deployment. It uses separate jobs to make failures clear and to allow the independent checks to run concurrently.

The trade-off is that each job installs dependencies independently, and the current simulated deployment does not publish or deploy the Docker images. For a larger production system, image publishing, artifact handling, staging, deployment verification, and rollback would be added.
