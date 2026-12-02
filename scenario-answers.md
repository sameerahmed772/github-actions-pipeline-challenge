# CI/CD Pipeline — Scenario Answers

## 1. Tests now take 15 minutes. How would you reduce pipeline time?

First, I would check the Jest output to find which tests take the longest. I would keep fast unit tests separate from slower integration tests, and run independent test groups in parallel using a GitHub Actions matrix or Jest sharding. I would also remove unnecessary repeated setup, use efficient test data and database fixtures, and keep the npm cache enabled.

I would not remove important tests just to make the workflow faster. The objective is to run the same useful checks more efficiently.

## 2. The team adds a staging environment. How would the deployment flow change?

I would add a staging deployment after the lint, test, and build jobs succeed. The application would first be deployed to staging, then smoke tests would check important endpoints such as `/health` and the database connection.

Production deployment would happen only after staging succeeds. I would protect the production GitHub Environment with required reviewers, so an authorised person approves the production release. The same image built and tested earlier should be promoted to production rather than rebuilding it.

The current assignment workflow only simulates production deployment; staging and real promotion would be an extension.

## 3. A developer pushes several commits quickly. Should all pipeline runs execute?

Not necessarily. The current workflow uses a concurrency group based on the workflow name and Git reference, with `cancel-in-progress: true`. When a newer commit is pushed to the same branch, GitHub Actions can cancel the older in-progress run and keep the latest run active.

This saves runner time and gives feedback on the newest code. Runs on different branches have different concurrency groups, so one developer's branch does not cancel another branch's run. For release or deployment workflows where every run must be preserved, I would use a separate concurrency policy.

## 4. Dependency installation is repeated in several jobs. Is there a better approach?

The current workflow uses `actions/setup-node` with `cache: npm` in each job. This reuses downloaded npm package data when the lockfile-based cache key matches, so npm does not need to download every package again.

Each GitHub Actions job has its own runner, so the installed `node_modules` directory is not automatically shared. We still run `npm ci` in each job to keep it reproducible and independent.

If installing dependencies became a major bottleneck, I could combine checks into fewer jobs or use a carefully designed reusable setup action. For build outputs, I could upload and download artifacts. For Docker deployment, I would publish an image to a registry and pass its immutable tag to the deploy job. Caching npm downloads is simpler than sharing `node_modules` between different operating-system runners.

## 5. A deployment fails halfway through. How would you reduce the risk of a broken environment?

I would deploy an immutable, versioned Docker image and keep the previous working version available. Before sending traffic to the new version, I would use a health check or staging validation. A blue-green or rolling deployment can reduce downtime because the previous version remains available while the new one is checked.

If the new deployment fails its health check, the pipeline should stop and roll back to the previous known-good image. Database migrations should be backward-compatible where possible, and important data should be backed up before risky changes. Production secrets should be stored in protected environment secrets rather than in the repository.

The assignment's deployment step is simulated, so automated rollback is a proposed production improvement, not something implemented in this demo.
