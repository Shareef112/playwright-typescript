# Playwright TypeScript Test Automation

A TypeScript test framework using [Playwright Test](https://playwright.dev/docs/intro) for browser-based UI tests and API tests. It includes page objects, shared fixtures, data-driven login cases, schema validation, Docker Compose support, and Jenkins pipeline examples.

> **Public-repository safety:** use dedicated test environments and synthetic test accounts. Do not commit credentials, private URLs, tokens, or populated `.env` files.

## Contents

- [Requirements](#requirements)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Install and run locally](#install-and-run-locally)
- [Test selection](#test-selection)
- [Reports](#reports)
- [Docker](#docker)
- [Jenkins](#jenkins)
- [Publishing to GitHub](#publishing-to-github)
- [Troubleshooting](#troubleshooting)

## Requirements

- Node.js and npm. The Jenkins NodeJS pipeline in this repository is configured to use the Jenkins tool named `Node26`.
- Git.
- Docker Desktop with Docker Compose v2, if running the Docker workflow.
- A reachable test web application and API, with test credentials.

## Project structure

```text
api/
  clients/             API clients and shared HTTP handling
  schemas/             Zod request/response schemas
constants/             Shared UI and test constants
env/                   Environment templates and local environment files
fixtures/              Playwright page and API fixtures
pages/                 Page Object Model classes
testData/              Data-driven test input
tests/
  api/                 API tests
  web/                 Browser UI tests
utils/                 Environment, data, and test-data helpers
Dockerfile             Playwright test image
docker-compose.yml     Local containerized test runner
jenkinsfile            Jenkins pipeline using a Jenkins NodeJS installation
jenkinsfile-docker     Jenkins pipeline that builds/runs via Docker Compose
playwright.config.ts   Playwright projects, reporters, and shared options
```

## Configuration

The framework loads `env/.env.<TEST_ENV>`. `TEST_ENV` defaults to `qa`; only `qa` and `lab` are accepted.

1. Copy the committed template to the environment you want to use:

   **PowerShell**
   ```powershell
   Copy-Item env/.env.example env/.env.qa
   ```

   **Linux/macOS**
   ```sh
   cp env/.env.example env/.env.qa
   ```

2. Replace all placeholder values in the copied file. For the lab environment, copy it to `env/.env.lab` instead.

| Variable | Purpose |
| --- | --- |
| `BASE_URL` | Base URL of the web application under test |
| `EMAIL`, `PASSWORD` | Test account used by UI tests |
| `PRODUCT_NAME` | Product used by the end-to-end shopping test |
| `PRODUCT_QUANTITY`, `TOTAL_PRICE` | Expected quantity and total used by the shopping test |
| `API_BASE_URL` | Base URL of the API under test |
| `API_USERNAME`, `API_PASSWORD` | API authentication credentials |
| `API_TIMEOUT` | API request timeout in milliseconds; defaults to `30000` |

The API settings are currently required during Playwright config loading, including when selecting UI-only projects. Keep valid API settings in both environment files if you use both `qa` and `lab`.

The `.env` ignore rules exclude local environment files while allowing `.env.example` templates. Never put real credentials in the template. If a secret was already committed, `.gitignore` will not remove it from Git history; rotate the secret and untrack the file.

## Install and run locally

Install the locked dependencies and browser binaries:

```sh
npm ci
npx playwright install
```

Run the UI suite in Chromium:

```sh
npm run test:qa -- --project=chromium
```

Run the API suite:

```sh
npm run test:api
```

Type-check the project:

```sh
npx tsc --noEmit
```

## Test selection

Available npm scripts:

| Command | Description |
| --- | --- |
| `npm run test:qa` | Run tests with `TEST_ENV=qa` |
| `npm run test:lab` | Run tests with `TEST_ENV=lab` |
| `npm run test:api` | Run the API project |
| `npm run test:api:smoke` | Run API tests tagged `@smoke` |
| `npm run report` | Open the latest HTML report |

Pass Playwright options after `--`. For example:

```sh
npm run test:qa -- --project=chromium --headed
npm run test:qa -- --grep @smoke
npx playwright test tests/web/login.spec.ts --project=firefox
```

Configured UI projects include Chromium, Firefox, WebKit, Google Chrome, and Microsoft Edge. The branded Chrome and Edge projects need those browsers installed separately; a standard Playwright browser install provides Chromium, Firefox, and WebKit. Select a project explicitly if the branded browsers are not installed.

## Reports

The configured reporters write:

- HTML report: `playwright-report/`
- JUnit XML: `reports/results.xml`
- Traces, screenshots, and other test artifacts: `test-results/`

Open the HTML report after running tests:

```sh
npm run report
```

## Docker

From the repository root, build and run the test image:

```sh
docker compose build
docker compose run --rm playwright-tests npm run test:qa -- --project=chromium
docker compose run --rm playwright-tests npm run test:api
```

The Compose service mounts the repository and generated reports into the container. Select a specific project when running in the provided Playwright image; it bundles Playwright browsers but not the separately branded Google Chrome or Microsoft Edge installations.

Reports are written to the host folders `playwright-report/`, `reports/`, and `test-results/`. To serve the HTML report from a container:

```sh
docker compose run --rm -p 9323:9323 playwright-tests npm run report -- --host 0.0.0.0
```

Then open `http://localhost:9323`.

## Jenkins

Two pipeline files are provided:

- `jenkinsfile` runs npm directly on a Linux Jenkins agent and declares the Jenkins NodeJS tool `Node26`. The agent must also have the required Playwright browser dependencies.
- `jenkinsfile-docker` builds and runs the Playwright image with Docker Compose. Select this as the job's **Pipeline Script Path** to run tests in Docker.

For Jenkins running inside Docker Desktop, the Jenkins container needs the Docker CLI, Compose v2 plugin, and access to Docker Desktop's Docker daemon (commonly via the mounted Docker socket). See the [Jenkins Docker documentation](https://www.jenkins.io/doc/book/installing/docker/) and your Docker Desktop setup for the required socket and permission configuration. Docker socket access gives Jenkins control over the Docker host; only use it for trusted jobs.

## Publishing to GitHub

Before publishing a public repository:

1. Check that `env/.env.qa`, `env/.env.lab`, and all other populated environment files are ignored.
2. Review tracked files and test data for credentials, tokens, private URLs, and personal data.
3. Keep `package-lock.json` committed so `npm ci` remains reproducible.
4. Review the staged diff before committing:

   ```sh
   git status --short
   git diff --check
   git diff --cached
   ```

`.gitignore` prevents new untracked files from being added by accident, but does not stop Git from tracking a file that was committed previously. To stop tracking a local environment file while keeping it on disk:

```sh
git rm --cached env/.env.qa
```

If a credential has ever been pushed to a public repository, rotate it even after removing the file from the latest commit.

## Troubleshooting

- **Missing environment variable:** confirm the selected `env/.env.<TEST_ENV>` exists and contains all required values.
- **Unsupported `TEST_ENV`:** only `qa` and `lab` are supported.
- **Browser executable not found:** install the selected browser locally or run a bundled project such as `chromium` in the Playwright Docker image.
- **Jenkins reports `npm: not found`:** use the `jenkinsfile-docker` script path, or configure the NodeJS tool for the non-Docker pipeline.
- **Jenkins reports `docker: not found`:** install the Docker CLI and Compose v2 plugin in the Jenkins container and connect it to Docker Desktop's daemon.
