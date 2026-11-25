import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_quick_switch_and_settings_flow():
    # 1. Switch to demo alumni account
    switch_res = client.post("/api/v1/auth/quick-switch", json={"role": "alumni"})
    assert switch_res.status_code == 200
    token = switch_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Test GET /auth/settings
    settings_res = client.get("/api/v1/auth/settings", headers=headers)
    assert settings_res.status_code == 200
    settings = settings_res.json()
    assert "language" in settings
    assert "timezone" in settings
    assert "email_digest" in settings

    # 3. Test PUT /auth/settings
    update_res = client.put(
        "/api/v1/auth/settings",
        json={"language": "Japanese", "timezone": "Asia/Tokyo", "theme": "msgi-gold"},
        headers=headers
    )
    assert update_res.status_code == 200
    updated_settings = update_res.json()["settings"]
    assert updated_settings["language"] == "Japanese"
    assert updated_settings["timezone"] == "Asia/Tokyo"

    # Verify persistence via GET
    get_again = client.get("/api/v1/auth/settings", headers=headers)
    assert get_again.status_code == 200
    assert get_again.json()["language"] == "Japanese"

def test_profile_update_flow():
    # 1. Switch to student account
    switch_res = client.post("/api/v1/auth/quick-switch", json={"role": "student"})
    assert switch_res.status_code == 200
    token = switch_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Test PUT /auth/profile
    profile_payload = {
        "headline": "Junior AI Research Fellow & Autonomous Robotics Builder",
        "location": "Tokyo Chapter / Chennai",
        "bio": "Specializing in ROS2 microservices and LangGraph agentic systems.",
        "skills": "ROS2, PyTorch, CUDA, FastAPI"
    }
    update_res = client.put("/api/v1/auth/profile", json=profile_payload, headers=headers)
    assert update_res.status_code == 200
    user_data = update_res.json()["user"]
    assert user_data["headline"] == "Junior AI Research Fellow & Autonomous Robotics Builder"
    assert user_data["location"] == "Tokyo Chapter / Chennai"

    # 3. Test GET /auth/me returns updated fields
    me_res = client.get("/api/v1/auth/me", headers=headers)
    assert me_res.status_code == 200
    me_data = me_res.json()
    assert me_data["headline"] == "Junior AI Research Fellow & Autonomous Robotics Builder"
    assert me_data["location"] == "Tokyo Chapter / Chennai"
