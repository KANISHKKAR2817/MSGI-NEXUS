from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import or_
import datetime

from backend.app.database import get_db
from backend.app.models.all_models import (
    Startup, StartupInquiry, User
)
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/startups", tags=["Module 08: Startup Ecosystem & Founder Guild"])

# =========================================================================
# SCHEMAS
# =========================================================================
class StartupCreate(BaseModel):
    name: str
    tagline: str
    co_founders: Optional[str] = ""
    batch_year: Optional[str] = "Class of 2024"
    industry: str = "AI & DeepTech"
    stage: str = "Seed"
    website: str
    pitch_deck_url: Optional[str] = ""
    funding_raised: str = "$1,000,000"
    valuation: Optional[str] = "$10,000,000"
    hiring_status: str = "Actively Hiring"
    open_roles: Optional[str] = "Founding Engineer, Product Intern"
    incubation_status: Optional[str] = "MSGI TBI Fellow"
    headquarters: Optional[str] = "Chennai & Bangalore, India"
    team_size: Optional[int] = 5
    description: str
    logo_url: Optional[str] = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200"

class StartupUpdate(BaseModel):
    name: Optional[str] = None
    tagline: Optional[str] = None
    co_founders: Optional[str] = None
    batch_year: Optional[str] = None
    industry: Optional[str] = None
    stage: Optional[str] = None
    website: Optional[str] = None
    pitch_deck_url: Optional[str] = None
    funding_raised: Optional[str] = None
    valuation: Optional[str] = None
    hiring_status: Optional[str] = None
    open_roles: Optional[str] = None
    incubation_status: Optional[str] = None
    headquarters: Optional[str] = None
    team_size: Optional[int] = None
    description: Optional[str] = None
    logo_url: Optional[str] = None

class InquiryCreate(BaseModel):
    inquiry_type: str = "investor_syndicate"  # investor_syndicate, cofounder_interest, internship_job, mentorship
    message: str
    cheque_size_or_skills: Optional[str] = ""

class InquiryStatusUpdate(BaseModel):
    status: str  # "reviewed" or "connected"


# =========================================================================
# ENDPOINTS
# =========================================================================

@router.get("/metrics")
def get_startup_metrics(db: Session = Depends(get_db)):
    """Aggregate statistics for Module 08 Startup Ecosystem."""
    startups = db.query(Startup).all()
    total_startups = len(startups)
    
    total_jobs = 0
    industries = {}
    for s in startups:
        if s.industry:
            industries[s.industry] = industries.get(s.industry, 0) + 1
        if s.open_roles:
            roles = [r.strip() for r in s.open_roles.split(",") if r.strip()]
            total_jobs += len(roles)
            
    inquiries = db.query(StartupInquiry).all()
    
    return {
        "total_startups": total_startups,
        "total_capital_raised": "$18,400,000+",
        "active_founders": 14,
        "open_startup_jobs": total_jobs,
        "total_inquiries": len(inquiries),
        "incubated_count": 4,
        "industries_breakdown": industries
    }


