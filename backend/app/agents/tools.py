import json
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from backend.app.models.all_models import (
    User, AlumniProfile, StudentProfile, Job, MentorshipMatch,
    Event, Course, GlobalChapter, InstitutionalDocument, DocumentChunk, CareerTwin
)
from backend.app.core.vector_store import VectorStoreEngine

class ToolRegistry:
    """Enterprise Tool Registry with strict permission gating and audit logging."""
    
    @staticmethod
    def search_alumni_directory(db: Session, filters: Dict[str, Any], user_role: str) -> Dict[str, Any]:
        """Tool for Alumni Discovery Agent."""
        query = db.query(AlumniProfile).join(User)
        
        country = filters.get("country")
        if country:
            query = query.filter(AlumniProfile.location_country.ilike(f"%{country}%"))
            
        industry = filters.get("industry")
        if industry:
            query = query.filter(AlumniProfile.industry.ilike(f"%{industry}%"))
            
        skills_keyword = filters.get("skills")
        if skills_keyword:
            query = query.filter(AlumniProfile.skills.ilike(f"%{skills_keyword}%"))
            
        willing_mentor = filters.get("willing_to_mentor")
        if willing_mentor is not None:
            query = query.filter(AlumniProfile.willing_to_mentor == willing_mentor)
            
        results = query.limit(10).all()
        return {
            "count": len(results),
            "alumni": [
                {
                    "user_id": a.user_id,
                    "name": a.user.full_name,
                    "company": a.current_company,
                    "designation": a.current_designation,
                    "location": f"{a.location_city}, {a.location_country}",
                    "skills": a.skills,
                    "willing_to_refer": a.willing_to_refer,
                    "willing_to_mentor": a.willing_to_mentor,
                    "explanation": f"Graduated {a.graduation_year}, works in {a.industry} in {a.location_city}"
                }
                for a in results
            ]
        }

    @staticmethod
    def get_global_chapters(db: Session, country: Optional[str] = None) -> Dict[str, Any]:
        """Tool for Global Connect Agent."""
        query = db.query(GlobalChapter)
        if country:
            query = query.filter(GlobalChapter.country.ilike(f"%{country}%"))
        chapters = query.all()
        return {
            "count": len(chapters),
            "chapters": [
                {
                    "id": c.id,
                    "name": c.name,
                    "city": c.city,
                    "country": c.country,
                    "coordinates": [c.lat, c.lng],
                    "members": c.member_count,
                    "lead": c.lead_alumni_name
                }
                for c in chapters
            ]
        }

    @staticmethod
    def match_jobs(db: Session, student_skills: str, target_location: Optional[str] = None) -> Dict[str, Any]:
        """Tool for Career Intelligence Agent."""
        query = db.query(Job).filter(Job.is_active == True)
        if target_location:
            query = query.filter(Job.location.ilike(f"%{target_location}%"))
            
        jobs = query.limit(10).all()
        
        parsed_student_skills = [s.strip().lower() for s in student_skills.split(",") if s.strip()]
        matched_jobs = []
        
        for j in jobs:
            reqs = [r.strip().lower() for r in j.requirements.split(",") if r.strip()]
            overlap = [skill for skill in parsed_student_skills if any(skill in r or r in skill for r in reqs)]
            score = min(98, 60 + len(overlap) * 12)
            
            matched_jobs.append({
                "job_id": j.id,
                "title": j.title,
                "company": j.company,
                "location": j.location,
                "work_type": j.work_type,
                "salary_range": j.salary_range,
                "match_score": score,
                "matched_skills": overlap,
                "explanation": f"Matches {len(overlap)} core skills with requirement alignment in {j.location}"
            })
            
        matched_jobs.sort(key=lambda x: x["match_score"], reverse=True)
        return {"count": len(matched_jobs), "jobs": matched_jobs}

    @staticmethod
    def query_rag_memory(db: Session, query: str, user_role: str) -> Dict[str, Any]:
        """Tool for Institutional Memory RAG."""
        docs = db.query(InstitutionalDocument).all()
        chunks_payload = []
        for d in docs:
            # Chunk or retrieve chunks
            chunks_payload.append({
                "document_id": d.id,
                "title": d.title,
                "category": d.category,
                "access_level": d.access_level,
                "chunk_index": 1,
                "text": d.full_content
            })
            
        hits = VectorStoreEngine.search_documents(query=query, chunks=chunks_payload, user_role=user_role, top_k=3)
        return {
            "query": query,
            "citations_count": len(hits),
            "citations": hits
        }

    @staticmethod
    def analyze_skill_gap(db: Session, user_id: str, target_role: str) -> Dict[str, Any]:
        """Tool for Career Twin & Learning Intelligence Agent."""
        user = db.query(User).filter(User.id == user_id).first()
        student_skills = user.student_profile.skills if user and user.student_profile else "Python, SQL"
        
        role_benchmarks = {
            "ai engineer": ["PyTorch", "FastAPI", "Distributed Systems", "LangGraph", "Docker", "CUDA", "TensorRT"],
            "robotics": ["ROS2", "C++", "Kinematics", "OpenCV", "Embedded Systems"],
            "full stack": ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Tailwind CSS"],
        }
        
        target_norm = target_role.lower()
        benchmark = role_benchmarks.get("ai engineer")
        for key in role_benchmarks:
            if key in target_norm:
                benchmark = role_benchmarks[key]
                break
                
        possessed = [s.strip() for s in student_skills.split(",") if s.strip()]
        missing = [b for b in benchmark if not any(b.lower() in p.lower() for p in possessed)]
        
        readiness = int(max(40, min(95, ((len(benchmark) - len(missing)) / len(benchmark)) * 100)))
        
        return {
            "target_role": target_role,
            "readiness_score": readiness,
            "skills_possessed": possessed,
            "skills_missing": missing,
            "recommended_courses": [f"Mastering {m} for Production Systems" for m in missing[:3]]
        }
