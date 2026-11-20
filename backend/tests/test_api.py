import pytest
import time
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_root_and_health():
    res = client.get("/")
    assert res.status_code == 200

    health = client.get("/api/v1/health")
    assert health.status_code == 200
    assert health.json()["agents_active"] == 12

def test_auth_login_and_me():
    # Login as student
    login_res = client.post("/api/v1/auth/login", json={
        "email": "student@msgi.nexus",
        "password": "Password123!"
    })
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data
    token = token_data["access_token"]
    assert token_data["user"]["role"] == "student"

    # Test /me with token
    me_res = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_res.status_code == 200
    me_data = me_res.json()
    assert me_data["email"] == "student@msgi.nexus"
    assert "student_profile" in me_data

def test_quick_switch():
    for role in ["student", "alumni", "faculty", "recruiter", "admin"]:
        res = client.post("/api/v1/auth/quick-switch", json={"role": role})
        assert res.status_code == 200
        data = res.json()
        assert data["user"]["role"] == role
        assert "access_token" in data

def test_alumni_directory_and_recommendations():
    res = client.get("/api/v1/network/alumni")
    assert res.status_code == 200
    data = res.json()
    assert data["total"] > 0
    assert len(data["items"]) > 0

    # Test filter by country
    japan_res = client.get("/api/v1/network/alumni?country=Japan")
    assert japan_res.status_code == 200
    assert all("Japan" in item["location_country"] for item in japan_res.json()["items"])

def test_global_connect():
    res = client.get("/api/v1/global-connect/chapters")
    assert res.status_code == 200
    chapters = res.json()
    assert len(chapters) >= 3
    assert any(c["city"] == "Tokyo" for c in chapters)

    stats = client.get("/api/v1/global-connect/stats")
    assert stats.status_code == 200
    assert stats.json()["total_active_chapters"] >= 3

def test_career_jobs():
    res = client.get("/api/v1/career/jobs")
    assert res.status_code == 200
    jobs = res.json()
    assert len(jobs) >= 2
    assert any("Sony AI" in j["company"] for j in jobs)

