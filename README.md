# KAVACH

![Python](https://img.shields.io/badge/Python-3.12-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![License](https://img.shields.io/badge/License-MIT-green)

Cybersecurity hackathon MVP for telemetry-driven trust scoring, explainability, evidence generation, and SOC visibility.

## Overview

KAVACH is a full-stack prototype for monitoring privileged user activity. It stores telemetry events, builds user baselines, evaluates deviations, calculates trust scores, explains decisions, records SOC feedback, generates cryptographic evidence, and exposes a dashboard for analyst review.

## Hackathon Context

KAVACH was built as a hackathon MVP focused on practical security operations workflows. The project demonstrates how telemetry, statistical baselines, trust scoring, explainability, analyst feedback, and evidence hashing can work together in a lightweight SOC-ready prototype.

## Problem Statement

Privileged users such as database administrators, system administrators, vendor engineers, security analysts, and network administrators often access sensitive systems. Security teams need a lightweight way to observe normal behavior, identify risky activity, preserve evidence, and review trust decisions without relying on opaque or manual processes.

## Solution

KAVACH provides a FastAPI backend and React frontend for submitting telemetry, analyzing behavior against historical baselines, calculating trust scores, explaining risk factors, storing analyst feedback, generating SHA-256 evidence records, and viewing operational dashboard metrics.

## Features

- Telemetry event ingestion
- Historical telemetry seeding for demo users
- User baseline calculation
- Deviation analysis for records accessed, session duration, working hours, and first-time resource access
- Trust Score Engine with persisted latest score per user
- Explainability Engine for trust decisions
- SOC feedback storage for false positives and confirmed threats
- Evidence generation using UUID4 and SHA-256 hashes
- Dashboard API and integrated frontend dashboard
- React frontend pages for Dashboard, Telemetry, Trust Engine, and Evidence
- CORS support for local frontend development

## Technology Stack

### Backend

- Python 3.12
- FastAPI
- SQLAlchemy ORM
- SQLite
- Pydantic

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Axios
- React Router

## Architecture

```text
KAVACH
|-- backend
|   |-- FastAPI routers
|   |-- SQLAlchemy models
|   |-- Pydantic schemas
|   |-- service-layer business logic
|   `-- SQLite database
`-- frontend
    |-- React pages
    |-- reusable layout components
    |-- Axios API client
    `-- Tailwind SOC theme
```

## Project Structure

```text
.
|-- backend/
|   |-- app/
|   |   |-- main.py
|   |   |-- database.py
|   |   |-- models/
|   |   |-- routers/
|   |   |-- schemas/
|   |   |-- services/
|   |   `-- utils/
|   |-- requirements.txt
|   `-- README.md
|-- frontend/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- pages/
|   |   `-- styles/
|   |-- package.json
|   |-- tailwind.config.js
|   |-- tsconfig.json
|   `-- vite.config.ts
|-- README.md
|-- CONTRIBUTING.md
|-- CODE_OF_CONDUCT.md
`-- LICENSE
```

## Backend Structure

```text
backend/
|-- app/
|   |-- main.py
|   |-- database.py
|   |-- models/
|   |-- routers/
|   |-- schemas/
|   |-- services/
|   `-- utils/
|-- requirements.txt
`-- README.md
```

## Frontend Structure

```text
frontend/
|-- src/
|   |-- api/
|   |-- components/
|   |-- pages/
|   `-- styles/
|-- package.json
|-- tailwind.config.js
|-- tsconfig.json
`-- vite.config.ts
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/health` | Health check |
| POST | `/seed` | Seed normal historical telemetry |
| POST | `/telemetry` | Store a telemetry event |
| GET | `/telemetry` | List stored telemetry events |
| GET | `/baseline/{username}` | Compute a user's historical baseline |
| POST | `/deviation` | Analyze a telemetry event without storing it |
| POST | `/trust-score` | Calculate and persist a user's latest trust score |
| POST | `/explain` | Explain a trust decision without modifying trust scores |
| POST | `/feedback` | Store or update SOC analyst feedback |
| GET | `/dashboard` | Return dashboard summary metrics and alerts |
| POST | `/evidence` | Generate and persist evidence for a telemetry payload |

## Installation

Clone the repository:

```bash
git clone https://github.com/ahmadanshab7-maker/KAVACH.git
cd KAVACH
```

## How to Run Backend

From the repository root:

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger docs:

```text
http://127.0.0.1:8000/docs
```

Optional demo seed:

```bash
curl -X POST http://127.0.0.1:8000/seed
```

## How to Run Frontend

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Screenshots

Screenshots can be added here for hackathon submission:

- Dashboard
- <img width="2181" height="956" alt="image" src="https://github.com/user-attachments/assets/759a2c81-3cd7-4081-8705-bd11aa72cfd8" />

- Telemetry submission
- <img width="2174" height="1117" alt="image" src="https://github.com/user-attachments/assets/316a0e60-d649-4612-97b0-30b91b8d4b3e" />

- Trust Engine
- <img width="2175" height="1115" alt="image" src="https://github.com/user-attachments/assets/8a5f069c-3aef-4c59-9ed4-d9ae8c1ecd8b" />

- Evidence generation
- <img width="2179" height="1233" alt="image" src="https://github.com/user-attachments/assets/793c1dcf-3062-4207-95e6-7d2e825c8c2a" />


## Future Roadmap

- Authentication and role-based access control
- Production database migrations
- Expanded SOC feedback workflows
- Audit export and reporting
- Deployment configuration
- Automated test suite
- Additional frontend integrations for explainability and feedback workflows

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
