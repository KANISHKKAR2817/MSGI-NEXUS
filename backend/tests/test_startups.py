import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_startup_metrics():
    res = client.get("/api/v1/startups/metrics")
    assert res.status_code == 200
    data = res.json()
    assert "total_startups" in data
    assert "total_capital_raised" in data
    assert data["total_startups"] >= 2

def test_get_startups_and_filtering():
    res = client.get("/api/v1/startups")
    assert res.status_code == 200
    startups = res.json()
    assert isinstance(startups, list)
    assert len(startups) >= 2
    
    first_startup = startups[0]
    assert "name" in first_startup
    assert "industry" in first_startup
    assert "funding_raised" in first_startup
    assert "valuation" in first_startup
    
    # Test search query
    search_res = client.get(f"/api/v1/startups?search={first_startup['name'][:4]}")
    assert search_res.status_code == 200
    search_data = search_res.json()
    assert len(search_data) >= 1
