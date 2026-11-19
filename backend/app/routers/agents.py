import json
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import AgentWorkflow, AgentExecutionLog, User
from backend.app.core.rbac import get_current_user
from backend.app.agents.orchestrator import MasterOrchestrator

router = APIRouter(prefix="/agents", tags=["Agentic AI Multi-Agent System"])

class CreateWorkflowRequest(BaseModel):
    goal: str

class ApproveStepRequest(BaseModel):
    approved: bool

@router.post("/workflows")
def create_agent_workflow(
    payload: CreateWorkflowRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Formulates a multi-agent execution plan from natural language and begins execution.
    """
    state = MasterOrchestrator.create_workflow(db=db, user=current_user, goal=payload.goal)
    # Trigger initial execution up to first approval gate or completion
    exec_result = MasterOrchestrator.execute_workflow(db=db, workflow_id=state.workflow_id)
    return exec_result

@router.get("/workflows/{workflow_id}")
def get_workflow(
    workflow_id: str,
    db: Session = Depends(get_db)
):
    wf = db.query(AgentWorkflow).filter(AgentWorkflow.id == workflow_id).first()
    if not wf:
        raise HTTPException(status_code=404, detail="Workflow not found")
        
    logs = db.query(AgentExecutionLog).filter(AgentExecutionLog.workflow_id == workflow_id).all()
    
    return {
        "id": wf.id,
        "goal": wf.goal,
        "status": wf.status,
        "requires_approval": wf.requires_approval,
        "approval_details": wf.approval_details,
        "plan": json.loads(wf.plan_json or "[]"),
        "results": json.loads(wf.results_json or "{}"),
        "logs": [
            {
                "agent_name": l.agent_name,
                "tool_called": l.tool_called,
                "output_payload": json.loads(l.output_payload or "{}"),
                "execution_time_ms": l.execution_time_ms,
                "timestamp": l.created_at.isoformat()
            }
            for l in logs
        ]
    }

@router.post("/workflows/{workflow_id}/approve")
def approve_workflow_step(
    workflow_id: str,
    payload: ApproveStepRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Human-in-the-loop approval or rejection for sensitive workflow actions.
    """
    result = MasterOrchestrator.approve_step(db=db, workflow_id=workflow_id, approved=payload.approved)
    return result

@router.get("/roster")
def get_agent_roster():
    """
    Returns the catalog of 12 specialized agents and their tool allowlists.
    """
    return [
        {
            "name": "Master Orchestrator",
            "role": "Central Multi-Agent Coordinator & Intent Decomposition",
            "tools": ["decompose_plan", "coordinate_execution", "human_approval_gate"],
            "status": "active"
        },
        {
            "name": "Alumni Discovery Agent",
            "role": "Institutional Directory & Geographic Networking Search",
            "tools": ["search_alumni_directory", "rank_by_relevance"],
            "status": "active"
        },
        {
            "name": "Global Connect Agent",
            "role": "Worldwide Chapter Intelligence & Coordinate Aggregation",
            "tools": ["get_global_chapters", "aggregate_country_stats"],
            "status": "active"
        },
        {
            "name": "Career Intelligence Agent",
            "role": "Job Opportunity Matching & Resume Alignment",
            "tools": ["match_jobs", "score_candidate_fit"],
            "status": "active"
        },
        {
            "name": "Mentor Matching Agent",
            "role": "Mentorship Discovery & Availability Coordination",
            "tools": ["find_eligible_mentors", "request_mentorship"],
            "status": "active"
        },
        {
            "name": "Event Management Agent",
            "role": "Event Discovery, Capacity Verification & QR Issuance",
            "tools": ["filter_events", "register_event_attendee"],
            "status": "active"
        },
        {
            "name": "Collaboration Agent",
            "role": "Research & Hackathon Team Formation",
            "tools": ["search_projects", "request_collaboration"],
            "status": "active"
        },
        {
            "name": "Startup Intelligence Agent",
            "role": "Founder Discovery, Pitch Deck Routing & Angel Matching",
            "tools": ["query_startups", "match_investor_interests"],
            "status": "active"
        },
        {
            "name": "Learning Intelligence Agent",
            "role": "Curriculum Recommendations & Skill Gap Remediation",
            "tools": ["recommend_learning_pathway", "enroll_course"],
            "status": "active"
        },
        {
            "name": "Community Intelligence Agent",
            "role": "Topic Clustering, Sentiment & Content Moderation",
            "tools": ["index_community_discussions", "moderate_posts"],
            "status": "active"
        },
        {
            "name": "Social Impact Agent",
            "role": "Philanthropy Tracking, Scholarship Matching & Fund Verification",
            "tools": ["query_scholarships", "verify_donation_pledges"],
            "status": "active"
        },
        {
            "name": "Institutional Intelligence Agent",
            "role": "Accreditation Reporting, Placement Analytics & Memory RAG",
            "tools": ["query_rag_memory", "generate_executive_reports"],
            "status": "active"
        },
        {
            "name": "Trust & Safety Agent",
            "role": "Server-Side Permission Validation, Anti-Abuse & Approval Gating",
            "tools": ["verify_action_permissions", "flag_sensitive_operations"],
            "status": "active"
        }
    ]
