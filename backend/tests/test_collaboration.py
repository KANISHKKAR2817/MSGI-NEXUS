import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_collaboration_metrics():
    res = client.get("/api/v1/collaboration/metrics")
    assert res.status_code == 200
    data = res.json()
    assert "total_projects" in data
    assert "total_collaborators" in data
    assert data["total_projects"] >= 2

def test_get_projects_and_filtering():
    res = client.get("/api/v1/collaboration/projects")
    assert res.status_code == 200
    projects = res.json()
    assert isinstance(projects, list)
    assert len(projects) >= 2
    
    first_proj = projects[0]
    assert "title" in first_proj
    assert "category" in first_proj
    assert "stage" in first_proj
    assert "collaborators_count" in first_proj
    
    # Test search query
    search_res = client.get(f"/api/v1/collaboration/projects?search={first_proj['title'][:5]}")
    assert search_res.status_code == 200
    search_data = search_res.json()
    assert len(search_data) >= 1
