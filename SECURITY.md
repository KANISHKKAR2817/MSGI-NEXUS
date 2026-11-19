# MSGI NEXUS — Cybersecurity & Governance Policy

**Target Architecture:** MSGI NEXUS Production Platform  
**Compliance Standards:** Institutional Data Protection, Zero Trust RBAC, AI Safety Protocols

---

## 1. Authentication & Session Management
- **Password Protection:** Passwords are hashed using salted PBKDF2 with SHA-256 (100,000 iterations). Raw passwords are never logged or stored.
- **JWT Cryptography:** Signed tokens using HS256 with cryptographic secrets and configurable expiration.
- **Session Protection:** Tokens are validated server-side for every protected resource call.

## 2. Server-Side Role-Based Access Control (RBAC)
- Never trusts client-side role claims. Roles (`student`, `alumni`, `faculty`, `recruiter`, `admin`) are verified directly from active database records via FastAPI dependencies.
- Enforces resource-level permission checks (e.g. only recruiters and admins can publish new job requisitions; only authorized mentors can accept mentorship proposals).

## 3. Agentic AI & RAG Security Guardrails
- **Prompt Injection Defense:** Strict separation between user system instructions, document retrieval context, and tool schemas.
- **Permission-Aware Retrieval:** In Institutional Memory (RAG), documents are filtered by user role *prior* to computing semantic vector embeddings and cosine similarity scores. Restricted administrative reports are invisible to unauthenticated or student queries.
- **Human-in-the-Loop Approval:** Sensitive agentic operations (outreach introductions, applications, financial pledges) require human verification before execution.
- **Tool Allowlist Architecture:** Agents have zero access to raw shell interpreters or arbitrary SQL statements. All agent capabilities are mediated by validated Python service functions.

## 4. Financial & Philanthropic Transaction Security
- **Zero Cardholder Data Storage:** The platform never accepts, processes, or retains raw credit card numbers (PANs) or CVVs.
- **Payment Abstraction:** Philanthropic donations use tokenized server-side verification with cryptographic transaction references and immutable audit records.

## 5. Input Validation & Injection Mitigation
- Strongly typed Pydantic models validate all incoming request bodies and query parameters.
- Parameterized SQLAlchemy ORM queries eliminate SQL injection vulnerabilities.
- File uploads are validated for MIME type, extension, and content size before saving.
