# Campus Life Super App

A student-focused web application that brings campus events, dining discovery, campus destinations, local weather, and student community tools into one experience.

## Project overview

Campus Life is designed to make everyday campus information easier to find. The application includes a responsive React frontend, an Express API, MongoDB persistence, and account authentication.

## Features

- **Student accounts:** sign up, sign in, and retrieve the authenticated account.
- **Campus events:** browse, search, and save campus events. Saved events persist in the browser between visits.
- **Campus dining:** explore dining categories and nearby Oxford, Mississippi options.
- **Campus map:** browse common campus destinations and open directions or the official Ole Miss map.
- **Community exchange:** authenticated students can create listings and browse community listings.
- **Local weather:** view current Oxford-area weather using the Open-Meteo forecast API.
- **Responsive interface:** mobile-friendly layouts and navigation.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React 18, Vite, React Router |
| Backend | Node.js 20, Express |
| Database | MongoDB with Mongoose |
| Authentication | Password hashing with scrypt and signed bearer tokens |
| Testing | Node.js test runner, Supertest, Vitest, Testing Library |
| Containers | Docker and Docker Compose |
| CI | GitHub Actions |

## Project links

- **GitHub repository:** https://github.com/kam-carter-2/campus-life-app
- **Jira project:** https://bmc-team-g7iavvze.atlassian.net/jira/software/c/projects/CLSA/boards/35
- **Confluence project documentation:** https://bmc-team-g7iavvze.atlassian.net/wiki/external/Yjc4MzFlOTRjNTU0NGRmZjkxZWQ4YTA3YWIzNmRlNDA
- **Vercel frontend preview:** https://frontend-eight-tau-17.vercel.app/
- **Previously recorded Google Cloud Run URL:** https://campus-life-app-5799649287.europe-west1.run.app/

> Deployment note: the Cloud Run URL above is retained as the project's recorded deployment address. It has not been successfully smoke-tested during this final review. Verify that it loads and that its API is reachable before submitting it as a live deployment.

## Repository structure

```text
Backend/                 Express API, authentication, models, and tests
frontend/                React application, pages, components, and tests
.github/workflows/       GitHub Actions CI workflow
docker-compose.yml       Local frontend, backend, and MongoDB services
README.md                Project documentation
```

## Run locally

### Requirements

- Node.js 20 or newer
- npm
- Docker Desktop (for the full container setup)
- A MongoDB connection string if running the backend outside Docker

### Run with Docker Compose

1. Clone the repository:

   ```bash
   git clone https://github.com/kam-carter-2/campus-life-app.git
   cd campus-life-app
   ```

2. Create `Backend/.env` with the required values:

   ```env
   PORT=5001
   MONGO_URI=mongodb://mongo:27017/campus_life
   JWT_SECRET=replace_with_a_random_secret_at_least_64_characters_long
   CLIENT_ORIGIN=http://localhost:3000
   ```

3. Start the application:

   ```bash
   docker compose up --build
   ```

4. Open the frontend at http://localhost:3000. The backend API is available at http://localhost:5001.

### Run services separately

Backend:

```bash
cd Backend
npm ci
npm run check
npm test
npm start
```

Frontend (in another terminal):

```bash
cd frontend
npm ci
npm test
npm run build
npm run dev
```

Set `VITE_API_URL` to the backend URL when the frontend and API are not running on the default local addresses.

## Automated checks

GitHub Actions runs backend syntax checks and tests, plus frontend tests and a production build, for pushes and pull requests targeting `main`.

Run the same checks locally with the commands above. Do not describe a check as passing until its GitHub Actions run completes successfully.

## Development workflow

1. Create a focused feature branch from `main`.
2. Make small, descriptive commits.
3. Run backend and frontend checks.
4. Open a pull request and review the changes.
5. Merge to `main) only after checks pass.
6. Keep this README, Jira issues, and Confluence project documentation current.

## Deployment

The application includes Dockerfiles for the frontend and backend and a Docker Compose configuration for local development. Google Cloud Run deployment requires a configured Google Cloud project, service account permissions, and deployment secrets. The current GitHub Actions workflow runs automated checks; it does not claim to deploy to Cloud Run.
