import datetime
import uuid
import json
from sqlalchemy import (
    Column, String, Integer, Float, Boolean, DateTime, Text, ForeignKey, Enum as SQLEnum
)
from sqlalchemy.orm import relationship
from backend.app.database import Base

def generate_uuid():
    return str(uuid.uuid4())

# ==========================================
# USER & RBAC
# ==========================================
class User(Base):
    __tablename__ = "users"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    role = Column(String(50), default="student", nullable=False)  # student, alumni, faculty, recruiter, admin
    department = Column(String(100), default="Computer Science & Engineering")
    headline = Column(String(255), default="Member of MSGI Community")
    bio = Column(Text, default="")
    avatar_url = Column(String(500), default="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300")
    phone = Column(String(50), default="")
    location = Column(String(100), default="Tokyo, Japan")
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=True)
    settings_json = Column(Text, default="{}")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    # Relationships
    student_profile = relationship("StudentProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    alumni_profile = relationship("AlumniProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    faculty_profile = relationship("FacultyProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    recruiter_profile = relationship("RecruiterProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    career_twin = relationship("CareerTwin", back_populates="user", uselist=False, cascade="all, delete-orphan")

# ==========================================
# PROFILES
# ==========================================
class StudentProfile(Base):
    __tablename__ = "student_profiles"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True, nullable=False)
    student_id = Column(String(50), default="STU-2026-081")
    batch_year = Column(Integer, default=2026)
    degree = Column(String(100), default="B.Tech Computer Science")
    cgpa = Column(Float, default=3.85)
    skills = Column(Text, default="Python, PyTorch, React, TypeScript, FastApi, Machine Learning, SQL")
    interests = Column(Text, default="Generative AI, Robotics, Global Tech Opportunities, Cloud Architecture")
    career_goals = Column(Text, default="AI Engineer at global tech company in Tokyo or Singapore")
    resume_url = Column(String(500), default="")
    github_url = Column(String(255), default="https://github.com")
    linkedin_url = Column(String(255), default="https://linkedin.com")
    
    user = relationship("User", back_populates="student_profile")

class AlumniProfile(Base):
    __tablename__ = "alumni_profiles"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True, nullable=False)
    graduation_year = Column(Integer, default=2021)
    degree = Column(String(100), default="B.Tech Information Technology")
    current_company = Column(String(150), default="Sony AI")
    current_designation = Column(String(150), default="Senior AI Research Engineer")
    industry = Column(String(100), default="Artificial Intelligence")
    experience_years = Column(Integer, default=5)
    location_country = Column(String(100), default="Japan")
    location_city = Column(String(100), default="Tokyo")
    lat = Column(Float, default=35.6762)
    lng = Column(Float, default=139.6503)
    skills = Column(Text, default="Deep Learning, Computer Vision, LangGraph, Python, System Design")
    achievements = Column(Text, default="Published 4 IEEE research papers, Mentored 20+ junior engineers")
    willing_to_refer = Column(Boolean, default=True)
    willing_to_mentor = Column(Boolean, default=True)
    linkedin_url = Column(String(255), default="https://linkedin.com")

    user = relationship("User", back_populates="alumni_profile")

class FacultyProfile(Base):
    __tablename__ = "faculty_profiles"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True, nullable=False)
    department = Column(String(100), default="School of AI & Advanced Computing")
    designation = Column(String(150), default="Associate Professor & Lab Director")
    research_interests = Column(Text, default="Agentic AI Systems, Multi-Agent Orchestration, Neural Symbolic Computing")
    office_hours = Column(String(100), default="Tuesdays & Thursdays, 2:00 PM - 5:00 PM")
    publications_count = Column(Integer, default=32)
    open_for_collaboration = Column(Boolean, default=True)
    
    user = relationship("User", back_populates="faculty_profile")

class RecruiterProfile(Base):
    __tablename__ = "recruiter_profiles"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True, nullable=False)
    company_name = Column(String(150), default="Rakuten Symphony")
    company_website = Column(String(255), default="https://symphony.rakuten.com")
    industry = Column(String(100), default="Cloud Telecommunications & AI")
    company_size = Column(String(50), default="5000+ employees")
    verified_partner = Column(Boolean, default=True)
    hiring_roles = Column(Text, default="AI Engineers, Full Stack Developers, Data Scientists, DevOps")

    user = relationship("User", back_populates="recruiter_profile")

