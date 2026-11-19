# MSGI NEXUS — System Architecture Documentation

**Product:** MSGI NEXUS  
**Tagline:** Intelligent Connections. Limitless Possibilities.  
**Classification:** Agentic AI-Powered Global Alumni Intelligence, Career Development and Institutional Engagement Ecosystem  
**Target Audience:** Students, Alumni, Faculty, Recruiters, Institutional Administrators

---

## 1. High-Level System Architecture

```
                    ┌──────────────────────────────────────────────┐
                    │               CLIENT LAYER                   │
                    │   React 18 + TypeScript + Tailwind CSS       │
                    │   Responsive Application Shell               │
                    │   Floating Autonomous Assistant Modal        │
                    │   Role Dashboards (5 Personas)               │
                    └──────────────────────┬───────────────────────┘
                                           │  JSON / REST API
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │            API GATEWAY & SECURITY            │
                    │   FastAPI (Python 3.14)                      │
                    │   JWT Authentication & Salted PBKDF2         │
                    │   Server-Side RBAC Enforcement               │
                    └──────────────────────┬───────────────────────┘
                                           │
         ┌─────────────────────────────────┴─────────────────────────────────┐
         ▼                                                                   ▼
┌──────────────────────────────┐                       ┌──────────────────────────────┐
│     THE 12 CORE MODULES      │                       │     MULTI-AGENT AI ENGINE    │
│  01. Alumni Network          │                       │  Master Orchestrator         │
│  02. Global Connect          │                       │  12 Specialized Agents       │
│  03. CareerBridge            │                       │  LangGraph-Style State Graph │
│  04. MentorMatch             │                       │  Human-in-the-Loop Gate      │
│  05. MSGI Intelligence       │                       │  Tool Registry Allowlists    │
│  06. Events & Reunions       │                       └──────────────┬───────────────┘
│  07. Innovation Hub          │                                      │
│  08. Startup Ecosystem       │                                      │
│  09. Learning Academy        │                                      │
│  10. Communities             │                                      │
│  11. Social Impact           │                                      │
│  12. Institutional Intel     │                                      │
└──────────────┬───────────────┘                                      │
               │                                                      │
               └───────────────────────────┬──────────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │              DATA INFRASTRUCTURE             │
                    │   SQLAlchemy 2.0 ORM Declarative Models      │
                    │   SQLite (Dev) / PostgreSQL + pgvector (Prod)│
                    │   High-Performance Vector Store Engine       │
                    │   Permission-Filtered Retrieval Augmented Gen│
                    └──────────────────────────────────────────────┘
```

---

## 2. Multi-Agent AI Subsystem & Orchestration Graph

MSGI NEXUS features a stateful, tool-using multi-agent system coordinated by the **Master Orchestrator**:
- **Intent Analysis & Decomposition:** Translates broad natural-language statements into structured task graphs.
- **Agent Roster (12 Specialized Agents):**
  1. Alumni Discovery Agent
  2. Global Connect Agent
  3. Career Intelligence Agent
  4. Mentor Matching Agent
  5. Event Management Agent
  6. Collaboration Agent
  7. Startup Intelligence Agent
  8. Learning Intelligence Agent
  9. Community Intelligence Agent
  10. Social Impact Agent
  11. Institutional Intelligence Agent
  12. Trust and Safety Agent
- **Tool Allowlist & Security:** Agents cannot execute raw SQL or shell commands. They interact strictly through strongly-typed, permission-verified service tools.
- **Human-in-the-Loop Gating:** Any operation with external side effects (submitting introduction proposals, applying for roles, or initiating financial pledges) transitions the workflow into `awaiting_approval` status until the user approves or rejects it.

---

## 3. The 5 Signature Innovations

1. **Autonomous AI Command Centre:** Users describe high-level career and institutional ambitions in plain language. The system plans and executes multi-agent sequences while maintaining persistent state.
2. **Relationship Intelligence Graph:** An interconnected knowledge graph correlating students, alumni, departments, skills, employers, and projects with explainable relationship edges.
3. **Career Twin:** An opt-in, simulated candidate model that evaluates readiness scores against verified alumni hired at top firms, maps skill gaps, and tracks personalized milestone roadmaps.
4. **Opportunity Radar:** A unified multi-dimensional discovery radar spanning jobs, internships, mentorships, research grants, scholarships, and technical summits with transparent match scores.
5. **Institutional Memory (RAG):** Document-level permission-aware retrieval across accreditation handbooks, academic policies, and research archives with verifiable citations.
