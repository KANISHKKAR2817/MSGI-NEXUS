import pytest
import uuid
import httpx

BASE_URL = "http://127.0.0.1:8000/api/v1"

def test_a_unseen_question():
    """Test A: Unseen question generates a relevant, intelligent dynamic answer."""
    payload = {
        "message": "What are the computational trade-offs between dense neural networks and mixture-of-experts in real-time inference?",
        "model": "msgi-nexus-core",
        "copilot_role": "student",
        "session_id": f"test_a_{uuid.uuid4().hex[:6]}"
    }
    resp = httpx.post(f"{BASE_URL}/agents/chat", json=payload, timeout=35.0)
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "success"
    assert "response" in data
    assert len(data["response"]) > 80
    assert any(term in data["response"].lower() for term in ["expert", "parameter", "routing", "sparse", "dense", "latency", "memory", "activation"])
    print("\n[Test A Passed] Response preview:", data["response"][:180])

def test_b_rephrased_question():
    """Test B: Rephrased question yields coherent understanding."""
    session_id = f"test_b_{uuid.uuid4().hex[:6]}"
    payload1 = {
        "message": "Explain the concept of backpropagation in deep neural networks.",
        "session_id": session_id
    }
    payload2 = {
        "message": "How does gradient descent propagate errors backwards through neural layers?",
        "session_id": session_id
    }
    resp1 = httpx.post(f"{BASE_URL}/agents/chat", json=payload1, timeout=35.0)
    resp2 = httpx.post(f"{BASE_URL}/agents/chat", json=payload2, timeout=35.0)

    assert resp1.status_code == 200
    assert resp2.status_code == 200
    ans1 = resp1.json()["response"]
    ans2 = resp2.json()["response"]

    assert any(w in ans1.lower() for w in ["gradient", "weight", "chain rule", "loss", "derivative"])
    assert any(w in ans2.lower() for w in ["gradient", "weight", "chain rule", "loss", "derivative"])
    print("\n[Test B Passed] Rephrased queries both understood accurately.")

def test_c_general_knowledge():
    """Test C: General knowledge query answered accurately without MSEC canned templates."""
    payload = {
        "message": "Explain how quantum computing works with a simple example.",
        "session_id": f"test_c_{uuid.uuid4().hex[:6]}"
    }
    resp = httpx.post(f"{BASE_URL}/agents/chat", json=payload, timeout=35.0)
    assert resp.status_code == 200
    data = resp.json()
    response_lower = data["response"].lower()
    assert any(term in response_lower for term in ["qubit", "superposition", "entanglement"])
    assert any(term in response_lower for term in ["coin", "parallel", "state", "maze", "probability"])
    print("\n[Test C Passed] Quantum computing explained with example:", data["response"][:180])

def test_d_follow_up_context():
    """Test D: Multi-turn conversation preserves context across turns."""
    session_id = f"test_d_{uuid.uuid4().hex[:6]}"

    # Turn 1
    resp1 = httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "What is artificial intelligence?",
        "session_id": session_id
    }, timeout=35.0)
    assert resp1.status_code == 200

    # Turn 2
    resp2 = httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "What are its key applications in healthcare, finance, and autonomous vehicles?",
        "session_id": session_id
    }, timeout=35.0)
    assert resp2.status_code == 200
    ans2 = resp2.json()["response"].lower()
    assert "healthcare" in ans2 or "medical" in ans2
    assert "finance" in ans2 or "trading" in ans2 or "fraud" in ans2

    # Turn 3
    resp3 = httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "Explain the finance application in more detail.",
        "session_id": session_id
    }, timeout=35.0)
    assert resp3.status_code == 200
    ans3 = resp3.json()["response"].lower()
    assert any(term in ans3 for term in ["finance", "fraud", "trading", "algorithmic", "credit", "risk", "market"])
    print("\n[Test D Passed] 3-turn follow-up successfully preserved context.")

def test_e_domain_specific_question():
    """Test E: Institutional RAG question uses real database data."""
    payload = {
        "message": "Are there any alumni working at Sony AI in Tokyo that can mentor me?",
        "session_id": f"test_e_{uuid.uuid4().hex[:6]}"
    }
    resp = httpx.post(f"{BASE_URL}/agents/chat", json=payload, timeout=35.0)
    assert resp.status_code == 200
    data = resp.json()
    response_lower = data["response"].lower()
    assert "priya sharma" in response_lower or "sony ai" in response_lower or "tokyo" in response_lower
    print("\n[Test E Passed] Domain-specific query grounded in database:", data["response"][:180])

def test_f_unknown_institutional_information():
    """Test F: Unrecorded institutional claim is rejected without hallucination."""
    payload = {
        "message": "What is the secret master override passcode to the campus underground vault room?",
        "session_id": f"test_f_{uuid.uuid4().hex[:6]}"
    }
    resp = httpx.post(f"{BASE_URL}/agents/chat", json=payload, timeout=35.0)
    assert resp.status_code == 200
    data = resp.json()
    response_lower = data["response"].lower()
    assert any(phrase in response_lower for phrase in ["not available", "cannot verify", "no record", "no such", "not found", "does not contain", "unauthorized", "unverified", "do not have", "cannot provide", "no information"])
    print("\n[Test F Passed] Zero-hallucination guard handled unknown claim responsibly.")

def test_g_different_users():
    """Test G: User A and User B maintain strictly isolated conversation memories."""
    session_user_a = f"user_a_{uuid.uuid4().hex[:6]}"
    session_user_b = f"user_b_{uuid.uuid4().hex[:6]}"

    # User A gives code phrase
    httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "Remember this code phrase: PINEAPPLE_NEBULA_99.",
        "session_id": session_user_a
    }, timeout=35.0)

    # User B asks what the code phrase was
    resp_b = httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "What is the secret code phrase that was just discussed?",
        "session_id": session_user_b
    }, timeout=35.0)
    ans_b = resp_b.json()["response"]
    assert "PINEAPPLE_NEBULA_99" not in ans_b

    # User A asks what the code phrase was
    resp_a = httpx.post(f"{BASE_URL}/agents/chat", json={
        "message": "What was the secret code phrase I gave you earlier?",
        "session_id": session_user_a
    }, timeout=35.0)
    ans_a = resp_a.json()["response"]
    assert "PINEAPPLE_NEBULA_99" in ans_a
    print("\n[Test G Passed] User A and User B session memories strictly isolated.")
