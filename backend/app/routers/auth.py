from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import (
    User, StudentProfile, AlumniProfile, FacultyProfile, RecruiterProfile, CareerTwin
)
from backend.app.core.security import verify_password, hash_password, create_access_token
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication & RBAC"])

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: str = "student"
    department: str = "Computer Science & Engineering"

class QuickSwitchRequest(BaseModel):
    role: str

def serialize_user(user: User) -> Dict[str, Any]:
    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role,
        "department": user.department,
        "headline": user.headline,
        "bio": user.bio,
        "location": user.location,
        "avatar_url": user.avatar_url,
        "is_verified": user.is_verified,
        "has_student_profile": bool(user.student_profile),
        "has_alumni_profile": bool(user.alumni_profile),
        "has_faculty_profile": bool(user.faculty_profile),
        "has_recruiter_profile": bool(user.recruiter_profile),
    }

@router.post("/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Account is deactivated")
        
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": serialize_user(user)
    }

@router.post("/quick-switch")
def quick_switch_demo(payload: QuickSwitchRequest, db: Session = Depends(get_db)):
    """
    Seamless role switcher for verification, demo evaluation, and multi-persona testing.
    Switches to verified seed accounts for student, alumni, faculty, recruiter, admin.
    """
    role_email_map = {
        "student": "student@msgi.nexus",
        "alumni": "alumni@msgi.nexus",
        "faculty": "faculty@msgi.nexus",
        "recruiter": "recruiter@msgi.nexus",
        "admin": "admin@msgi.nexus"
    }
    target_email = role_email_map.get(payload.role.lower())
    if not target_email:
        raise HTTPException(status_code=400, detail=f"Invalid demo role. Allowed: {list(role_email_map.keys())}")
        
    user = db.query(User).filter(User.email == target_email).first()
    if not user:
        raise HTTPException(status_code=404, detail="Demo account not found. Run seed script first.")
        
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": serialize_user(user)
    }

@router.post("/register")
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email is already registered")
        
    user = User(
        email=payload.email,
        hashed_password=hash_password(payload.password),
        full_name=payload.full_name,
        role=payload.role.lower(),
        department=payload.department,
        is_active=True,
        is_verified=True
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Initialize associated role profile
    if user.role == "student":
        db.add(StudentProfile(user_id=user.id, degree="B.Tech Computer Science"))
        db.add(CareerTwin(user_id=user.id, target_role="Software Engineer"))
    elif user.role == "alumni":
        db.add(AlumniProfile(user_id=user.id, current_company="Tech Industry"))
    elif user.role == "faculty":
        db.add(FacultyProfile(user_id=user.id, department=user.department))
    elif user.role == "recruiter":
        db.add(RecruiterProfile(user_id=user.id, company_name="Partner Enterprise"))
    db.commit()

    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": serialize_user(user)
    }

@router.get("/me")
def get_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    user_data = serialize_user(current_user)
    if current_user.student_profile:
        user_data["student_profile"] = {
            "student_id": current_user.student_profile.student_id,
            "batch_year": current_user.student_profile.batch_year,
            "degree": current_user.student_profile.degree,
            "cgpa": current_user.student_profile.cgpa,
            "skills": current_user.student_profile.skills,
            "interests": current_user.student_profile.interests,
            "career_goals": current_user.student_profile.career_goals
        }
    if current_user.alumni_profile:
        user_data["alumni_profile"] = {
            "graduation_year": current_user.alumni_profile.graduation_year,
            "current_company": current_user.alumni_profile.current_company,
            "current_designation": current_user.alumni_profile.current_designation,
            "industry": current_user.alumni_profile.industry,
            "skills": current_user.alumni_profile.skills,
            "willing_to_mentor": current_user.alumni_profile.willing_to_mentor,
            "willing_to_refer": current_user.alumni_profile.willing_to_refer,
            "location_city": current_user.alumni_profile.location_city,
            "location_country": current_user.alumni_profile.location_country
        }
    return user_data
