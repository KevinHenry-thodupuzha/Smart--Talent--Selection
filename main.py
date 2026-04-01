from fastapi import FastAPI, UploadFile, File
from sqlalchemy import create_engine, Column, Integer, String, Text
from sqlalchemy.orm import sessionmaker, declarative_base
from sentence_transformers import SentenceTransformer, util
import PyPDF2

# ---------------- DATABASE SETUP ----------------
DATABASE_URL = "sqlite:///./resumes.db"

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


# ---------------- MODEL (TABLE) ----------------
class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True)
    filename = Column(String)
    content = Column(Text)


# Create table
Base.metadata.create_all(bind=engine)


# ---------------- FASTAPI ----------------
app = FastAPI(title="Smart Talent Selection Engine")


# ---------------- AI MODEL ----------------
model = SentenceTransformer("all-MiniLM-L6-v2")


# ---------------- HELPER FUNCTIONS ----------------
def extract_text(file):
    pdf = PyPDF2.PdfReader(file)
    text = ""
    for page in pdf.pages:
        text += page.extract_text() or ""
    return text


def generate_reason(jd, resume):
    jd_words = set(jd.lower().split())
    resume_words = set(resume.lower().split())

    common = jd_words.intersection(resume_words)

    if len(common) > 5:
        return "Strong match with job description"
    elif len(common) > 2:
        return "Moderate match with job description"
    else:
        return "Low match with job description"


# ---------------- ROUTES ----------------

@app.get("/")
def home():
    return {"message": "Backend Running 🚀"}


@app.post("/upload_resume/")
async def upload_resume(file: UploadFile = File(...)):
    db = SessionLocal()

    content = extract_text(file.file)

    new_resume = Resume(
        filename=file.filename,
        content=content
    )

    db.add(new_resume)
    db.commit()
    db.close()

    return {"message": f"{file.filename} uploaded successfully"}


@app.post("/rank/")
async def rank(jd: str):
    db = SessionLocal()

    resumes = db.query(Resume).all()

    if not resumes:
        return {"error": "No resumes uploaded"}

    jd_embedding = model.encode(jd, convert_to_tensor=True)

    results = []

    for r in resumes:
        res_embedding = model.encode(r.content, convert_to_tensor=True)

        score = util.cos_sim(jd_embedding, res_embedding).item()

        reason = generate_reason(jd, r.content)

        results.append({
            "filename": r.filename,
            "score": round(score * 100, 2),
            "reason": reason
        })

    db.close()

    results.sort(key=lambda x: x["score"], reverse=True)

    return {
        "job_description": jd,
        "ranked_candidates": results
    }