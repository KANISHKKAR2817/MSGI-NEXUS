import pytest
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
