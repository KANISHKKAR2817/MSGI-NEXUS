from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from sqlalchemy import or_
from backend.app.database import get_db
from backend.app.models.all_models import Job, Application, User, StudentProfile
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/career", tags=["Module 03: CareerBridge"])

class JobCreate(BaseModel):
    title: str
    company: str
    location: str = "Tokyo, Japan"
    work_type: str = "hybrid"  # remote, hybrid, onsite
    job_type: str = "full-time"  # full-time, internship, contract
    salary_range: str = "¥8.0M - ¥12.0M / year"
    description: str
    requirements: str
    department_affinity: str = "Computer Science & Engineering"

class ApplyRequest(BaseModel):
    job_id: str
    cover_note: str = ""
    resume_url: str = ""

@router.get("/jobs")
def get_jobs(
    q: Optional[str] = Query(None),
    work_type: Optional[str] = Query(None),
    job_type: Optional[str] = Query(None),
    location: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Job).filter(Job.is_active == True)
    if q:
        query = query.filter(
            or_(
                Job.title.ilike(f"%{q}%"),
                Job.company.ilike(f"%{q}%"),
                Job.requirements.ilike(f"%{q}%")
            )
        )
    if work_type:
        query = query.filter(Job.work_type.ilike(f"%{work_type}%"))
    if job_type:
        query = query.filter(Job.job_type.ilike(f"%{job_type}%"))
    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))
        
    jobs = query.order_by(Job.created_at.desc()).all()
    return [
        {
            "id": j.id,
            "title": j.title,
            "company": j.company,
            "company_logo": j.company_logo,
            "location": j.location,
            "work_type": j.work_type,
            "job_type": j.job_type,
            "salary_range": j.salary_range,
            "description": j.description,
            "requirements": [r.strip() for r in j.requirements.split(",") if r.strip()],
            "department_affinity": j.department_affinity,
            "created_at": j.created_at.isoformat()
        }
        for j in jobs
    ]

@router.get("/jobs/{job_id}")
def get_job_detail(job_id: str, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return {
        "id": job.id,
        "title": job.title,
        "company": job.company,
        "company_logo": job.company_logo,
        "location": job.location,
        "work_type": job.work_type,
        "job_type": job.job_type,
        "salary_range": job.salary_range,
        "description": job.description,
        "requirements": [r.strip() for r in job.requirements.split(",") if r.strip()],
        "department_affinity": job.department_affinity,
        "created_at": job.created_at.isoformat()
    }

@router.post("/jobs")
def create_job(
    payload: JobCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["recruiter", "admin", "alumni"]:
        raise HTTPException(status_code=403, detail="Only recruiters, admins, and alumni can publish opportunities")
        
    job = Job(
        title=payload.title,
        company=payload.company,
        location=payload.location,
        work_type=payload.work_type,
        job_type=payload.job_type,
        salary_range=payload.salary_range,
        description=payload.description,
        requirements=payload.requirements,
        department_affinity=payload.department_affinity,
        recruiter_id=current_user.id
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    return {"message": "Job published successfully", "job_id": job.id}

@router.post("/apply")
def apply_to_job(
    payload: ApplyRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.id == payload.job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    existing = db.query(Application).filter(
        Application.job_id == payload.job_id,
        Application.applicant_id == current_user.id
    ).first()
    if existing:
        return {"message": "You have already applied for this position", "application_id": existing.id, "status": existing.status}

    # Calculate match score based on student skills
    student_skills = current_user.student_profile.skills if current_user.student_profile else "Python, Machine Learning"
    reqs = [r.strip().lower() for r in job.requirements.split(",") if r.strip()]
    skills = [s.strip().lower() for s in student_skills.split(",") if s.strip()]
    overlap = [s for s in skills if any(s in r or r in s for r in reqs)]
    score = min(98, 65 + len(overlap) * 10)

    application = Application(
        job_id=job.id,
        applicant_id=current_user.id,
        resume_url=payload.resume_url or "https://storage.msgi.nexus/resumes/aryan_sen.pdf",
        cover_note=payload.cover_note,
        match_score=score,
        match_reasons=f"Applicant demonstrates proficiency in {', '.join(overlap) if overlap else 'core engineering fundamentals'} required by {job.company}.",
        status="submitted"
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    return {
        "message": "Application submitted successfully",
        "application_id": application.id,
        "match_score": score,
        "status": "submitted"
    }

@router.get("/applications")
def get_user_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    apps = db.query(Application).filter(Application.applicant_id == current_user.id).all()
    results = []
    for a in apps:
        job = db.query(Job).filter(Job.id == a.job_id).first()
        if job:
            results.append({
                "id": a.id,
                "job_title": job.title,
                "company": job.company,
                "location": job.location,
                "work_type": job.work_type,
                "status": a.status,
                "match_score": a.match_score,
                "applied_at": a.applied_at.isoformat()
            })
    return results
