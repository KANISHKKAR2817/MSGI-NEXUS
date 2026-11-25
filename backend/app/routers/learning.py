from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import or_
import json

from backend.app.database import get_db
from backend.app.models.all_models import Course, CourseEnrollment, User
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/learning", tags=["Module 09: Learning Academy & Masterclasses"])

# =========================================================================
# SCHEMAS
# =========================================================================
class CourseCreate(BaseModel):
    title: str
    instructor_name: str
    category: str
    level: str = "Advanced"
    duration_hours: int = 20
    modules_count: int = 6
    description: str
    certification_name: Optional[str] = "MSGI Accredited Masterclass Certificate"
    prerequisites: Optional[str] = "Python, Fundamentals"
    thumbnail_url: Optional[str] = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"

# =========================================================================
# ENDPOINTS
# =========================================================================
@router.get("/metrics")
def get_learning_metrics(db: Session = Depends(get_db)):
    """Summary metrics for Module 09 Learning Academy."""
    courses = db.query(Course).all()
    total_enrolled = sum(c.enrolled_count or 0 for c in courses)
    total_hours = sum(c.duration_hours or 0 for c in courses)
    avg_rating = round(sum(c.rating or 4.9 for c in courses) / max(len(courses), 1), 2)
    
    categories = {}
    for c in courses:
        categories[c.category] = categories.get(c.category, 0) + 1

    return {
        "total_courses": len(courses),
        "total_enrolled_learners": total_enrolled,
        "total_accredited_hours": total_hours,
        "average_rating": avg_rating,
        "categories_breakdown": categories
    }

@router.get("/courses")
def get_courses(
    category: Optional[str] = Query(None),
    level: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    query = db.query(Course)
    
    if category and category != "all":
        query = query.filter(Course.category.ilike(f"%{category}%"))
    if level and level != "all":
        query = query.filter(Course.level.ilike(f"%{level}%"))
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Course.title.ilike(term),
                Course.instructor_name.ilike(term),
                Course.description.ilike(term),
                Course.category.ilike(term)
            )
        )
        
    courses = query.all()
    
    # Check current user enrollments
    enrolled_course_ids = set()
    if current_user:
        enrollments = db.query(CourseEnrollment.course_id).filter(
            CourseEnrollment.user_id == current_user.id
        ).all()
        enrolled_course_ids = {e[0] for e in enrollments}

    results = []
    for c in courses:
        syllabus = []
        if c.syllabus_json:
            try:
                syllabus = json.loads(c.syllabus_json)
            except Exception:
                syllabus = []
                
        results.append({
            "id": c.id,
            "title": c.title,
            "instructor_name": c.instructor_name,
            "category": c.category,
            "level": c.level,
            "duration_hours": c.duration_hours,
            "modules_count": c.modules_count,
            "enrolled_count": c.enrolled_count,
            "rating": c.rating,
            "thumbnail_url": c.thumbnail_url,
            "description": c.description,
            "certification_name": c.certification_name,
            "prerequisites": c.prerequisites,
            "syllabus": syllabus,
            "is_enrolled": c.id in enrolled_course_ids
        })
    return results

@router.get("/courses/{course_id}")
def get_course_detail(course_id: str, db: Session = Depends(get_db)):
    c = db.query(Course).filter(Course.id == course_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Course not found")
        
    syllabus = []
    if c.syllabus_json:
        try:
            syllabus = json.loads(c.syllabus_json)
        except Exception:
            syllabus = []
            
    return {
        "id": c.id,
        "title": c.title,
        "instructor_name": c.instructor_name,
        "category": c.category,
        "level": c.level,
        "duration_hours": c.duration_hours,
        "modules_count": c.modules_count,
        "enrolled_count": c.enrolled_count,
        "rating": c.rating,
        "thumbnail_url": c.thumbnail_url,
        "description": c.description,
        "certification_name": c.certification_name,
        "prerequisites": c.prerequisites,
        "syllabus": syllabus
    }

@router.post("/courses/{course_id}/enroll")
def enroll_course(
    course_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    existing = db.query(CourseEnrollment).filter(
        CourseEnrollment.course_id == course_id,
        CourseEnrollment.user_id == current_user.id
    ).first()
    if existing:
        return {"message": f"Already enrolled in {course.title}", "enrollment_id": existing.id, "progress": existing.progress_percentage}

    enrollment = CourseEnrollment(
        course_id=course_id,
        user_id=current_user.id,
        progress_percentage=15,
        status="in_progress"
    )
    course.enrolled_count = (course.enrolled_count or 0) + 1
    db.add(enrollment)
    db.commit()
    return {"message": f"Successfully enrolled in {course.title}! 15% Starter progress unlocked.", "progress": 15}

@router.get("/my-courses")
def get_my_courses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    enrollments = db.query(CourseEnrollment).filter(CourseEnrollment.user_id == current_user.id).all()
    results = []
    for e in enrollments:
        course = db.query(Course).filter(Course.id == e.course_id).first()
        if course:
            results.append({
                "enrollment_id": e.id,
                "course_id": course.id,
                "title": course.title,
                "instructor": course.instructor_name,
                "category": course.category,
                "level": course.level,
                "duration_hours": course.duration_hours,
                "progress_percentage": e.progress_percentage,
                "status": e.status,
                "thumbnail_url": course.thumbnail_url,
                "certification_name": course.certification_name
            })
    return results
