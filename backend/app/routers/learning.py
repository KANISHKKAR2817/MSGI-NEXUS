from fastapi import APIRouter, Depends, HTTPException
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Course, CourseEnrollment, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/learning", tags=["Module 09: Learning Academy"])

@router.get("/courses")
def get_courses(db: Session = Depends(get_db)):
    courses = db.query(Course).all()
    return [
        {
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
            "description": c.description
        }
        for c in courses
    ]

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
        return {"message": "Already enrolled", "enrollment_id": existing.id, "progress": existing.progress_percentage}

    enrollment = CourseEnrollment(
        course_id=course_id,
        user_id=current_user.id,
        progress_percentage=10,
        status="in_progress"
    )
    course.enrolled_count += 1
    db.add(enrollment)
    db.commit()
    return {"message": f"Successfully enrolled in {course.title}!", "progress": 10}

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
                "progress_percentage": e.progress_percentage,
                "status": e.status,
                "thumbnail_url": course.thumbnail_url
            })
    return results
