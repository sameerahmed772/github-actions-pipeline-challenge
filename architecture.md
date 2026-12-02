# CI/CD Pipeline Architecture

## Workflow

```mermaid
flowchart TD
    A[Developer pushes code] --> B[GitHub Actions]
    B --> C[Lint and Formatting]
    B --> D[Automated Tests]
    B --> E[Build Frontend and Backend]

    C --> F{All checks successful?}
    D --> F
    E --> F

    F -->|No| G[Stop pipeline and report failure]
    F -->|Yes| H{Is this a push to main?}

    H -->|No| I[Wait for PR approval and merge]
    H -->|Yes| J[Deploy application]
    J --> K[Deployment successful]
```

## Pipeline decisions

- Triggers: Pull requests targeting main and pushes to main.
- Linting, testing and building run in parallel.
- Tests use PostgreSQL as a service.
- Each job installs dependencies using npm.
- npm dependencies are cached to improve execution time.
- Deployment runs only after all checks pass and code reaches main.
- Production deployment uses GitHub Environment protection.
- A simulated deployment is sufficient for this assignment.

```

```
