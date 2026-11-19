# MSGI NEXUS
> **Intelligent Connections. Limitless Possibilities.**  
> *Agentic AI-Powered Global Alumni Intelligence, Career Development and Institutional Engagement Ecosystem.*

---

## Overview

**MSGI NEXUS** transforms institutional relationships into an intelligent, interconnected opportunity network. Connecting current students, graduated alumni, faculty members, corporate recruiters, and institutional leaders, the platform unifies career mobility, mentorship, collaborative research, startup incubation, and philanthropic impact under an autonomous multi-agent operating system.

---

## Core Capabilities

### 1. Five Role Experiences
- **Student Experience:** Career Twin simulations, Tokyo & global opportunity discovery, verified alumni mentors, and personalized learning milestones.
- **Alumni Experience:** Professional profile showcases, chapter leadership, incoming mentorship requests, employee referrals, and venture co-investing.
- **Faculty Experience:** Research lab showcases, student thesis collaboration, department alumni network metrics, and institutional governance.
- **Recruiter Experience:** Direct corporate talent pipeline, job requisition management, candidate match scoring, and verified applicant evaluation.
- **Administrator Experience:** Institutional analytics (placement rates, endowment funds, global chapter distribution), document repository, audit logs, and agent monitoring.

### 2. The Twelve Core Modules
1. **Module 01 — Alumni Network:** Verified directory with advanced search, department filters, graduation year, location, and AI-powered recommendations.
2. **Module 02 — Global Connect:** Worldwide geographical networking with interactive geospatial chapter maps and international analytics.
3. **Module 03 — CareerBridge:** Full institutional recruitment platform with salary ranges, work type filters, resume submissions, and match scores.
4. **Module 04 — MentorMatch:** Student-to-alumni structured mentorship ecosystem with scheduling and feedback tracking.
5. **Module 05 — MSGI Intelligence:** Autonomous Agentic AI Command Centre with stateful task execution graphs and checkpointing.
6. **Module 06 — Events & Reunions:** Global summit, webinars, conferences, RSVP tracking, and verified QR check-in codes.
7. **Module 07 — Innovation Hub:** Interdisciplinary research labs, hackathons, team formation, and collaboration proposals.
8. **Module 08 — Startup Ecosystem:** Founder directory, stage filtering, venture angel matching, and pitch deck access.
9. **Module 09 — Learning Academy:** Alumni-led technical masterclasses, curriculum roadmaps, and progress tracking.
10. **Module 10 — Communities:** Batch cohorts, regional clubs, and technical discussion forums with reactions and moderation.
11. **Module 11 — Social Impact:** Scholarship endowments, emergency hardship funds, and tokenized server-verified contributions.
12. **Module 12 — Institutional Intelligence:** Accreditation documentation, executive analytics, and governance reporting.

### 3. The Five Signature Innovations
- **A. Autonomous AI Command Centre:** Formulates and coordinates multi-step plans across 12 specialized agents from natural-language goals.
- **B. Relationship Intelligence Graph:** Explainable graph network connecting students, alumni, employers, skills, and research projects.
- **C. Career Twin:** Opt-in candidate intelligence profile tracking readiness scores against top-tier tech benchmarks and mapping skill gaps.
- **D. Opportunity Radar:** Multi-dimensional ranking matrix covering jobs, internships, mentorships, research, and scholarships.
- **E. Institutional Memory (RAG):** Document-level permission-aware semantic search with grounded citations and zero hallucination policies.

---

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, React Router.
- **Backend:** Python 3.14, FastAPI, Pydantic v2, SQLAlchemy 2.0.
- **Database:** SQLite (development/portable zero-conf), PostgreSQL + pgvector (production compatible).
- **Agentic AI:** Stateful multi-agent graph orchestrator with human-in-the-loop approval gates and tool allowlists.
- **Testing:** Pytest, HTTPX, TypeScript typechecker.

---

## Quickstart

### 1. Backend & Seeding
```bash
# Setup virtual environment
source .venv/bin/activate

# Seed database with realistic institutional data
PYTHONPATH=. python3 -m backend.app.seed

# Run tests
PYTHONPATH=. pytest backend/tests/test_api.py -v

# Start FastAPI server
PYTHONPATH=. python3 -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Frontend
```bash
cd frontend
npm install
npm run build
npm run dev
```

Visit `http://localhost:5173` or `http://127.0.0.1:8000`.

---

## Seed Accounts

All demo accounts share the password: `Password123!`

- **Student:** `student@msgi.nexus` (Aryan Sen)
- **Alumni:** `alumni@msgi.nexus` (Kenji Sato, Senior AI Engineer @ Sony AI)
- **Faculty:** `faculty@msgi.nexus` (Prof. Elena Vance)
- **Recruiter:** `recruiter@msgi.nexus` (Hiroshi Takahashi, Rakuten)
- **Admin:** `admin@msgi.nexus` (Dr. Arthur Sterling)
