import os
import json
import httpx
from typing import Optional, List, Dict, Any
from backend.app.config import settings

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

# Map requested models to verified available OpenRouter endpoints
MODEL_MAPPINGS = {
    "gemini-1.5-pro": "google/gemini-2.5-flash",
    "gpt-4o": "openai/gpt-4o-mini",
    "claude-3.5-sonnet": "google/gemini-2.5-flash",
    "default": "google/gemini-2.5-flash"
}

def call_openrouter(
    messages: List[Dict[str, str]],
    model: str = "google/gemini-2.5-flash",
    temperature: float = 0.7,
    max_tokens: int = 400,
    timeout: float = 8.0
) -> Optional[str]:
    """
    Direct LLM inference via OpenRouter API.
    Returns response string or None if unavailable.
    """
    api_key = settings.OPENROUTER_API_KEY
    if not api_key:
        return None

    resolved_model = MODEL_MAPPINGS.get(model, model if "/" in model else MODEL_MAPPINGS["default"])

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://msec.edu.in",
        "X-Title": "MSEC NEXUS AI Career Agent"
    }

    payload = {
        "model": resolved_model,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": max_tokens
    }

    try:
        with httpx.Client(timeout=timeout) as client:
            resp = client.post(OPENROUTER_URL, headers=headers, json=payload)
            if resp.status_code == 200:
                data = resp.json()
                choices = data.get("choices", [])
                if choices and "message" in choices[0]:
                    return choices[0]["message"]["content"].strip()
    except Exception:
        pass

    return None

def generate_career_copilot_response(
    query: str,
    user_name: str,
    user_dept: str,
    top_matches: List[Dict[str, Any]],
    model: str = "gemini-1.5-pro"
) -> Dict[str, Optional[str]]:
    """
    Generates intelligent conversational summary and personalized outreach note
    grounded in verified database matches.
    """
    alumni_context = []
    for a in top_matches[:3]:
        alumni_context.append(f"- {a.get('full_name')} ({a.get('current_designation')} at {a.get('current_company')}, {a.get('location')}). Match: {a.get('match_score')}%. Mentorship open: {a.get('willing_to_mentor')}. Referrals open: {a.get('willing_to_refer')}.")
    alumni_text = "\n".join(alumni_context) if alumni_context else "No direct senior matches found in database."

    system_prompt = f"""You are the MSEC AI Career Agent for Meenakshi Sundararajan Engineering College.
You assist MSEC students (currently student: {user_name}, Department: {user_dept}).
Verified alumni database matches for this query:
{alumni_text}

Respond with valid JSON with exactly two fields:
{{
  "conversational_response": "1-2 sentences friendly, concise answer to the student mentioning the top matched senior alumnus by name and why they are a strong match.",
  "outreach_note": "A polite, concise 2-3 sentence outreach message (ready to send via InMail) from the student to the top senior requesting mentorship or a 15-minute chat."
}}
Return ONLY the raw JSON without markdown code fences or backticks.
"""

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": f"Query: {query}"}
    ]

    raw_reply = call_openrouter(messages, model=model, temperature=0.6, max_tokens=300)
    if raw_reply:
        try:
            cleaned = raw_reply.strip()
            if cleaned.startswith("```"):
                cleaned = cleaned.split("\n", 1)[1]
            if cleaned.endswith("```"):
                cleaned = cleaned.rsplit("```", 1)[0]
            cleaned = cleaned.strip()
            parsed = json.loads(cleaned)
            return {
                "conversational_response": parsed.get("conversational_response"),
                "outreach_note": parsed.get("outreach_note")
            }
        except Exception:
            pass

    return {"conversational_response": None, "outreach_note": None}
