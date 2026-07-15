# Contributing to KAVACH

Thank you for your interest in contributing to KAVACH.

## Development Guidelines

- Keep changes focused and scoped.
- Do not commit secrets, local databases, virtual environments, build artifacts, or dependency folders.
- Preserve existing API behavior unless a change explicitly requires it.
- Prefer service-layer logic for backend behavior.
- Keep frontend changes consistent with the existing KAVACH SOC theme.

## Local Setup

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Pull Request Checklist

- Code compiles locally.
- No generated artifacts are committed.
- README or documentation is updated when needed.
- Security-sensitive data is not included in commits.
