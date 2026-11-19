from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Project, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/collaboration", tags=["Module 07: Innovation Hub"])

class ProjectCreate(BaseModel):
    title: str
    abstract: str
    department: str = "Computer Science & Engineering"
    required_skills: str
    github_url: Optional[str] = ""

@router.get("/projects")
def get_projects(db: Session = Depends(get_db)):
    projects = db.query(Project).all()
    return [
        {
            "id": p.id,
            "title": p.title,
            "abstract": p.abstract,
            "department": p.department,
            "lead_name": p.lead_name,
            "status": p.status,
            "required_skills": [s.strip() for s in p.required_skills.split(",") if s.strip()],
            "collaborators_count": p.collaborators_count,
            "github_url": p.github_url
        }
        for p in projects
    ]

@router.post("/projects")
def create_project(
    payload: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    project = Project(
        title=payload.title,
        abstract=payload.abstract,
        department=payload.department,
        lead_name=current_user.full_name,
        lead_user_id=current_user.id,
        required_skills=payload.required_skills,
        github_url=payload.github_url or "",
        collaborators_count=1
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return {"message": "Project registered successfully", "project_id": project.id}

@router.post("/projects/{project_id}/join")
def join_project(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    project.collaborators_count += 1
    db.commit()
    return {"message": f"Collaboration request sent to project lead ({project.lead_name})"}
