import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_global_connect_endpoints():
    # 1. Chapters
    res = client.get("/api/v1/global-connect/chapters")
    assert res.status_code == 200
    chapters = res.json()
    assert isinstance(chapters, list)
    if len(chapters) > 0:
        ch = chapters[0]
        assert "name" in ch
        assert "city" in ch
        assert "country" in ch

    # 2. Stats
    res_stats = client.get("/api/v1/global-connect/stats")
    assert res_stats.status_code == 200
    stats = res_stats.json()
    assert "total_active_chapters" in stats
    assert "countries_represented" in stats

    # 3. Partnerships
    res_parts = client.get("/api/v1/global-connect/partnerships")
    assert res_parts.status_code == 200
    parts = res_parts.json()
    assert len(parts) >= 4
    assert any("Sony AI" in p["institution"] or "Tokyo" in p["institution"] for p in parts)

    # 4. Ambassadors
    res_amb = client.get("/api/v1/global-connect/ambassadors")
    assert res_amb.status_code == 200
    ambs = res_amb.json()
    assert len(ambs) >= 4
    assert any(a["name"] == "Priya Sharma" for a in ambs)

    # 5. Relocation Request
    reloc_payload = {
        "destination_city": "Tokyo",
        "destination_country": "Japan",
        "target_quarter": "Q3 2026",
        "purpose": "job",
        "assistance_types": ["housing_guidance", "employer_referrals"],
        "notes": "Looking for robotics lab referrals in Shinagawa.",
        "contact_email": "aryan.sen@msec.edu.in"
    }
    res_reloc = client.post("/api/v1/global-connect/relocate", json=reloc_payload)
    assert res_reloc.status_code == 200
    data = res_reloc.json()
    assert data["status"] == "success"
    assert "confirmation_code" in data

    # 6. Contact Chapter Lead
    contact_payload = {
        "chapter_id": chapters[0]["id"] if chapters else "ch-1",
        "subject": "Inquiry on MEXT Research Fellowship",
        "message": "Hello Priya, I am looking to apply for the Tokyo Tech joint lab fellowship.",
        "sender_name": "Aryan Sen",
        "sender_email": "aryan.sen@msec.edu.in"
    }
    res_msg = client.post("/api/v1/global-connect/contact-lead", json=contact_payload)
    assert res_msg.status_code == 200
    assert res_msg.json()["status"] == "success"
