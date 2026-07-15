# Kavach Backend

Backend foundation for the Kavach cybersecurity hackathon project.

## Tech Stack

- Python 3.12
- FastAPI
- SQLAlchemy ORM
- SQLite
- Pydantic

## Project Structure

```text
backend/
    app/
        main.py
        database.py
        models/
        schemas/
        services/
        routers/
        utils/
    requirements.txt
    README.md
```

## Local Setup

From the `backend` directory:

```bash
python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# macOS/Linux
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the API locally:

```bash
uvicorn app.main:app --reload
```

The API will be available at:

```text
http://127.0.0.1:8000
```

## Health Check

```bash
curl http://127.0.0.1:8000/health
```

Expected response:

```json
{
  "status": "healthy",
  "project": "Kavach",
  "version": "0.1"
}
```

## Notes

- Authentication is not implemented.
- AI features are not implemented.
- Trust Engine features are not implemented.
