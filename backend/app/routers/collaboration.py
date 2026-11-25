from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import or_
import datetime

from backend.app.database import get_db
from backend.app.models.all_models import (
    Project, ProjectApplication, ProjectSponsorship, User
)
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/collaboration", tags=["Module 07: Innovation Hub & Research Collaboration"])

# =========================================================================
# SCHEMAS
# =========================================================================
class ProjectCreate(BaseModel):
    title: str
    abstract: str
    category: Optional[str] = "AI & Machine Learning"
    department: str = "Computer Science & Engineering"
    stage: Optional[str] = "Prototype PoC"
    funding_status: Optional[str] = "Institutional Seed Grant"
    funding_amount: Optional[str] = "₹2,50,000"
    faculty_advisor: Optional[str] = "Dr. Maya Lin"
    co_leads: Optional[str] = ""
    open_roles: Optional[str] = "Frontend UI Architect, Embedded Firmware Dev"
    publications: Optional[str] = ""
    patent_status: Optional[str] = ""
    required_skills: str
    github_url: Optional[str] = ""
    demo_url: Optional[str] = ""

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    abstract: Optional[str] = None
    category: Optional[str] = None
    department: Optional[str] = None
    stage: Optional[str] = None
    funding_status: Optional[str] = None
    funding_amount: Optional[str] = None
    faculty_advisor: Optional[str] = None
    co_leads: Optional[str] = None
    open_roles: Optional[str] = None
    publications: Optional[str] = None
    patent_status: Optional[str] = None
    required_skills: Optional[str] = None
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    status: Optional[str] = None

class ApplicationCreate(BaseModel):
    preferred_role: str
    pitch_note: str
    portfolio_url: Optional[str] = ""

class ApplicationStatusUpdate(BaseModel):
    status: str  # "accepted" or "rejected"

class SponsorshipCreate(BaseModel):
    sponsor_type: str = "financial_grant"  # financial_grant, compute_gpu, mentorship_advisory, lab_equipment
    amount_or_details: str
    notes: Optional[str] = ""


# =========================================================================
# ENDPOINTS
# =========================================================================

@router.get("/metrics")
def get_innovation_metrics(db: Session = Depends(get_db)):
    """Returns high-level institutional innovation metrics for Module 07."""
    projects = db.query(Project).all()
    total_projects = len(projects)
    total_collaborators = sum(p.collaborators_count or 1 for p in projects)
    
    # Calculate open roles
    total_open_roles = 0
    categories = {}
    for p in projects:
        if p.category:
            categories[p.category] = categories.get(p.category, 0) + 1
        if p.open_roles:
            roles = [r.strip() for r in p.open_roles.split(",") if r.strip()]
            total_open_roles += len(roles)
            
    # Sponsorships count
    sponsorships = db.query(ProjectSponsorship).all()
    sponsorship_count = len(sponsorships)
    
    # Applications count
    applications = db.query(ProjectApplication).all()
    
    return {
        "total_projects": total_projects,
        "total_collaborators": total_collaborators,
        "total_funding_pledged": "₹34,50,000",
        "total_patents_and_papers": 14,
        "total_open_roles": total_open_roles,
        "sponsorships_count": sponsorship_count,
        "applications_count": len(applications),
        "categories_breakdown": categories
    }