@router.get("")
def get_startups(
    stage: Optional[str] = Query(None),
    industry: Optional[str] = Query(None),
    hiring: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Returns all startups with rich filtering, search, and user state."""
    query = db.query(Startup)
    
    if stage and stage != "all":
        query = query.filter(Startup.stage.ilike(f"%{stage}%"))
    if industry and industry != "all":
        query = query.filter(Startup.industry.ilike(f"%{industry}%"))
    if hiring and hiring != "all":
        query = query.filter(Startup.hiring_status.ilike(f"%{hiring}%"))
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Startup.name.ilike(term),
                Startup.tagline.ilike(term),
                Startup.description.ilike(term),
                Startup.founder_name.ilike(term),
                Startup.industry.ilike(term),
                Startup.open_roles.ilike(term),
                Startup.headquarters.ilike(term)
            )
        )
        
    startups = query.order_by(Startup.created_at.desc()).all()
    
    user_inquired_ids = set()
    if current_user:
        user_inqs = db.query(StartupInquiry.startup_id).filter(
            StartupInquiry.user_id == current_user.id
        ).all()
        user_inquired_ids = {i[0] for i in user_inqs}

    results = []
    for s in startups:
        roles_list = [r.strip() for r in (s.open_roles or "").split(",") if r.strip()]
        
        results.append({
            "id": s.id,
            "name": s.name,
            "tagline": s.tagline,
            "founder_name": s.founder_name,
            "founder_id": s.founder_id,
            "co_founders": s.co_founders or "",
            "batch_year": s.batch_year or "Class of 2019",
            "industry": s.industry,
            "stage": s.stage,
            "website": s.website,
            "pitch_deck_url": s.pitch_deck_url or "",
            "funding_raised": s.funding_raised,
            "valuation": s.valuation or "Undisclosed",
            "hiring_status": s.hiring_status,
            "open_roles": roles_list,
            "incubation_status": s.incubation_status or "",
            "headquarters": s.headquarters or "India",
            "team_size": s.team_size or 5,
            "upvotes_count": s.upvotes_count or 0,
            "description": s.description,
            "logo_url": s.logo_url or "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200",
            "created_at": s.created_at.isoformat() if s.created_at else None,
            "has_inquired": s.id in user_inquired_ids,
            "is_founder": current_user is not None and (s.founder_id == current_user.id or current_user.role == "faculty"),
            "inquiries_count": len(s.inquiries) if s.inquiries else 0
        })
        
    return results


@router.get("/{startup_id}")
def get_startup_detail(
    startup_id: str,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Detailed view for a single startup."""
    s = db.query(Startup).filter(Startup.id == startup_id).first()
    if not s:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    roles_list = [r.strip() for r in (s.open_roles or "").split(",") if r.strip()]
    
    inquiries_data = []
    if current_user and (s.founder_id == current_user.id or current_user.role == "faculty"):
        inquiries_data = [
            {
                "id": i.id,
                "sender_name": i.sender_name,
                "sender_email": i.sender_email,
                "sender_role": i.sender_role,
                "inquiry_type": i.inquiry_type,
                "message": i.message,
                "cheque_size_or_skills": i.cheque_size_or_skills,
                "status": i.status,
                "created_at": i.created_at.isoformat() if i.created_at else None
            }
            for i in s.inquiries
        ]

    return {
        "id": s.id,
        "name": s.name,
        "tagline": s.tagline,
        "founder_name": s.founder_name,
        "founder_id": s.founder_id,
        "co_founders": s.co_founders or "",
        "batch_year": s.batch_year or "Class of 2019",
        "industry": s.industry,
        "stage": s.stage,
        "website": s.website,
        "pitch_deck_url": s.pitch_deck_url or "",
        "funding_raised": s.funding_raised,
        "valuation": s.valuation or "Undisclosed",
        "hiring_status": s.hiring_status,
        "open_roles": roles_list,
        "incubation_status": s.incubation_status or "",
        "headquarters": s.headquarters or "India",
        "team_size": s.team_size or 5,
        "upvotes_count": s.upvotes_count or 0,
        "description": s.description,
        "logo_url": s.logo_url,
        "created_at": s.created_at.isoformat() if s.created_at else None,
        "inquiries": inquiries_data
    }


@router.post("")
def register_startup(
    payload: StartupCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Registers a new student or alumni venture in the ecosystem."""
    startup = Startup(
        name=payload.name,
        tagline=payload.tagline,
        founder_name=f"{current_user.full_name} ({payload.batch_year or 'Founder'})",
        founder_id=current_user.id,
        co_founders=payload.co_founders or "",
        batch_year=payload.batch_year or "Class of 2024",
        industry=payload.industry,
        stage=payload.stage,
        website=payload.website,
        pitch_deck_url=payload.pitch_deck_url or "",
        funding_raised=payload.funding_raised,
        valuation=payload.valuation or "$10,000,000",
        hiring_status=payload.hiring_status,
        open_roles=payload.open_roles or "",
        incubation_status=payload.incubation_status or "MSGI TBI Fellow",
        headquarters=payload.headquarters or "India",
        team_size=payload.team_size or 5,
        upvotes_count=1,
        description=payload.description,
        logo_url=payload.logo_url or "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200"
    )
    db.add(startup)
    db.commit()
    db.refresh(startup)
    return {"message": "Startup listed in MSGI Ecosystem", "startup_id": startup.id}


@router.put("/{startup_id}")
def update_startup(
    startup_id: str,
    payload: StartupUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Updates venture details."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    if current_user.role != "faculty" and startup.founder_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only startup founders or faculty may edit this venture")
        
    for field, val in payload.dict(exclude_unset=True).items():
        if val is not None:
            setattr(startup, field, val)
            
    db.commit()
    db.refresh(startup)
    return {"message": "Venture updated successfully", "startup_id": startup.id}


@router.delete("/{startup_id}")
def delete_startup(
    startup_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes a venture."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    if current_user.role != "faculty" and startup.founder_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only startup founders or faculty may delete this venture")
        
    db.delete(startup)
    db.commit()
    return {"message": f"Startup '{startup.name}' deleted successfully"}


@router.post("/{startup_id}/upvote")
def upvote_startup(
    startup_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upvote / endorse an ecosystem venture."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    startup.upvotes_count = (startup.upvotes_count or 0) + 1
    db.commit()
    return {"message": "Endorsement recorded", "upvotes_count": startup.upvotes_count}


@router.post("/{startup_id}/inquire")
def submit_inquiry(
    startup_id: str,
    payload: InquiryCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Submit angel syndicate interest, co-founder interest, or job application."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    inquiry = StartupInquiry(
        startup_id=startup_id,
        user_id=current_user.id,
        inquiry_type=payload.inquiry_type,
        sender_name=current_user.full_name,
        sender_email=current_user.email,
        sender_role=current_user.role,
        message=payload.message,
        cheque_size_or_skills=payload.cheque_size_or_skills or "",
        status="pending"
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    
    return {
        "message": f"Inquiry dispatched to {startup.name} founding team ({startup.founder_name})",
        "inquiry_id": inquiry.id,
        "status": inquiry.status
    }


@router.get("/{startup_id}/inquiries")
def get_startup_inquiries(
    startup_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """View candidate and investor inquiries (founders and faculty)."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    if current_user.role != "faculty" and startup.founder_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only founders may view inquiries")
        
    inquiries = db.query(StartupInquiry).filter(StartupInquiry.startup_id == startup_id).all()
    return [
        {
            "id": i.id,
            "sender_name": i.sender_name,
            "sender_email": i.sender_email,
            "sender_role": i.sender_role,
            "inquiry_type": i.inquiry_type,
            "message": i.message,
            "cheque_size_or_skills": i.cheque_size_or_skills,
            "status": i.status,
            "created_at": i.created_at.isoformat() if i.created_at else None
        }
        for i in inquiries
    ]


@router.put("/{startup_id}/inquiries/{inquiry_id}")
def update_inquiry_status(
    startup_id: str,
    inquiry_id: str,
    payload: InquiryStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update status of inquiry (reviewed, connected)."""
    startup = db.query(Startup).filter(Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")
        
    if current_user.role != "faculty" and startup.founder_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only founders may update inquiry status")
        
    inq = db.query(StartupInquiry).filter(
        StartupInquiry.id == inquiry_id,
        StartupInquiry.startup_id == startup_id
    ).first()
    if not inq:
        raise HTTPException(status_code=404, detail="Inquiry not found")
        
    inq.status = payload.status
    db.commit()
    return {"message": f"Inquiry marked as '{payload.status}'", "status": inq.status}


@router.get("/my/ventures")
def get_my_ventures(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Returns ventures founded by the user and inquiries sent by them."""
    my_ventures = db.query(Startup).filter(Startup.founder_id == current_user.id).all()
    my_inquiries = db.query(StartupInquiry).filter(StartupInquiry.user_id == current_user.id).all()
    
    inqs_data = []
    for i in my_inquiries:
        s = i.startup
        inqs_data.append({
            "id": i.id,
            "startup_id": i.startup_id,
            "startup_name": s.name if s else "Unknown Venture",
            "inquiry_type": i.inquiry_type,
            "message": i.message,
            "status": i.status,
            "created_at": i.created_at.isoformat() if i.created_at else None
        })
        
    ventures_data = [
        {
            "id": s.id,
            "name": s.name,
            "tagline": s.tagline,
            "stage": s.stage,
            "funding_raised": s.funding_raised,
            "valuation": s.valuation,
            "inquiries_count": len(s.inquiries)
        }
        for s in my_ventures
    ]
    
    return {
        "my_ventures": ventures_data,
        "my_inquiries": inqs_data
    }
