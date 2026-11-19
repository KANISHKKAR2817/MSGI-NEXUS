import json
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import (
    User, CareerTwin, StudentProfile, AlumniProfile, Job, MentorshipMatch,
    Startup, Event, Project, DonationCampaign, InstitutionalDocument
)
from backend.app.core.rbac import get_current_user, get_optional_user
from backend.app.core.vector_store import VectorStoreEngine

router = APIRouter(prefix="/innovations", tags=["The 5 Signature Innovations"])

# ==========================================
# INNOVATION C: CAREER TWIN
# ==========================================
class CareerTwinUpdate(BaseModel):
    target_role: Optional[str] = None
    target_country: Optional[str] = None
    skills_possessed: Optional[str] = None

@router.get("/career-twin")
def get_career_twin(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    twin = db.query(CareerTwin).filter(CareerTwin.user_id == current_user.id).first()
    if not twin:
        twin = CareerTwin(
            user_id=current_user.id,
            target_role="AI Systems Engineer (Tokyo)",
            target_country="Japan",
            readiness_score=82,
            skills_possessed="Python, PyTorch, React, TypeScript, FastAPI, Machine Learning, SQL",
            skills_missing="ROS2, TensorRT, Japanese Business JLPT N2, Embedded CUDA",
            roadmap_steps_json=json.dumps([
                {"phase": "Phase 1: Foundation Gap", "title": "Embedded CUDA & TensorRT Model Acceleration", "status": "in_progress", "progress": 60},
                {"phase": "Phase 2: Robotics", "title": "ROS2 Navigation & Physical Sensor Pipeline", "status": "pending", "progress": 20},
                {"phase": "Phase 3: Language & Culture", "title": "Business Japanese JLPT N2 Technical Vocabulary", "status": "in_progress", "progress": 75},
                {"phase": "Phase 4: Capstone", "title": "Deploy Autonomous Agent on Edge Device with Sony Alum Review", "status": "pending", "progress": 0}
            ])
        )
        db.add(twin)
        db.commit()
        db.refresh(twin)

    roadmap = json.loads(twin.roadmap_steps_json or "[]")
    skills_pos_list = [s.strip() for s in twin.skills_possessed.split(",") if s.strip()]
    skills_mis_list = [s.strip() for s in twin.skills_missing.split(",") if s.strip()]

    return {
        "id": twin.id,
        "user_id": twin.user_id,
        "target_role": twin.target_role,
        "target_country": twin.target_country,
        "readiness_score": twin.readiness_score,
        "skills_possessed": skills_pos_list,
        "skills_missing": skills_mis_list,
        "roadmap": roadmap,
        "last_sync": twin.last_sync.isoformat()
    }

@router.put("/career-twin")
def update_career_twin(
    payload: CareerTwinUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    twin = db.query(CareerTwin).filter(CareerTwin.user_id == current_user.id).first()
    if not twin:
        raise HTTPException(status_code=404, detail="Career Twin not found")
        
    if payload.target_role:
        twin.target_role = payload.target_role
    if payload.target_country:
        twin.target_country = payload.target_country
    if payload.skills_possessed:
        twin.skills_possessed = payload.skills_possessed
        
    db.commit()
    return {"message": "Career Twin synchronized successfully"}

# ==========================================
# INNOVATION B: RELATIONSHIP INTELLIGENCE GRAPH
# ==========================================
@router.get("/relationship-graph")
def get_relationship_graph(
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """
    Returns an explainable interconnected knowledge graph of Students, Alumni,
    Companies, Skills, Mentors, Startups, Projects, and Events.
    """
    nodes = [
        {"id": "student_aryan", "label": "Aryan Sen", "type": "Student", "department": "CSE", "size": 25},
        {"id": "alumni_kenji", "label": "Kenji Sato", "type": "Alumni", "company": "Sony AI", "size": 28},
        {"id": "alumni_maya", "label": "Dr. Maya Lin", "type": "Alumni", "company": "DeepMind", "size": 28},
        {"id": "alumni_akira", "label": "Akira Tanaka", "type": "Alumni", "company": "DroneFlow", "size": 28},
        {"id": "comp_sony", "label": "Sony AI", "type": "Company", "location": "Tokyo", "size": 32},
        {"id": "comp_deepmind", "label": "Google DeepMind", "type": "Company", "location": "London", "size": 32},
        {"id": "comp_rakuten", "label": "Rakuten Symphony", "type": "Company", "location": "Tokyo", "size": 32},
        {"id": "skill_pytorch", "label": "PyTorch & RL", "type": "Skill", "category": "AI", "size": 20},
        {"id": "skill_ros2", "label": "ROS2 Robotics", "type": "Skill", "category": "Robotics", "size": 20},
        {"id": "skill_langgraph", "label": "Agentic LangGraph", "type": "Skill", "category": "AI", "size": 20},
        {"id": "dept_cse", "label": "School of Computing & AI", "type": "Department", "size": 35},
        {"id": "evt_summit", "label": "Global Alumni Summit 2026", "type": "Event", "size": 24},
        {"id": "proj_neural", "label": "Neural Nexus Graph", "type": "Project", "size": 22}
    ]

    links = [
        {"source": "student_aryan", "target": "dept_cse", "relationship": "enrolled_in", "strength": 1.0},
        {"source": "alumni_kenji", "target": "dept_cse", "relationship": "graduated_from", "strength": 1.0},
        {"source": "alumni_kenji", "target": "comp_sony", "relationship": "employed_at", "strength": 1.0},
        {"source": "student_aryan", "target": "alumni_kenji", "relationship": "mentored_by", "strength": 0.95, "explanation": "Kenji mentors Aryan for Tokyo AI careers"},
        {"source": "alumni_maya", "target": "comp_deepmind", "relationship": "employed_at", "strength": 1.0},
        {"source": "alumni_maya", "target": "skill_pytorch", "relationship": "expert_in", "strength": 0.9},
        {"source": "alumni_akira", "target": "skill_ros2", "relationship": "pioneering", "strength": 0.85},
        {"source": "student_aryan", "target": "skill_pytorch", "relationship": "proficient", "strength": 0.8},
        {"source": "student_aryan", "target": "skill_langgraph", "relationship": "learning", "strength": 0.75},
        {"source": "student_aryan", "target": "proj_neural", "relationship": "researching", "strength": 0.9},
        {"source": "alumni_kenji", "target": "evt_summit", "relationship": "keynote_speaker", "strength": 0.85},
        {"source": "student_aryan", "target": "evt_summit", "relationship": "registered_attendee", "strength": 0.8}
    ]

    return {
        "nodes": nodes,
        "links": links,
        "insights": [
            "Aryan Sen is 1 degree of separation from Sony AI through Mentor Kenji Sato.",
            "3 Alumni are actively publishing research in PyTorch & Multi-Agent systems matching Aryan's Career Twin goals."
        ]
    }

# ==========================================
# INNOVATION D: OPPORTUNITY RADAR
# ==========================================
@router.get("/opportunity-radar")
def get_opportunity_radar(
    category: Optional[str] = Query(None),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """
    Unified multi-dimensional opportunity radar spanning Jobs, Internships, Mentorships,
    Research, Scholarships, Startups, and Conferences with explainable match scores.
    """
    radar_items = [
        {
            "id": "opp_1",
            "category": "Career Opportunity",
            "title": "Senior AI Research Engineer (Robotics)",
            "provider": "Sony AI",
            "location": "Tokyo, Japan",
            "match_score": 96,
            "freshness": "Added 2 days ago",
            "explanation": "Direct match for your B.Tech CSE background, PyTorch skills, and stated Tokyo career goal.",
            "action_link": "/career"
        },
        {
            "id": "opp_2",
            "category": "Intelligent Mentorship",
            "title": "1-on-1 Tokyo Engineering Interview Preparation",
            "provider": "Kenji Sato (Class of 2021)",
            "location": "Tokyo / Virtual",
            "match_score": 94,
            "freshness": "Open for 2 mentees",
            "explanation": "Senior Alum in your target company with 4.95 mentor rating.",
            "action_link": "/mentorship"
        },
        {
            "id": "opp_3",
            "category": "Research Collaboration",
            "title": "Neural Nexus: Multi-Agent Graph Research",
            "provider": "Prof. Elena Vance",
            "location": "Advanced Computing Lab",
            "match_score": 91,
            "freshness": "Active Lab Recruitment",
            "explanation": "Research topic aligns with your Career Twin milestone on LangGraph and distributed reasoning.",
            "action_link": "/collaboration"
        },
        {
            "id": "opp_4",
            "category": "Institutional Conference",
            "title": "MSGI Global Alumni Summit 2026: The Intelligence Frontier",
            "provider": "Global Alumni Directorate",
            "location": "MSGI Grand Hall & Live Stream",
            "match_score": 89,
            "freshness": "December 18, 2026",
            "explanation": "Keynote by Sony and DeepMind alumni executives, prime international networking.",
            "action_link": "/events"
        },
        {
            "id": "opp_5",
            "category": "Endowment Scholarship",
            "title": "Global Student Opportunity & Excellence Grant",
            "provider": "MSGI Philanthropy Guild",
            "location": "Global Mobility",
            "match_score": 88,
            "freshness": "JPY 15M Endowment Active",
            "explanation": "Eligible for exchange students heading to Tokyo research internships.",
            "action_link": "/social-impact"
        }
    ]

    if category:
        radar_items = [item for item in radar_items if category.lower() in item["category"].lower()]
        
    return {
        "total_radar_opportunities": len(radar_items),
        "target_affinity": "AI Engineering • Tokyo, Japan",
        "items": radar_items
    }

# ==========================================
# INNOVATION E: INSTITUTIONAL MEMORY (RAG)
# ==========================================
class RAGQueryRequest(BaseModel):
    query: str

@router.post("/rag/query")
def query_institutional_memory(
    payload: RAGQueryRequest,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """
    Secure, permission-aware RAG pipeline.
    Documents are filtered based on user role BEFORE semantic scoring.
    Generates grounded responses with verifiable citations.
    """
    user_role = current_user.role if current_user else "student"
    docs = db.query(InstitutionalDocument).all()
    
    chunks_payload = []
    for d in docs:
        chunks_payload.append({
            "document_id": d.id,
            "title": d.title,
            "category": d.category,
            "access_level": d.access_level,
            "chunk_index": 1,
            "text": d.full_content
        })
        
    citations = VectorStoreEngine.search_documents(
        query=payload.query,
        chunks=chunks_payload,
        user_role=user_role,
        top_k=3
    )

    if not citations:
        return {
            "query": payload.query,
            "grounded_response": "I could not find permitted institutional records matching your query within the knowledge repository.",
            "citations": []
        }

    top_citation = citations[0]
    # Find the most relevant excerpt or use the full text context
    text_content = top_citation['text']
    query_words = [w.lower() for w in payload.query.split() if len(w) > 3]
    start_idx = 0
    for qw in query_words:
        found_idx = text_content.lower().find(qw)
        if found_idx != -1:
            start_idx = max(0, found_idx - 60)
            break
            
    excerpt = text_content[start_idx:start_idx + 450].strip()
    grounded_answer = (
        f"According to the official '{top_citation['title']}' ({top_citation['category'].capitalize()}): "
        f"...{excerpt}..."
    )

    return {
        "query": payload.query,
        "grounded_response": grounded_answer,
        "citations_count": len(citations),
        "citations": citations
    }
