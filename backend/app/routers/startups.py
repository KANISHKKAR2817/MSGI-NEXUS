from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Startup, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/startups", tags=["Module 08: Startup Ecosystem"])

class StartupCreate(BaseModel):
    name: str
    tagline: str
    industry: str
    stage: str = "Seed"
    website: str
    funding_raised: str = "$0"
    hiring_status: str = "Hiring"
    description: str

@router.get("")
def get_startups(
    stage: Optional[str] = Query(None),
    industry: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Startup)
    if stage:
        query = query.filter(Startup.stage.ilike(f"%{stage}%"))
    if industry:
        query = query.filter(Startup.industry.ilike(f"%{industry}%"))
        
    startups = query.all()
    return [
        {
            "id": s.id,
            "name": s.name,
            "tagline": s.tagline,
            "founder_name": s.founder_name,
            "industry": s.industry,
            "stage": s.stage,
            "website": s.website,
            "funding_raised": s.funding_raised,
            "hiring_status": s.hiring_status,
            "description": s.description,
            "logo_url": s.logo_url
        }
        for s in startups
    ]

@router.post("")
def register_startup(
    payload: StartupCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    startup = Startup(
        name=payload.name,
        tagline=payload.tagline,
        founder_name=f"{current_user.full_name} ({current_user.role.capitalize()})",
        founder_id=current_user.id,
        industry=payload.industry,
        stage=payload.stage,
        website=payload.website,
        funding_raised=payload.funding_raised,
        hiring_status=payload.hiring_status,
        description=payload.description
    )
    db.add(startup)
    db.commit()
    db.refresh(startup)
    return {"message": "Startup listed in MSGI Ecosystem", "startup_id": startup.id}
