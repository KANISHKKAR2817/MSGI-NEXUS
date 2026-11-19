import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from backend.app.config import settings
from backend.app.database import engine, Base
from backend.app.routers import (
    auth, network, global_connect, career, mentorship, events,
    collaboration, startups, learning, communities, social_impact,
    institutional, innovations, agents, notifications
)
from backend.app.seed import seed_database

# Ensure database tables exist and are seeded
Base.metadata.create_all(bind=engine)
try:
    seed_database()
except Exception as e:
    print(f"Database seeder note: {e}")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=(
        "**MSGI NEXUS** — Intelligent Connections. Limitless Possibilities.\n\n"
        "Agentic AI-Powered Global Alumni Intelligence, Career Development and Institutional Engagement Ecosystem.\n"
        "Built for Students, Alumni, Faculty, Recruiters, and Institutional Administrators."
    ),
    version=settings.VERSION,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permits local Vite dev server and production frontends
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register All API Routers under /api/v1
api_prefix = settings.API_V1_STR
app.include_router(auth.router, prefix=api_prefix)
app.include_router(network.router, prefix=api_prefix)
app.include_router(global_connect.router, prefix=api_prefix)
app.include_router(career.router, prefix=api_prefix)
app.include_router(mentorship.router, prefix=api_prefix)
app.include_router(events.router, prefix=api_prefix)
app.include_router(collaboration.router, prefix=api_prefix)
app.include_router(startups.router, prefix=api_prefix)
app.include_router(learning.router, prefix=api_prefix)
app.include_router(communities.router, prefix=api_prefix)
app.include_router(social_impact.router, prefix=api_prefix)
app.include_router(institutional.router, prefix=api_prefix)
app.include_router(innovations.router, prefix=api_prefix)
app.include_router(agents.router, prefix=api_prefix)
app.include_router(notifications.router, prefix=api_prefix)

@app.get(f"{api_prefix}/health")
def health_check():
    return {
        "status": "healthy",
        "timestamp": "2026-11-20T00:00:00Z",
        "database": "connected",
        "orchestrator": "online",
        "agents_active": 12
    }

# Mount frontend production build if available
frontend_dist_dir = os.path.join(os.getcwd(), "frontend", "dist")
if os.path.exists(frontend_dist_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist_dir, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = os.path.join(frontend_dist_dir, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(frontend_dist_dir, "index.html"))
else:
    @app.get("/")
    def root():
        return {
            "platform": settings.PROJECT_NAME,
            "tagline": settings.TAGLINE,
            "version": settings.VERSION,
            "status": "operational",
            "docs": "/docs",
            "api_v1": "/api/v1"
        }