def test_innovations_career_twin_and_radar():
    login_res = client.post("/api/v1/auth/login", json={
        "email": "student@msgi.nexus",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    twin_res = client.get("/api/v1/innovations/career-twin", headers=headers)
    assert twin_res.status_code == 200
    twin_data = twin_res.json()
    assert twin_data["readiness_score"] > 0
    assert len(twin_data["roadmap"]) > 0

    radar_res = client.get("/api/v1/innovations/opportunity-radar")
    assert radar_res.status_code == 200
    assert radar_res.json()["total_radar_opportunities"] >= 3

def test_rag_query():
    rag_res = client.post("/api/v1/innovations/rag/query", json={
        "query": "What is the policy regarding international internships in Tokyo?"
    })
    assert rag_res.status_code == 200
    rag_data = rag_res.json()
    assert len(rag_data["citations"]) > 0
    assert "Tokyo" in rag_data["grounded_response"]

def test_agent_orchestrator_workflow():
    login_res = client.post("/api/v1/auth/login", json={
        "email": "student@msgi.nexus",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Autonomous multi-agent goal prompt
    goal = "I am an IT student. I want to become an AI engineer in Japan. Help me prepare."
    wf_res = client.post("/api/v1/agents/workflows", json={"goal": goal}, headers=headers)
    assert wf_res.status_code == 200
    wf_data = wf_res.json()
    assert "workflow_id" in wf_data
    assert len(wf_data["plan"]) >= 4
    assert wf_data["requires_approval"] is True  # Staged sensitive action waiting for human approval

    # Human-in-the-loop approval
    wf_id = wf_data["workflow_id"]
    approval_res = client.post(f"/api/v1/agents/workflows/{wf_id}/approve", json={"approved": True}, headers=headers)
    assert approval_res.status_code == 200
    assert approval_res.json()["status"] == "completed"

def test_role_aware_registration_and_workflow():
    # 1. Admin registration must be rejected with 403 Forbidden
    admin_reg = client.post("/api/v1/auth/register", json={
        "email": "hacker_admin@msgi.nexus",
        "password": "Password123!",
        "full_name": "Unauthorized Admin",
        "role": "admin"
    })
    assert admin_reg.status_code == 403
    assert "Administrative accounts cannot be self-registered" in admin_reg.json()["detail"]

    # 2. Student registration with role-specific fields
    student_email = f"new_student_{int(time.time())}@msgi.nexus"
    student_reg = client.post("/api/v1/auth/register", json={
        "email": student_email,
        "password": "Password123!",
        "full_name": "Rohan Deshmukh",
        "role": "student",
        "department": "Mechanical Engineering",
        "graduation_year": 2027,
        "student_id": "STU-2027-ME-044"
    })
    assert student_reg.status_code == 200
    reg_data = student_reg.json()
    assert reg_data["user"]["is_verified"] is False
    assert "verification_token" in reg_data

    # 3. Verify Email flow
    token = reg_data["verification_token"]
    verify_res = client.get(f"/api/v1/auth/verify-email?token={token}")
    assert verify_res.status_code == 200
    assert verify_res.json()["status"] == "verified"
    assert verify_res.json()["user"]["is_verified"] is True

def test_password_reset_flow():
    # 1. Forgot password request (anti-enumeration check)
    forgot_res = client.post("/api/v1/auth/forgot-password", json={
        "email": "student@msgi.nexus"
    })
    assert forgot_res.status_code == 200
    data = forgot_res.json()
    assert data["status"] == "success"
    assert "reset_token" in data
    reset_token = data["reset_token"]

    # 2. Reset password using valid token
    new_pw = "NewSecurePassword2026!"
    reset_res = client.post("/api/v1/auth/reset-password", json={
        "token": reset_token,
        "new_password": new_pw
    })
    assert reset_res.status_code == 200
    assert reset_res.json()["status"] == "success"

    # 3. Verify login works with new password
    login_new = client.post("/api/v1/auth/login", json={
        "email": "student@msgi.nexus",
        "password": new_pw
    })
    assert login_new.status_code == 200

    # Reset back to seed password for idempotent test runs
    client.post("/api/v1/auth/reset-password", json={
        "token": client.post("/api/v1/auth/forgot-password", json={"email": "student@msgi.nexus"}).json()["reset_token"],
        "new_password": "Password123!"
    })

def test_department_analytics():
    res = client.get("/api/v1/institution/department")
    assert res.status_code == 200
    data = res.json()
    assert data["department"] == "Computer Science & Engineering"
    assert "Dr. K. Tanaka" in data["head_of_department"]
    assert "metrics" in data
    assert data["metrics"]["placement_rate_percent"] == 96.4
    assert len(data["active_student_research_projects"]) > 0

def test_institutional_management_and_verification():
    res = client.get("/api/v1/institution/management")
    assert res.status_code == 200
    data = res.json()
    assert "verification_queue" in data
    assert len(data["verification_queue"]) > 0
    assert "module_governance" in data
    assert len(data["module_governance"]) == 12  # All 12 integrated modules
    assert "ai_agent_fleet_status" in data
    assert len(data["ai_agent_fleet_status"]) >= 4

    # Test approving a verification request
    verify_id = data["verification_queue"][0]["id"]
    post_res = client.post(f"/api/v1/institution/management/verify/{verify_id}")
    assert post_res.status_code == 200
    assert post_res.json()["status"] == "success"

def test_alumni_contributions():
    res = client.get("/api/v1/institution/contributions")
    assert res.status_code == 200
    data = res.json()
    assert "mentor_hours_contributed" in data
    assert data["mentor_hours_contributed"] == 36
    assert len(data["recent_activities"]) > 0


