# Smart Talent Selection - Hackathon

This repository contains the **backend** for the Smart Talent Selection system, designed to be **hackathon-ready**, lean, and functional.  
The backend is built using **FastAPI** and uses **SQLite** for a lightweight database. The focus is on quickly delivering a core feature:

⚡ **Upload Resume + Rank vs Job Description**

---

## Project Overview

The Smart Talent Selection system aims to streamline recruitment by providing a backend that can:

1. Ingest candidate resumes (PDF/DOCX)  
2. Analyze resumes with an AI model (semantic matching to job description)  
3. Rank candidates and provide scores  
4. Provide APIs for a future frontend  

### Frontend

- The frontend is **not included yet**  
- Planned: React app that consumes backend APIs  
- Swagger UI is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) for testing endpoints  

### Database

- **SQLite** is used (no server setup required)  
- Tables include:
  - `Candidates` → Candidate info and uploaded resumes  
  - `Scores` → Candidate scores for each job description  
- Database file (`database.db`) is automatically created in the backend folder  

---

## Backend Features

- FastAPI server (`main.py`)  
- Resume upload endpoint (`/upload_resume`)  
- Candidate ranking endpoint (`/rank`)  
- Pydantic models for input validation  
- Lightweight AI model using `sentence-transformers` for semantic matching  
- Automatic reloading for development (`--reload`)  

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Backend | FastAPI |
| Database | SQLite |
| AI / NLP | sentence-transformers |
| Server | Uvicorn |
| Python | 3.13 |

---

## Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/KevinHenry-thodupuzha/Smart--Talent--Selection.git
cd Smart--Talent--Selection


python -m venv env
env\Scripts\activate      # Windows
# source env/bin/activate  # Linux/Mac

pip install -r requirements.txt

uvicorn main:app --reload



Backend/
│
├─ main.py                 # FastAPI entry point
├─ requirements.txt        # Python dependencies
├─ database.db             # SQLite database file (auto-created)
├─ .gitignore              # Ignore unnecessary files
├─ app/                    # Optional: organize routes, models, utils
│   ├─ routes.py
│   ├─ models.py
│   └─ database.py