# ==========================================
# MODULE 01 & 02: NETWORKING & GLOBAL CONNECT
# ==========================================
class Connection(Base):
    __tablename__ = "connections"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    requester_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    recipient_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    status = Column(String(20), default="pending")  # pending, accepted, rejected
    note = Column(String(500), default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AlumniFollow(Base):
    __tablename__ = "alumni_follows"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    follower_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    followed_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AlumniActivity(Base):
    __tablename__ = "alumni_activities"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    author_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    activity_type = Column(String(50), default="Career Milestone")  # Career Milestone, Project Launch, Research Publication, Startup Announcement, Industry Insight
    title = Column(String(200), nullable=False)
    content = Column(Text, nullable=False)
    tags = Column(String(255), default="Career, AI, Innovation")
    likes_count = Column(Integer, default=0)
    comments_json = Column(Text, default="[]")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    author = relationship("User")

class GlobalChapter(Base):
    __tablename__ = "global_chapters"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(150), nullable=False)
    country = Column(String(100), nullable=False)
    city = Column(String(100), nullable=False)
    continent = Column(String(50), default="Asia")
    lat = Column(Float, nullable=False)
    lng = Column(Float, nullable=False)
    lead_alumni_name = Column(String(100), default="Kenji Sato")
    member_count = Column(Integer, default=145)
    description = Column(Text, default="Active regional hub fostering alumni exchange, industry connections and student internships.")
    banner_url = Column(String(500), default="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# MODULE 03: CAREERBRIDGE
# ==========================================
class Job(Base):
    __tablename__ = "jobs"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(200), nullable=False)
    company = Column(String(150), nullable=False)
    company_logo = Column(String(500), default="")
    location = Column(String(100), default="Tokyo, Japan (Hybrid)")
    work_type = Column(String(50), default="hybrid")  # remote, hybrid, onsite
    job_type = Column(String(50), default="full-time")  # full-time, internship, contract
    salary_range = Column(String(100), default="¥8.5M - ¥12.0M / year")
    description = Column(Text, nullable=False)
    requirements = Column(Text, default="Python, FastAPI, TypeScript, PyTorch, Distributed Systems")
    department_affinity = Column(String(100), default="Computer Science & Engineering")
    recruiter_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    is_active = Column(Boolean, default=True)
    views_count = Column(Integer, default=24)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Application(Base):
    __tablename__ = "applications"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    job_id = Column(String(36), ForeignKey("jobs.id"), nullable=False)
    applicant_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    resume_url = Column(String(500), default="")
    cover_note = Column(Text, default="")
    status = Column(String(50), default="applied")  # applied, under_review, shortlisted, assessment, interview_scheduled, selected, rejected, withdrawn
    match_score = Column(Integer, default=88)
    match_reasons = Column(Text, default="Strong alignment in Python, Machine Learning, and Target Tokyo location.")
    applied_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class SavedJob(Base):
    __tablename__ = "saved_jobs"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    job_id = Column(String(36), ForeignKey("jobs.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class JobReferral(Base):
    __tablename__ = "job_referrals"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    job_id = Column(String(36), ForeignKey("jobs.id"), nullable=False)
    referrer_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    candidate_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    status = Column(String(50), default="pending")  # pending, accepted, declined, reviewed
    notes = Column(Text, default="")
    company = Column(String(150), default="")
    job_title = Column(String(200), default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class Interview(Base):
    __tablename__ = "interviews"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    application_id = Column(String(36), ForeignKey("applications.id"), nullable=True)
    job_id = Column(String(36), ForeignKey("jobs.id"), nullable=False)
    candidate_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    recruiter_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(200), default="Technical Screen & Systems Evaluation")
    interview_type = Column(String(50), default="technical")  # technical, system_design, behavioral, hr
    scheduled_at = Column(DateTime, default=datetime.datetime.utcnow)
    timezone = Column(String(50), default="Asia/Tokyo")
    meeting_link = Column(String(255), default="https://meet.google.com/msec-tokyo-ai")
    status = Column(String(50), default="scheduled")  # scheduled, completed, cancelled, rescheduled
    feedback = Column(Text, default="")
    rating = Column(Float, default=4.8)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class RecruiterNote(Base):
    __tablename__ = "recruiter_notes"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    application_id = Column(String(36), ForeignKey("applications.id"), nullable=False)
    author_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    author_name = Column(String(100), default="Recruitment Team")
    note_text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class PlacementAnnouncement(Base):
    __tablename__ = "placement_announcements"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    faculty_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    author_name = Column(String(100), default="Prof. Elena Vance")
    department = Column(String(100), default="Computer Science & Engineering")
    title = Column(String(200), nullable=False)
    content = Column(Text, nullable=False)
    priority = Column(String(50), default="high")  # standard, high, urgent
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# MODULE 04: MENTORMATCH
# ==========================================
class MentorshipMatch(Base):
    __tablename__ = "mentorship_matches"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    mentor_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    mentee_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    topic = Column(String(200), default="Global AI Career Pathway & Technical Interview Preparation")
    goals = Column(Text, default="Prepare for Tokyo AI roles, review GitHub portfolio, resume alignment.")
    category = Column(String(100), default="career_guidance")  # career_guidance, technical_architecture, academic_guidance, research_guidance, final_year_project, interview_prep
    expected_duration = Column(String(50), default="3 months")
    preferred_frequency = Column(String(50), default="Bi-weekly")
    status = Column(String(50), default="requested")  # requested, active, declined, cancelled, completed
    decline_reason = Column(Text, nullable=True)
    sessions_completed = Column(Integer, default=0)
    next_session = Column(String(100), nullable=True)
    mentor_rating = Column(Float, default=5.0)
    shared_notes = Column(Text, default="")
    private_mentor_notes = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    # Relationships
    mentor = relationship("User", foreign_keys=[mentor_id])
    mentee = relationship("User", foreign_keys=[mentee_id])
    learning_goals = relationship("MentorshipGoal", back_populates="match", cascade="all, delete-orphan")
    sessions = relationship("MentorshipSession", back_populates="match", cascade="all, delete-orphan")
    feedbacks = relationship("MentorshipFeedback", back_populates="match", cascade="all, delete-orphan")


class MentorshipGoal(Base):
    __tablename__ = "mentorship_goals"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    match_id = Column(String(36), ForeignKey("mentorship_matches.id"), nullable=False)
    created_by_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, default="")
    category = Column(String(100), default="Technical Mastery")
    deadline = Column(String(100), default="End of Month")
    status = Column(String(50), default="in_progress")  # in_progress, completed, delayed
    progress_pct = Column(Integer, default=0)
    mentor_feedback = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    match = relationship("MentorshipMatch", back_populates="learning_goals")
    milestones = relationship("MentorshipMilestone", back_populates="goal", cascade="all, delete-orphan")


class MentorshipMilestone(Base):
    __tablename__ = "mentorship_milestones"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    goal_id = Column(String(36), ForeignKey("mentorship_goals.id"), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, default="")
    due_date = Column(String(100), default="")
    is_completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    goal = relationship("MentorshipGoal", back_populates="milestones")


class MentorshipSession(Base):
    __tablename__ = "mentorship_sessions"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    match_id = Column(String(36), ForeignKey("mentorship_matches.id"), nullable=False)
    mentor_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    mentee_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(200), nullable=False)
    agenda = Column(Text, default="")
    session_date = Column(String(50), nullable=False)  # YYYY-MM-DD
    start_time = Column(String(50), nullable=False)  # HH:MM
    end_time = Column(String(50), nullable=False)  # HH:MM
    timezone = Column(String(50), default="Asia/Tokyo")
    mode = Column(String(50), default="online")  # online, in_person
    meeting_link = Column(String(255), default="https://meet.msgi.nexus/session-room")
    location = Column(String(150), default="")
    status = Column(String(50), default="scheduled")  # scheduled, rescheduled, completed, cancelled, no_show
    notes = Column(Text, default="")
    private_mentor_notes = Column(Text, default="")
    follow_up_tasks = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    match = relationship("MentorshipMatch", back_populates="sessions")
    mentor = relationship("User", foreign_keys=[mentor_id])
    mentee = relationship("User", foreign_keys=[mentee_id])


