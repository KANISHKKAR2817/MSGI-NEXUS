from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from sqlalchemy import or_
from backend.app.database import get_db
from backend.app.models.all_models import MentorshipMatch, AlumniProfile, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/mentorship", tags=["Module 04: MentorMatch"])

class MentorshipRequestCreate(BaseModel):
    mentor_id: str
    topic: str = "Career Guidance & Technical Architecture"
    goals: str

class FeedbackCreate(BaseModel):
    rating: float
    feedback: str = ""

@router.get("/mentors")
def get_mentors(
    topic: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(AlumniProfile).join(User).filter(
        AlumniProfile.willing_to_mentor == True,
        User.is_active == True
    )
    if country:
        query = query.filter(AlumniProfile.location_country.ilike(f"%{country}%"))
    if topic:
        query = query.filter(
            or_(
                AlumniProfile.skills.ilike(f"%{topic}%"),
                AlumniProfile.current_designation.ilike(f"%{topic}%")
            )
        )
        
    mentors = query.all()
    return [
        {
            "id": m.id,
            "user_id": m.user_id,
            "full_name": m.user.full_name,
            "avatar_url": m.user.avatar_url,
            "company": m.current_company,
            "designation": m.current_designation,
            "location": f"{m.location_city}, {m.location_country}",
            "graduation_year": m.graduation_year,
            "experience_years": m.experience_years,
            "skills": [s.strip() for s in m.skills.split(",") if s.strip()],
            "rating": 4.9,
            "total_mentees": 18,
            "availability": "Available (2 slots this month)"
        }
        for m in mentors
    ]

@router.post("/request")
def request_mentorship(
    payload: MentorshipRequestCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    mentor_user = db.query(User).filter(User.id == payload.mentor_id).first()
    if not mentor_user:
        raise HTTPException(status_code=404, detail="Mentor not found")
        
    match = MentorshipMatch(
        mentor_id=payload.mentor_id,
        mentee_id=current_user.id,
        topic=payload.topic,
        goals=payload.goals,
        status="requested"
    )
    db.add(match)
    db.commit()
    db.refresh(match)
    return {"message": f"Mentorship request submitted to {mentor_user.full_name}", "match_id": match.id}

@router.get("/my-mentorships")
def get_my_mentorships(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    matches = db.query(MentorshipMatch).filter(
        or_(
            MentorshipMatch.mentee_id == current_user.id,
            MentorshipMatch.mentor_id == current_user.id
        )
    ).all()

    results = []
    for m in matches:
        is_mentor = m.mentor_id == current_user.id
        counterpart_id = m.mentee_id if is_mentor else m.mentor_id
        counterpart = db.query(User).filter(User.id == counterpart_id).first()
        
        results.append({
            "id": m.id,
            "topic": m.topic,
            "goals": m.goals,
            "status": m.status,
            "sessions_completed": m.sessions_completed,
            "next_session": m.next_session,
            "mentor_rating": m.mentor_rating,
            "is_mentor": is_mentor,
            "counterpart": {
                "id": counterpart.id if counterpart else "",
                "name": counterpart.full_name if counterpart else "Unknown",
                "avatar_url": counterpart.avatar_url if counterpart else "",
                "headline": counterpart.headline if counterpart else ""
            }
        })
    return results
