import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

# =========================================================================
# MODULE 09: LEARNING ACADEMY TESTS
# =========================================================================
def test_learning_metrics():
    res = client.get("/api/v1/learning/metrics")
    assert res.status_code == 200
    data = res.json()
    assert "total_courses" in data
    assert "total_accredited_hours" in data
    assert "total_enrolled_learners" in data
    assert data["total_courses"] >= 6
    assert data["total_accredited_hours"] >= 100

def test_learning_courses_and_filters():
    res = client.get("/api/v1/learning/courses")
    assert res.status_code == 200
    courses = res.json()
    assert isinstance(courses, list)
    assert len(courses) >= 6
    
    first = courses[0]
    assert "title" in first
    assert "instructor_name" in first
    assert "duration_hours" in first
    assert "syllabus" in first
    assert "certification_name" in first
    assert len(first["syllabus"]) >= 1

    # Filter test
    filter_res = client.get("/api/v1/learning/courses?category=Artificial+Intelligence")
    assert filter_res.status_code == 200
    filtered = filter_res.json()
    assert len(filtered) >= 1
    assert "Intelligence" in filtered[0]["category"]

def test_learning_course_detail():
    list_res = client.get("/api/v1/learning/courses")
    courses = list_res.json()
    course_id = courses[0]["id"]

    detail_res = client.get(f"/api/v1/learning/courses/{course_id}")
    assert detail_res.status_code == 200
    detail = detail_res.json()
    assert detail["id"] == course_id
    assert "syllabus" in detail
    assert "prerequisites" in detail


# =========================================================================
# MODULE 10: COMMUNITIES & PEER CIRCLES TESTS
# =========================================================================
def test_communities_metrics():
    res = client.get("/api/v1/communities/metrics")
    assert res.status_code == 200
    data = res.json()
    assert "total_communities" in data
    assert "total_members" in data
    assert "total_discussions" in data
    assert data["total_communities"] >= 5

def test_communities_list():
    res = client.get("/api/v1/communities")
    assert res.status_code == 200
    comms = res.json()
    assert isinstance(comms, list)
    assert len(comms) >= 5
    
    first = comms[0]
    assert "name" in first
    assert "slug" in first
    assert "category" in first
    assert "member_count" in first

def test_communities_feed():
    res = client.get("/api/v1/communities/feed/all")
    assert res.status_code == 200
    posts = res.json()
    assert isinstance(posts, list)
    assert len(posts) >= 3
    
    p = posts[0]
    assert "title" in p
    assert "content" in p
    assert "community_name" in p
    assert "tags" in p
    assert "likes_count" in p


# =========================================================================
# MODULE 11: SOCIAL IMPACT & PHILANTHROPY TESTS
# =========================================================================
def test_social_impact_metrics():
    res = client.get("/api/v1/social-impact/metrics")
    assert res.status_code == 200
    data = res.json()
    assert "total_campaigns" in data
    assert "total_funds_mobilized" in data
    assert "tax_exemption_status" in data
    assert data["total_campaigns"] >= 5

def test_social_impact_campaigns():
    res = client.get("/api/v1/social-impact/campaigns")
    assert res.status_code == 200
    campaigns = res.json()
    assert isinstance(campaigns, list)
    assert len(campaigns) >= 5
    
    c = campaigns[0]
    assert "title" in c
    assert "target_amount" in c
    assert "raised_amount" in c
    assert "progress_percent" in c
    assert "beneficiary_type" in c

def test_social_impact_honor_roll():
    res = client.get("/api/v1/social-impact/honor-roll")
    assert res.status_code == 200
    honor = res.json()
    assert isinstance(honor, list)
    assert len(honor) >= 1
    assert "donor_name" in honor[0]
    assert "tier" in honor[0]

def test_social_impact_donation_flow():
    camp_res = client.get("/api/v1/social-impact/campaigns")
    campaigns = camp_res.json()
    first_camp = campaigns[0]
    initial_raised = first_camp["raised_amount"]

    donate_payload = {
        "campaign_id": first_camp["id"],
        "amount": 25000.0,
        "is_anonymous": True
    }
    donate_res = client.post("/api/v1/social-impact/donate", json=donate_payload)
    assert donate_res.status_code == 200
    receipt = donate_res.json()
    assert receipt["status"] == "success"
    assert "transaction_reference" in receipt
    assert receipt["transaction_reference"].startswith("TXN-MSGI-80G")
    assert receipt["tax_exemption_code"] == "80G-AACTM4912EF20214"
    assert receipt["donor_name"] == "Anonymous Alumni Patron"

    # Verify campaign raised amount updated
    refreshed_camp_res = client.get("/api/v1/social-impact/campaigns")
    refreshed_camps = refreshed_camp_res.json()
    target = next(c for c in refreshed_camps if c["id"] == first_camp["id"])
    assert target["raised_amount"] == initial_raised + 25000.0