class MentorshipFeedback(Base):
    __tablename__ = "mentorship_feedbacks"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    match_id = Column(String(36), ForeignKey("mentorship_matches.id"), nullable=False)
    session_id = Column(String(36), ForeignKey("mentorship_sessions.id"), nullable=True)
    from_user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    to_user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    rating = Column(Float, default=5.0)
    feedback_text = Column(Text, default="")
    areas_of_improvement = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    match = relationship("MentorshipMatch", back_populates="feedbacks")
    from_user = relationship("User", foreign_keys=[from_user_id])
    to_user = relationship("User", foreign_keys=[to_user_id])


class MentorAvailabilitySlot(Base):
    __tablename__ = "mentor_availability_slots"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    mentor_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    day_of_week = Column(String(50), default="Tuesday")  # Monday, Tuesday, ...
    start_time = Column(String(50), default="18:00")
    end_time = Column(String(50), default="19:00")
    timezone = Column(String(50), default="Asia/Tokyo")
    mode = Column(String(50), default="online")  # online, in_person
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    mentor = relationship("User", foreign_keys=[mentor_id])

# ==========================================
# MODULE 06: EVENTS & REUNIONS
# ==========================================
class Event(Base):
    __tablename__ = "events"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(200), nullable=False)
    event_type = Column(String(50), default="conference")  # reunion, webinar, conference, workshop, networking, hackathon
    organizer_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    organizer_name = Column(String(100), default="MSGI Global Alumni Association")
    department = Column(String(100), default="Institutional Wide")
    date_time = Column(String(100), default="December 15, 2026 • 10:00 AM JST")
    location = Column(String(150), default="MSGI Grand Hall & Virtual Metaverse")
    is_virtual = Column(Boolean, default=True)
    virtual_link = Column(String(255), default="https://meet.msgi.nexus/event-2026")
    capacity = Column(Integer, default=500)
    registered_count = Column(Integer, default=342)
    banner_url = Column(String(500), default="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800")
    description = Column(Text, nullable=False)
    qr_code = Column(String(255), default="MSGI-NEXUS-EVT-2026")
    target_batch = Column(String(100), default="All Batches")
    agenda = Column(Text, nullable=True)
    tags = Column(String(200), default="Alumni, Tech, Reunion")
    reunion_coordinator = Column(String(100), nullable=True)
    highlight_quote = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    organizer = relationship("User", foreign_keys=[organizer_id])
    registrations = relationship("EventRegistration", back_populates="event", cascade="all, delete-orphan")
    memories = relationship("EventMemory", back_populates="event", cascade="all, delete-orphan")

