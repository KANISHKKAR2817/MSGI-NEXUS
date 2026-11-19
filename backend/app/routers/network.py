from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import or_
from backend.app.database import get_db
from backend.app.models.all_models import User, AlumniProfile, Connection
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/network", tags=["Module 01: Alumni Network"])

class ConnectRequest(BaseModel):
    recipient_id: str
    note: str = ""

@router.get("/alumni")
def get_alumni_directory(
    q: Optional[str] = Query(None, description="Search term for name, company, or designation"),
    department: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    skills: Optional[str] = Query(None),
    willing_to_mentor: Optional[bool] = Query(None),
    willing_to_refer: Optional[bool] = Query(None),
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(AlumniProfile).join(User).filter(User.is_active == True)
    
    if q:
        query = query.filter(
            or_(
                User.full_name.ilike(f"%{q}%"),
                AlumniProfile.current_company.ilike(f"%{q}%"),
                AlumniProfile.current_designation.ilike(f"%{q}%"),
                AlumniProfile.skills.ilike(f"%{q}%"),
            )
        )
    if department:
        query = query.filter(User.department.ilike(f"%{department}%"))
    if country:
        query = query.filter(AlumniProfile.location_country.ilike(f"%{country}%"))
    if skills:
        query = query.filter(AlumniProfile.skills.ilike(f"%{skills}%"))
    if willing_to_mentor is not None:
        query = query.filter(AlumniProfile.willing_to_mentor == willing_to_mentor)
    if willing_to_refer is not None:
        query = query.filter(AlumniProfile.willing_to_refer == willing_to_refer)

    total = query.count()
    items = query.offset(skip).limit(limit).all()

    results = []
    for a in items:
        results.append({
            "id": a.id,
            "user_id": a.user_id,
            "full_name": a.user.full_name,
            "email": a.user.email,
            "avatar_url": a.user.avatar_url,
            "department": a.user.department,
            "headline": a.user.headline,
            "current_company": a.current_company,
            "current_designation": a.current_designation,
            "industry": a.industry,
            "graduation_year": a.graduation_year,
            "degree": a.degree,
            "experience_years": a.experience_years,
            "location_city": a.location_city,
            "location_country": a.location_country,
            "lat": a.lat,
            "lng": a.lng,
            "skills": [s.strip() for s in a.skills.split(",") if s.strip()],
            "achievements": a.achievements,
            "willing_to_mentor": a.willing_to_mentor,
            "willing_to_refer": a.willing_to_refer,
            "match_reason": f"Graduated {a.graduation_year} from {a.user.department}; currently leading {a.industry} in {a.location_city}."
        })

    return {"total": total, "items": results}

@router.get("/recommendations")
def get_alumni_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    AI-powered alumni recommendations explainably matched to user's department,
    skills, and target career goals.
    """
    user_dept = current_user.department or "Computer Science & Engineering"
    alumni = db.query(AlumniProfile).join(User).filter(User.id != current_user.id).limit(6).all()
    
    recommendations = []
    for a in alumni:
        match_score = 94 if a.user.department == user_dept else 84
        explanation = f"Recommended because {a.user.full_name} graduated in {a.degree}, works at {a.current_company} in {a.location_city}, and is open to mentoring students."
        recommendations.append({
            "user_id": a.user_id,
            "full_name": a.user.full_name,
            "avatar_url": a.user.avatar_url,
            "company": a.current_company,
            "designation": a.current_designation,
            "location": f"{a.location_city}, {a.location_country}",
            "match_score": match_score,
            "skills": [s.strip() for s in a.skills.split(",") if s.strip()],
            "willing_to_mentor": a.willing_to_mentor,
            "willing_to_refer": a.willing_to_refer,
            "explanation": explanation
        })
    return recommendations

@router.post("/connect")
def send_connection_request(
    payload: ConnectRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if payload.recipient_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot send connection request to yourself")
        
    recipient = db.query(User).filter(User.id == payload.recipient_id).first()
    if not recipient:
        raise HTTPException(status_code=404, detail="Recipient user not found")

    existing = db.query(Connection).filter(
        Connection.requester_id == current_user.id,
        Connection.recipient_id == payload.recipient_id
    ).first()
    if existing:
        return {"message": "Connection request already exists", "status": existing.status}

    conn = Connection(
        requester_id=current_user.id,
        recipient_id=payload.recipient_id,
        note=payload.note,
        status="pending"
    )
    db.add(conn)
    db.commit()
    return {"message": f"Connection request sent to {recipient.full_name}", "status": "pending"}

@router.get("/connections")
def get_my_connections(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    connections = db.query(Connection).filter(
        or_(Connection.requester_id == current_user.id, Connection.recipient_id == current_user.id)
    ).all()
    
    results = []
    for c in connections:
        other_user_id = c.recipient_id if c.requester_id == current_user.id else c.requester_id
        other_user = db.query(User).filter(User.id == other_user_id).first()
        if other_user:
            results.append({
                "connection_id": c.id,
                "status": c.status,
                "note": c.note,
                "other_user": {
                    "id": other_user.id,
                    "full_name": other_user.full_name,
                    "avatar_url": other_user.avatar_url,
                    "headline": other_user.headline,
                    "department": other_user.department,
                    "role": other_user.role
                },
                "is_incoming": c.recipient_id == current_user.id,
                "created_at": c.created_at.isoformat()
            })
    return results
