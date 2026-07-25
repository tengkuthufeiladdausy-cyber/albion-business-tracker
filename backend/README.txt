ALBION BUSINESS TRACKER V2 - PART 2
Backend: FastAPI + SQLAlchemy + SQLite

COPY:
Extract this ZIP.
Copy folder "backend" into your Part 1 project folder.

Final structure should look like:

Tes/
├─ backend/
├─ src/
├─ index.html
├─ package.json
└─ vite.config.js

INSTALL BACKEND:

1. Open a NEW CMD inside:
   Tes\backend

2. Create virtual environment:
   python -m venv .venv

3. Activate:
   .venv\Scripts\activate

4. Install:
   pip install -r requirements.txt

5. Start backend:
   python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

6. Open browser:
   http://127.0.0.1:8000

Expected:
{
  "app": "Albion Business Tracker API",
  "status": "online",
  "part": 2
}

Swagger API docs:
http://127.0.0.1:8000/docs

SQLite database "albion.db" will be created automatically inside backend/.