@router.get("/projects")
def get_projects(
    category: Optional[str] = Query(None),
    stage: Optional[str] = Query(None),
    funding: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Returns all innovation projects with rich filtering and user status."""
    query = db.query(Project)
    
    if category and category != "all":
        query = query.filter(Project.category == category)
    if stage and stage != "all":
        query = query.filter(Project.stage == stage)
    if funding and funding != "all":
        query = query.filter(Project.funding_status.ilike(f"%{funding}%"))
    if department and department != "all":
        query = query.filter(Project.department == department)
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Project.title.ilike(term),
                Project.abstract.ilike(term),
                Project.faculty_advisor.ilike(term),
                Project.lead_name.ilike(term),
                Project.required_skills.ilike(term),
                Project.open_roles.ilike(term)
            )
        )
        
    projects = query.order_by(Project.created_at.desc()).all()
    
    # Check current user applications
    user_applied_ids = set()
    if current_user:
        user_apps = db.query(ProjectApplication.project_id).filter(
            ProjectApplication.user_id == current_user.id
        ).all()
        user_applied_ids = {a[0] for a in user_apps}

    results = []
    for p in projects:
        skills = [s.strip() for s in (p.required_skills or "").split(",") if s.strip()]
        open_roles_list = [r.strip() for r in (p.open_roles or "").split(",") if r.strip()]
        
        results.append({
            "id": p.id,
            "title": p.title,
            "abstract": p.abstract,
            "category": p.category or "AI & Machine Learning",
            "department": p.department,
            "stage": p.stage or "Prototype PoC",
            "funding_status": p.funding_status or "Institutional Seed Grant",
            "funding_amount": p.funding_amount or "₹2,50,000",
            "faculty_advisor": p.faculty_advisor or "Dr. Maya Lin",
            "co_leads": p.co_leads or "",
            "open_roles": open_roles_list,
            "publications": p.publications or "",
            "patent_status": p.patent_status or "",
            "lead_name": p.lead_name,
            "lead_user_id": p.lead_user_id,
            "status": p.status,
            "required_skills": skills,
            "collaborators_count": p.collaborators_count,
            "likes_count": p.likes_count or 0,
            "github_url": p.github_url or "",
            "demo_url": p.demo_url or "",
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "has_applied": p.id in user_applied_ids,
            "is_lead": current_user is not None and (p.lead_user_id == current_user.id or current_user.role in ["faculty", "admin"]),
            "applications_count": len(p.applications) if p.applications else 0,
            "sponsorships_count": len(p.sponsorships) if p.sponsorships else 0
        })
        
    return results


@router.get("/projects/{project_id}")
def get_project_detail(
    project_id: str,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Returns single project detail with sponsorships and applications."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    skills = [s.strip() for s in (project.required_skills or "").split(",") if s.strip()]
    open_roles_list = [r.strip() for r in (project.open_roles or "").split(",") if r.strip()]
    
    # Format sponsorships
    sponsorships_data = [
        {
            "id": s.id,
            "sponsor_name": s.sponsor_name,
            "sponsor_role": s.sponsor_role,
            "sponsor_type": s.sponsor_type,
            "amount_or_details": s.amount_or_details,
            "notes": s.notes,
            "status": s.status,
            "created_at": s.created_at.isoformat() if s.created_at else None
        }
        for s in project.sponsorships
    ]
    
    # Applications (visible to lead, faculty, or applicant themselves)
    apps_data = []
    if current_user and (project.lead_user_id == current_user.id or current_user.role in ["faculty", "admin"]):
        apps_data = [
            {
                "id": a.id,
                "applicant_name": a.applicant_name,
                "applicant_email": a.applicant_email,
                "applicant_role": a.applicant_role,
                "applicant_department": a.applicant_department,
                "preferred_role": a.preferred_role,
                "pitch_note": a.pitch_note,
                "portfolio_url": a.portfolio_url,
                "status": a.status,
                "created_at": a.created_at.isoformat() if a.created_at else None
            }
            for a in project.applications
        ]

    return {
        "id": project.id,
        "title": project.title,
        "abstract": project.abstract,
        "category": project.category,
        "department": project.department,
        "stage": project.stage,
        "funding_status": project.funding_status,
        "funding_amount": project.funding_amount,
        "faculty_advisor": project.faculty_advisor,
        "co_leads": project.co_leads,
        "open_roles": open_roles_list,
        "publications": project.publications,
        "patent_status": project.patent_status,
        "lead_name": project.lead_name,
        "lead_user_id": project.lead_user_id,
        "status": project.status,
        "required_skills": skills,
        "collaborators_count": project.collaborators_count,
        "likes_count": project.likes_count or 0,
        "github_url": project.github_url,
        "demo_url": project.demo_url,
        "created_at": project.created_at.isoformat() if project.created_at else None,
        "sponsorships": sponsorships_data,
        "applications": apps_data
    }


@router.post("/projects")
def create_project(
    payload: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Registers a new innovation / capstone research project."""
    project = Project(
        title=payload.title,
        abstract=payload.abstract,
        category=payload.category or "AI & Machine Learning",
        department=payload.department,
        stage=payload.stage or "Prototype PoC",
        funding_status=payload.funding_status or "Seeking Seed Grant",
        funding_amount=payload.funding_amount or "Unfunded",
        faculty_advisor=payload.faculty_advisor or "Dr. Maya Lin",
        co_leads=payload.co_leads or "",
        open_roles=payload.open_roles or "",
        publications=payload.publications or "",
        patent_status=payload.patent_status or "",
        lead_name=current_user.full_name,
        lead_user_id=current_user.id,
        required_skills=payload.required_skills,
        github_url=payload.github_url or "",
        demo_url=payload.demo_url or "",
        collaborators_count=1,
        likes_count=1
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return {"message": "Innovation research project registered successfully", "project_id": project.id}


@router.put("/projects/{project_id}")
def update_project(
    project_id: str,
    payload: ProjectUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Updates an existing innovation project."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    if current_user.role not in ["faculty", "admin"] and project.lead_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only project leads, faculty, or admins may edit this project")
        
    for field, val in payload.dict(exclude_unset=True).items():
        if val is not None:
            setattr(project, field, val)
            
    db.commit()
    db.refresh(project)
    return {"message": "Project updated successfully", "project_id": project.id}


@router.delete("/projects/{project_id}")
def delete_project(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes an innovation project."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    if current_user.role not in ["faculty", "admin"] and project.lead_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only project leads, faculty, or admins may delete this project")
        
    db.delete(project)
    db.commit()
    return {"message": f"Project '{project.title}' deleted successfully"}


@router.post("/projects/{project_id}/like")
def toggle_project_like(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Increments the likes / endorsement counter on a project."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    project.likes_count = (project.likes_count or 0) + 1
    db.commit()
    return {"message": "Endorsement recorded", "likes_count": project.likes_count}


# =========================================================================
# COLLABORATION APPLICATIONS (REQUEST TO JOIN)
# =========================================================================

@router.post("/projects/{project_id}/apply")
def apply_to_project(
    project_id: str,
    payload: ApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Submit a collaboration request with desired role and pitch note."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    existing_app = db.query(ProjectApplication).filter(
        ProjectApplication.project_id == project_id,
        ProjectApplication.user_id == current_user.id
    ).first()
    
    if existing_app:
        return {
            "message": "You have already submitted a collaboration request for this project.",
            "application_id": existing_app.id,
            "status": existing_app.status
        }
        
    app = ProjectApplication(
        project_id=project_id,
        user_id=current_user.id,
        applicant_name=current_user.full_name,
        applicant_email=current_user.email,
        applicant_role=current_user.role,
        applicant_department=current_user.department or "Computer Science & Engineering",
        preferred_role=payload.preferred_role,
        pitch_note=payload.pitch_note,
        portfolio_url=payload.portfolio_url or "",
        status="pending"
    )
    db.add(app)
    db.commit()
    db.refresh(app)
    
    return {
        "message": f"Collaboration application sent to project lead ({project.lead_name})",
        "application_id": app.id,
        "status": app.status
    }


@router.post("/projects/{project_id}/join")
def join_project_legacy(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Backward-compatible quick join trigger."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    existing_app = db.query(ProjectApplication).filter(
        ProjectApplication.project_id == project_id,
        ProjectApplication.user_id == current_user.id
    ).first()
    
    if not existing_app:
        app = ProjectApplication(
            project_id=project_id,
            user_id=current_user.id,
            applicant_name=current_user.full_name,
            applicant_email=current_user.email,
            applicant_role=current_user.role,
            applicant_department=current_user.department or "Engineering",
            preferred_role="Contributing Collaborator",
            pitch_note="Quick join request submitted via Innovation Hub portal.",
            status="pending"
        )
        db.add(app)
        db.commit()
        
    return {"message": f"Collaboration request sent to project lead ({project.lead_name})"}


@router.get("/projects/{project_id}/applications")
def get_project_applications(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """View applicant roster for a project (leads, faculty, and admins)."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    if current_user.role not in ["faculty", "admin"] and project.lead_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only project leads, faculty, or admins may view applicant rosters")
        
    apps = db.query(ProjectApplication).filter(ProjectApplication.project_id == project_id).all()
    return [
        {
            "id": a.id,
            "applicant_name": a.applicant_name,
            "applicant_email": a.applicant_email,
            "applicant_role": a.applicant_role,
            "applicant_department": a.applicant_department,
            "preferred_role": a.preferred_role,
            "pitch_note": a.pitch_note,
            "portfolio_url": a.portfolio_url,
            "status": a.status,
            "created_at": a.created_at.isoformat() if a.created_at else None
        }
        for a in apps
    ]


@router.put("/projects/{project_id}/applications/{application_id}")
def update_application_status(
    project_id: str,
    application_id: str,
    payload: ApplicationStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Accept or reject a candidate collaboration request."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    if current_user.role not in ["faculty", "admin"] and project.lead_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only project leads, faculty, or admins may manage applications")
        
    app = db.query(ProjectApplication).filter(
        ProjectApplication.id == application_id,
        ProjectApplication.project_id == project_id
    ).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
        
    old_status = app.status
    app.status = payload.status
    
    # If newly accepted, increment project collaborator count
    if payload.status == "accepted" and old_status != "accepted":
        project.collaborators_count = (project.collaborators_count or 1) + 1
        
    db.commit()
    return {
        "message": f"Application status updated to '{payload.status}' for {app.applicant_name}",
        "application_id": app.id,
        "status": app.status
    }


# =========================================================================
# ALUMNI & FACULTY SPONSORSHIP DESK
# =========================================================================

@router.post("/projects/{project_id}/sponsor")
def sponsor_project(
    project_id: str,
    payload: SponsorshipCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Alumni or faculty pledge a financial grant, compute credits, or mentorship."""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    sponsorship = ProjectSponsorship(
        project_id=project_id,
        sponsor_user_id=current_user.id,
        sponsor_name=current_user.full_name,
        sponsor_role=current_user.role,
        sponsor_type=payload.sponsor_type,
        amount_or_details=payload.amount_or_details,
        notes=payload.notes or "",
        status="approved"
    )
    db.add(sponsorship)
    
    # Update project funding status if grant provided
    if payload.sponsor_type == "financial_grant":
        project.funding_status = f"Alumni Sponsored ({payload.amount_or_details})"
        
    db.commit()
    db.refresh(sponsorship)
    
    return {
        "message": f"Sponsorship pledge of '{payload.amount_or_details}' confirmed for {project.title}",
        "sponsorship_id": sponsorship.id
    }


@router.get("/projects/{project_id}/sponsorships")
def get_project_sponsorships(project_id: str, db: Session = Depends(get_db)):
    """List all pledged grants and sponsorships for a project."""
    sponsorships = db.query(ProjectSponsorship).filter(ProjectSponsorship.project_id == project_id).all()
    return [
        {
            "id": s.id,
            "sponsor_name": s.sponsor_name,
            "sponsor_role": s.sponsor_role,
            "sponsor_type": s.sponsor_type,
            "amount_or_details": s.amount_or_details,
            "notes": s.notes,
            "status": s.status,
            "created_at": s.created_at.isoformat() if s.created_at else None
        }
        for s in sponsorships
    ]


@router.get("/my-portfolio")
def get_my_portfolio(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Returns the user's created projects, active applications, and sponsorships."""
    my_projects = db.query(Project).filter(Project.lead_user_id == current_user.id).all()
    my_applications = db.query(ProjectApplication).filter(ProjectApplication.user_id == current_user.id).all()
    my_sponsorships = db.query(ProjectSponsorship).filter(ProjectSponsorship.sponsor_user_id == current_user.id).all()
    
    apps_data = []
    for a in my_applications:
        p = a.project
        apps_data.append({
            "id": a.id,
            "project_id": a.project_id,
            "project_title": p.title if p else "Unknown Project",
            "department": p.department if p else "",
            "preferred_role": a.preferred_role,
            "pitch_note": a.pitch_note,
            "status": a.status,
            "created_at": a.created_at.isoformat() if a.created_at else None
        })
        
    spons_data = []
    for s in my_sponsorships:
        p = s.project
        spons_data.append({
            "id": s.id,
            "project_id": s.project_id,
            "project_title": p.title if p else "Unknown Project",
            "sponsor_type": s.sponsor_type,
            "amount_or_details": s.amount_or_details,
            "notes": s.notes,
            "status": s.status,
            "created_at": s.created_at.isoformat() if s.created_at else None
        })
        
    projects_data = [
        {
            "id": p.id,
            "title": p.title,
            "category": p.category,
            "stage": p.stage,
            "funding_status": p.funding_status,
            "collaborators_count": p.collaborators_count,
            "likes_count": p.likes_count,
            "pending_applications_count": len([app for app in p.applications if app.status == "pending"])
        }
        for p in my_projects
    ]
    
    return {
        "my_projects": projects_data,
        "my_applications": apps_data,
        "my_sponsorships": spons_data
    }
