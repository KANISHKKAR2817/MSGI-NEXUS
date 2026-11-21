import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.database import SessionLocal
from backend.app.models.all_models import User, MentorshipMatch, MentorshipGoal, MentorshipMilestone, MentorshipSession

client = TestClient(app)

def get_token(email: str = "student@msgi.nexus", password: str = "Password123!"):
    res = client.post("/api/v1/auth/login", json={"email": email, "password": password})
    assert res.status_code == 200, res.text
    return res.json()["access_token"]

def test_mentorship_overview():
    token = get_token("student@msgi.nexus")
    res = client.get("/api/v1/mentorship/overview", headers={"Authorization": f"Bearer {token}"})
    assert res.status_code == 200
    data = res.json()
    assert data["role"] == "student"
    assert "active_mentorships_count" in data
    assert "recommended_mentors" in data

    # Test alumni overview
    alumni_token = get_token("alumni@msgi.nexus")
    res_alumni = client.get("/api/v1/mentorship/overview", headers={"Authorization": f"Bearer {alumni_token}"})
    assert res_alumni.status_code == 200
    assert res_alumni.json()["role"] == "alumni"

    # Test faculty overview
    faculty_token = get_token("faculty@msgi.nexus")
    res_faculty = client.get("/api/v1/mentorship/overview", headers={"Authorization": f"Bearer {faculty_token}"})
    assert res_faculty.status_code == 200
    assert res_faculty.json()["role"] == "faculty"

def test_mentor_discovery():
    res = client.get("/api/v1/mentorship/mentors?role_type=all")
    assert res.status_code == 200
    mentors = res.json()
    assert len(mentors) > 0
    # Check card fields
    first = mentors[0]
    assert "full_name" in first
    assert "skills" in first
    assert "categories" in first
    assert "availability" in first

def test_ai_mentor_matching():
    token = get_token("student@msgi.nexus")
    res = client.post(
        "/api/v1/mentorship/ai/match",
        headers={"Authorization": f"Bearer {token}"},
        json={"goals": "I want guidance on Japanese robotics and ROS2 engineering at Sony AI Tokyo"}
    )
    assert res.status_code == 200
    data = res.json()
    assert data["matched_count"] > 0
    top_match = data["matches"][0]
    assert "compatibility_score" in top_match
    assert "explanation" in top_match
    assert "breakdown" in top_match

def test_ai_agent_orchestrator():
    token = get_token("student@msgi.nexus")
    
    # 1. Mentor Discovery Agent
    res_disc = client.post(
        "/api/v1/mentorship/ai/orchestrator",
        headers={"Authorization": f"Bearer {token}"},
        json={"agent_name": "discovery", "context": {"query": "AI Robotics"}}
    )
    assert res_disc.status_code == 200
    assert res_disc.json()["agent"] == "Mentor Discovery Agent"

    # 2. Planning Agent
    res_plan = client.post(
        "/api/v1/mentorship/ai/orchestrator",
        headers={"Authorization": f"Bearer {token}"},
        json={"agent_name": "planning", "context": {"topic": "Tokyo Autonomous Navigation"}}
    )
    assert res_plan.status_code == 200
    assert len(res_plan.json()["proposed_plan"]["phases"]) == 4

    # 3. Session Intelligence Agent
    res_session = client.post(
        "/api/v1/mentorship/ai/orchestrator",
        headers={"Authorization": f"Bearer {token}"},
        json={"agent_name": "session_intel", "context": {"topic": "System Design"}}
    )
    assert res_session.status_code == 200
    assert "proposed_agenda" in res_session.json()

def test_workspace_and_privacy():
    db = SessionLocal()
    match = db.query(MentorshipMatch).filter(MentorshipMatch.status == "active").first()
    assert match is not None

    # Student viewing workspace
    student_token = get_token("student@msgi.nexus")
    res_s = client.get(f"/api/v1/mentorship/workspace/{match.id}", headers={"Authorization": f"Bearer {student_token}"})
    assert res_s.status_code == 200
    data_s = res_s.json()
    assert data_s["is_mentor"] is False
    # Mentee MUST NOT see private mentor notes
    assert data_s["private_mentor_notes"] is None

    # Mentor viewing workspace
    alumni_token = get_token("alumni@msgi.nexus")
    res_m = client.get(f"/api/v1/mentorship/workspace/{match.id}", headers={"Authorization": f"Bearer {alumni_token}"})
    assert res_m.status_code == 200
    data_m = res_m.json()
    assert data_m["is_mentor"] is True
    # Mentor CAN see private mentor notes
    assert data_m["private_mentor_notes"] is not None

def test_session_conflict_prevention():
    db = SessionLocal()
    match = db.query(MentorshipMatch).filter(MentorshipMatch.status == "active").first()
    student_token = get_token("student@msgi.nexus")

    test_date = "2029-05-20"
    db.query(MentorshipSession).filter(MentorshipSession.session_date == test_date).delete()
    db.commit()

    # Schedule a session on a test date
    res1 = client.post(
        "/api/v1/mentorship/sessions",
        headers={"Authorization": f"Bearer {student_token}"},
        json={
            "match_id": match.id,
            "title": "First Test Session",
            "session_date": test_date,
            "start_time": "14:00",
            "end_time": "15:00",
            "timezone": "Asia/Tokyo"
        }
    )
    assert res1.status_code == 200, res1.text

    # Attempt to schedule overlapping session on exact same time
    res2 = client.post(
        "/api/v1/mentorship/sessions",
        headers={"Authorization": f"Bearer {student_token}"},
        json={
            "match_id": match.id,
            "title": "Conflicting Session",
            "session_date": test_date,
            "start_time": "14:30",
            "end_time": "15:30",
            "timezone": "Asia/Tokyo"
        }
    )
    # MUST BE REJECTED with 400 Scheduling Conflict
    assert res2.status_code == 400
    assert "Scheduling Conflict" in res2.json()["detail"]

    # Cleanup test sessions
    db.query(MentorshipSession).filter(MentorshipSession.session_date == test_date).delete()
    db.commit()