class EventRegistration(Base):
    __tablename__ = "event_registrations"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    event_id = Column(String(36), ForeignKey("events.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    status = Column(String(50), default="confirmed")  # confirmed, waitlist, attended
    ticket_code = Column(String(50), nullable=True)
    batch_year = Column(String(50), nullable=True)
    note = Column(Text, nullable=True)
    checked_in = Column(Boolean, default=False)
    registered_at = Column(DateTime, default=datetime.datetime.utcnow)

    event = relationship("Event", back_populates="registrations")
    user = relationship("User", foreign_keys=[user_id])

class EventMemory(Base):
    __tablename__ = "event_memories"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    event_id = Column(String(36), ForeignKey("events.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    author_name = Column(String(100), nullable=False)
    author_role = Column(String(50), default="alumni")
    author_avatar = Column(String(500), nullable=True)
    author_batch = Column(String(50), nullable=True)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    event = relationship("Event", back_populates="memories")
    user = relationship("User", foreign_keys=[user_id])

# ==========================================
# MODULE 07: INNOVATION & COLLABORATION HUB
# ==========================================
class Project(Base):
    __tablename__ = "projects"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(200), nullable=False)
    abstract = Column(Text, nullable=False)
    category = Column(String(100), default="AI & Machine Learning")
    department = Column(String(100), default="Computer Science & Engineering")
    stage = Column(String(50), default="Prototype PoC")  # Ideation & Feasibility, Prototype PoC, Lab Validation, IEEE / Scopus Published, Pre-Incubation
    funding_status = Column(String(100), default="Institutional Seed Grant")
    funding_amount = Column(String(50), default="₹2,50,000")
    faculty_advisor = Column(String(150), default="Dr. Maya Lin")
    co_leads = Column(String(200), default="")
    open_roles = Column(Text, default="Frontend UI Architect, Embedded Firmware Dev")
    publications = Column(String(255), default="")
    patent_status = Column(String(255), default="")
    lead_name = Column(String(100), default="Prof. Elena Vance & Aryan Sen")
    lead_user_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    status = Column(String(50), default="ongoing")  # idea, ongoing, completed
    required_skills = Column(Text, default="PyTorch, Graph Neural Networks, FastAPI, React")
    collaborators_count = Column(Integer, default=4)
    likes_count = Column(Integer, default=0)
    github_url = Column(String(255), default="https://github.com/msgi-nexus/neural-agent-graph")
    demo_url = Column(String(255), default="https://demo.nexus.msgi.edu/agent-graph")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    applications = relationship("ProjectApplication", back_populates="project", cascade="all, delete-orphan")
    sponsorships = relationship("ProjectSponsorship", back_populates="project", cascade="all, delete-orphan")

class ProjectApplication(Base):
    __tablename__ = "project_applications"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    project_id = Column(String(36), ForeignKey("projects.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    applicant_name = Column(String(100), default="Aryan Sen")
    applicant_email = Column(String(120), default="aryan.sen@student.msgi.edu")
    applicant_role = Column(String(50), default="student")
    applicant_department = Column(String(100), default="Computer Science & Engineering")
    preferred_role = Column(String(100), default="Full Stack Engineer")
    pitch_note = Column(Text, nullable=False)
    portfolio_url = Column(String(255), default="")
    status = Column(String(50), default="pending")  # pending, accepted, rejected
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    project = relationship("Project", back_populates="applications")
    user = relationship("User", foreign_keys=[user_id])

class ProjectSponsorship(Base):
    __tablename__ = "project_sponsorships"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    project_id = Column(String(36), ForeignKey("projects.id"), nullable=False)
    sponsor_user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    sponsor_name = Column(String(100), default="Kenji Sato")
    sponsor_role = Column(String(50), default="alumni")
    sponsor_type = Column(String(50), default="financial_grant")  # financial_grant, compute_gpu, mentorship_advisory, lab_equipment
    amount_or_details = Column(String(100), default="₹1,50,000 Research Grant")
    notes = Column(Text, default="Pledged by Sony AI Alumni Group for edge hardware testing.")
    status = Column(String(50), default="approved")  # pledged, approved, transferred
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    project = relationship("Project", back_populates="sponsorships")
    sponsor = relationship("User", foreign_keys=[sponsor_user_id])

# ==========================================
# MODULE 08: STARTUP ECOSYSTEM
# ==========================================
class Startup(Base):
    __tablename__ = "startups"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(150), nullable=False)
    tagline = Column(String(255), nullable=False)
    founder_name = Column(String(100), default="Akira Tanaka (Class of 2019)")
    founder_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    co_founders = Column(String(200), default="")
    batch_year = Column(String(50), default="Class of 2019")
    industry = Column(String(100), default="Autonomous Robotics & Supply Chain")
    stage = Column(String(50), default="Series A")  # Pre-Seed, Seed, Series A, Series B, Bootstrapped, Incubation
    website = Column(String(255), default="https://droneflow.io")
    pitch_deck_url = Column(String(500), default="https://storage.msgi.nexus/decks/droneflow.pdf")
    funding_raised = Column(String(50), default="$4,200,000")
    valuation = Column(String(50), default="$24,000,000")
    hiring_status = Column(String(50), default="Actively Hiring (3 Roles)")
    open_roles = Column(Text, default="Founding ROS2 Robotics Engineer, Vision Perception Lead, Full Stack Next.js Intern")
    incubation_status = Column(String(150), default="MSGI Technology Business Incubator (TBI) Fellow & Techstars Tokyo Alum")
    headquarters = Column(String(150), default="Tokyo, Japan & Bangalore, India")
    team_size = Column(Integer, default=14)
    upvotes_count = Column(Integer, default=42)
    description = Column(Text, nullable=False)
    logo_url = Column(String(500), default="https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=200")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    inquiries = relationship("StartupInquiry", back_populates="startup", cascade="all, delete-orphan")

class StartupInquiry(Base):
    __tablename__ = "startup_inquiries"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    startup_id = Column(String(36), ForeignKey("startups.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    inquiry_type = Column(String(50), default="investor_syndicate")  # investor_syndicate, cofounder_interest, internship_job, mentorship
    sender_name = Column(String(100), default="Kenji Sato")
    sender_email = Column(String(120), default="kenji.sato@sony.ai")
    sender_role = Column(String(50), default="alumni")
    message = Column(Text, nullable=False)
    cheque_size_or_skills = Column(String(150), default="$50,000 Angel Ticket")
    status = Column(String(50), default="pending")  # pending, reviewed, connected
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    startup = relationship("Startup", back_populates="inquiries")
    user = relationship("User", foreign_keys=[user_id])

# ==========================================
# MODULE 09: LEARNING ACADEMY
# ==========================================
class Course(Base):
    __tablename__ = "courses"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(200), nullable=False)
    instructor_name = Column(String(100), default="Dr. Maya Lin, Senior Staff AI Scientist")
    category = Column(String(100), default="Artificial Intelligence")
    level = Column(String(50), default="Advanced")  # Beginner, Intermediate, Advanced
    duration_hours = Column(Integer, default=18)
    modules_count = Column(Integer, default=6)
    enrolled_count = Column(Integer, default=489)
    rating = Column(Float, default=4.94)
    thumbnail_url = Column(String(500), default="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600")
    description = Column(Text, nullable=False)
    certification_name = Column(String(150), default="MSGI Accredited Masterclass Certificate")
    prerequisites = Column(String(255), default="Python, Linear Algebra")
    syllabus_json = Column(Text, default="[]")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class CourseEnrollment(Base):
    __tablename__ = "course_enrollments"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    course_id = Column(String(36), ForeignKey("courses.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    progress_percentage = Column(Integer, default=65)
    status = Column(String(50), default="in_progress")  # in_progress, completed
    enrolled_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# MODULE 06: MSGI COMMUNITY
# ==========================================
class Community(Base):
    __tablename__ = "communities"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(150), nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    category = Column(String(50), default="technical")  # technical, entrepreneurship, research, placements, regional, department, batch
    description = Column(Text, nullable=False)
    member_count = Column(Integer, default=328)
    cover_image = Column(String(500), default="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600")
    is_private = Column(Boolean, default=False)
    is_official = Column(Boolean, default=False)
    rules = Column(Text, default="Respect peers, uphold institutional ethics, and share constructive knowledge.")
    created_by_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class CommunityMembership(Base):
    __tablename__ = "community_memberships"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    community_id = Column(String(36), ForeignKey("communities.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    role = Column(String(50), default="member")  # member, moderator, admin
    joined_at = Column(DateTime, default=datetime.datetime.utcnow)

class CommunityPost(Base):
    __tablename__ = "community_posts"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    community_id = Column(String(36), ForeignKey("communities.id"), nullable=False)
    author_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    author_name = Column(String(100), default="Tatsuya Mori")
    author_role = Column(String(50), default="student")  # student, alumni, faculty, recruiter, admin
    author_avatar = Column(String(500), nullable=True)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    image_url = Column(String(500), nullable=True)
    post_type = Column(String(50), default="discussion")  # discussion, announcement, question, opportunity, update
    is_pinned = Column(Boolean, default=False)
    tags = Column(String(255), default="AI, Careers, Tokyo, Robotics")
    likes_count = Column(Integer, default=42)
    comments_count = Column(Integer, default=8)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class PostLike(Base):
    __tablename__ = "post_likes"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    post_id = Column(String(36), ForeignKey("community_posts.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class PostComment(Base):
    __tablename__ = "post_comments"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    post_id = Column(String(36), ForeignKey("community_posts.id"), nullable=False)
    author_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    author_name = Column(String(100), default="Anonymous")
    author_role = Column(String(50), default="student")
    author_avatar = Column(String(500), nullable=True)
    content = Column(Text, nullable=False)
    parent_id = Column(String(36), ForeignKey("post_comments.id"), nullable=True)  # for nested replies
    likes_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class SavedPost(Base):
    __tablename__ = "saved_posts"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    post_id = Column(String(36), ForeignKey("community_posts.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    saved_at = Column(DateTime, default=datetime.datetime.utcnow)

class PostReport(Base):
    __tablename__ = "post_reports"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    post_id = Column(String(36), ForeignKey("community_posts.id"), nullable=False)
    reporter_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    reporter_name = Column(String(100), default="Anonymous")
    reason = Column(String(255), nullable=False)
    details = Column(Text, nullable=True)
    status = Column(String(50), default="pending")  # pending, reviewed, dismissed, resolved
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class CommunityNotification(Base):
    __tablename__ = "community_notifications"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    actor_name = Column(String(100), nullable=False)
    actor_role = Column(String(50), default="student")
    actor_avatar = Column(String(500), nullable=True)
    action_type = Column(String(50), nullable=False)  # like, comment, reply, mention, join, announcement
    entity_id = Column(String(36), nullable=True)
    message = Column(String(255), nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# MODULE 11: SOCIAL IMPACT & PHILANTHROPY
# ==========================================
class DonationCampaign(Base):
    __tablename__ = "donation_campaigns"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(200), nullable=False)
    category = Column(String(100), default="Scholarship Endowment")  # scholarship, emergency_fund, research_grant, campus_infrastructure
    target_amount = Column(Float, default=10000000.0)
    raised_amount = Column(Float, default=7450000.0)
    currency = Column(String(10), default="INR")
    donors_count = Column(Integer, default=184)
    beneficiary_type = Column(String(100), default="Student Scholarship")
    impact_stat = Column(String(150), default="Directly supports 12 full-tuition students")
    description = Column(Text, nullable=False)
    banner_url = Column(String(500), default="https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Donation(Base):
    __tablename__ = "donations"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    campaign_id = Column(String(36), ForeignKey("donation_campaigns.id"), nullable=False)
    donor_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    donor_name = Column(String(100), default="Generous MSGI Alum")
    amount = Column(Float, nullable=False)
    currency = Column(String(10), default="JPY")
    is_anonymous = Column(Boolean, default=False)
    payment_status = Column(String(50), default="completed")
    transaction_ref = Column(String(100), default="TXN-NEXUS-89102")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# MODULE 12: INSTITUTIONAL INTELLIGENCE & DOCUMENTS (RAG)
# ==========================================
class InstitutionalDocument(Base):
    __tablename__ = "institutional_documents"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    title = Column(String(255), nullable=False)
    category = Column(String(100), default="Institutional Policy")  # policy, accreditation, report, research, handbook
    access_level = Column(String(50), default="public")  # public, internal, restricted
    summary = Column(Text, default="")
    full_content = Column(Text, nullable=False)
    file_type = Column(String(20), default="text")
    author = Column(String(100), default="Office of the Academic Dean")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class DocumentChunk(Base):
    __tablename__ = "document_chunks"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    document_id = Column(String(36), ForeignKey("institutional_documents.id"), nullable=False)
    chunk_index = Column(Integer, default=0)
    chunk_text = Column(Text, nullable=False)
    embedding_json = Column(Text, default="[]")  # Precomputed semantic embeddings

class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), nullable=True)
    action = Column(String(100), nullable=False)
    resource = Column(String(100), nullable=False)
    details = Column(Text, default="")
    ip_address = Column(String(50), default="127.0.0.1")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# ==========================================
# FIVE SIGNATURE INNOVATIONS & AGENT WORKFLOWS
# ==========================================
class CareerTwin(Base):
    __tablename__ = "career_twins"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True, nullable=False)
    target_role = Column(String(150), default="AI Research Engineer (Robotics & LLMs)")
    target_country = Column(String(100), default="Japan")
    readiness_score = Column(Integer, default=82)  # Percentage
    skills_possessed = Column(Text, default="Python, PyTorch, React, TypeScript, FastApi, Machine Learning, SQL")
    skills_missing = Column(Text, default="ROS2, TensorRT, Japanese Business JLPT N2, Embedded CUDA")
    roadmap_steps_json = Column(Text, default="[]")
    last_sync = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="career_twin")

class AgentWorkflow(Base):
    __tablename__ = "agent_workflows"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    goal = Column(Text, nullable=False)
    status = Column(String(50), default="planning")  # planning, running, awaiting_approval, completed, failed
    plan_json = Column(Text, default="[]")
    results_json = Column(Text, default="{}")
    current_step = Column(String(100), default="")
    requires_approval = Column(Boolean, default=False)
    approval_details = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class AgentExecutionLog(Base):
    __tablename__ = "agent_execution_logs"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    workflow_id = Column(String(36), ForeignKey("agent_workflows.id"), nullable=False)
    agent_name = Column(String(100), nullable=False)
    tool_called = Column(String(100), default="")
    input_payload = Column(Text, default="")
    output_payload = Column(Text, default="")
    execution_time_ms = Column(Integer, default=120)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Notification(Base):
    __tablename__ = "notifications"
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String(50), default="system")  # system, career, mentorship, event, network, agent
    link = Column(String(255), default="")
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
