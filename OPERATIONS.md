# MSGI NEXUS — Operational & Deployment Runbook

---

## 1. Local Development Quickstart

### Prerequisites
- Python 3.11+ (Python 3.14 verified)
- Node.js 18+ (Node.js 24 verified)
- Git

### Backend Setup
```bash
# 1. Activate virtual environment
source .venv/bin/activate

# 2. Run database seeder (generates realistic seed data across all 12 modules)
PYTHONPATH=. python3 -m backend.app.seed

# 3. Launch the FastAPI server
PYTHONPATH=. python3 -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation will be available at: `http://127.0.0.1:8000/docs`

### Frontend Setup
```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Launch Vite development server
npm run dev
```
Frontend Web Application will be available at: `http://localhost:5173/`

---

## 2. Production Single-Process Deployment

FastAPI can serve both the backend API and the compiled frontend single-page application as a single unified service:

```bash
# 1. Build the frontend production bundle
cd frontend && npm run build && cd ..

# 2. Launch FastAPI with production static mounting
source .venv/bin/activate
PYTHONPATH=. python3 -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000
```
Open `http://localhost:8000` to access the full application.

---

## 3. Containerized Deployment with Docker Compose

```bash
# Build and start both containers
docker-compose up --build -d

# View service logs
docker-compose logs -f
```

---

## 4. Automated Testing & Quality Flywheel

```bash
# Run pytest test suite
source .venv/bin/activate
PYTHONPATH=. pytest backend/tests/test_api.py -v
```

---

## 5. Seed Accounts & Benchmark Credentials

All demo accounts share the password: `Password123!`

| Role | Email | Name / Identity |
| :--- | :--- | :--- |
| **Student** | `student@msgi.nexus` | Aryan Sen (Final Year B.Tech CSE, Tokyo Aspirant) |
| **Alumni** | `alumni@msgi.nexus` | Kenji Sato (Senior AI Engineer @ Sony AI, Tokyo) |
| **Alumni (Founder)** | `alumni3@msgi.nexus` | Akira Tanaka (Founder & CEO @ DroneFlow, SF) |
| **Faculty** | `faculty@msgi.nexus` | Prof. Elena Vance (Lab Director, School of AI) |
| **Recruiter** | `recruiter@msgi.nexus` | Hiroshi Takahashi (VP Talent Acquisition @ Rakuten) |
| **Administrator** | `admin@msgi.nexus` | Dr. Arthur Sterling (Dean of Institutional Engagement) |
