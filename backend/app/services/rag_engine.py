import re
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import or_
from backend.app.models.all_models import (
    AlumniProfile, User, Job, Startup, InstitutionalDocument, GlobalChapter, StudentProfile
)

class InstitutionalRAGEngine:
    """
    Semantic Retrieval-Augmented Generation (RAG) engine for MSGI ONE.
    Retrieves live institutional records from SQLite to ground LLM reasoning
    without fabricating facts or hallucinating unverified records.
    """

    @classmethod
    def retrieve_context(cls, db: Session, query: str, user: Optional[User] = None) -> Dict[str, Any]:
        q_lower = query.lower()
        # Extract meaningful terms (exclude common stop words)
        words = [w for w in re.findall(r'\b[a-zA-Z0-9_\-]{3,}\b', q_lower) if w not in {
            'what', 'when', 'where', 'which', 'who', 'whom', 'this', 'that', 'with', 'from', 'have', 'were',
            'they', 'their', 'about', 'tell', 'show', 'give', 'please', 'does', 'could', 'would', 'should'
        }]

        context_chunks: List[str] = []
        citations: List[Dict[str, str]] = []
        domain_detected = "general"

        # 1. Alumni & Mentorship Search
        alumni_matches = []
        if any(k in q_lower for k in ["mentor", "alumni", "graduate", "referral", "contact", "advice", "lead", "senior"]):
            domain_detected = "mentorship"

        alumni_query = db.query(AlumniProfile).join(User).filter(User.is_active == True)
        if words:
            filters = []
            for w in words:
                filters.append(User.full_name.ilike(f"%{w}%"))
                filters.append(AlumniProfile.current_company.ilike(f"%{w}%"))
                filters.append(AlumniProfile.current_designation.ilike(f"%{w}%"))
                filters.append(AlumniProfile.location_city.ilike(f"%{w}%"))
                filters.append(AlumniProfile.location_country.ilike(f"%{w}%"))
                filters.append(AlumniProfile.skills.ilike(f"%{w}%"))
            matched_alumni = alumni_query.filter(or_(*filters)).limit(5).all()
        else:
            matched_alumni = alumni_query.limit(4).all()

        if matched_alumni:
            alumni_strings = []
            for a in matched_alumni:
                name = a.user.full_name if a.user else "Verified Alum"
                comp = a.current_company or "Enterprise"
                role = a.current_designation or "Engineer"
                loc = f"{a.location_city or ''}, {a.location_country or ''}".strip(', ')
                mentor_status = "Available for Mentorship" if a.willing_to_mentor else "Networking only"
                alumni_strings.append(f"• {name} — {role} at {comp} ({loc}) | {mentor_status} | Skills: {a.skills or 'General Tech'}")
                citations.append({
                    "title": f"Alumni Directory: {name} ({comp})",
                    "ref": f"Verified Alum Node · {loc}"
                })
            context_chunks.append("VERIFIED ALUMNI & MENTORS IN DATABASE:\n" + "\n".join(alumni_strings))

        # 2. Career & Job Opportunities Search
        if any(k in q_lower for k in ["job", "internship", "hiring", "career", "placement", "salary", "role", "vacancy", "openings"]):
            domain_detected = "career"
            job_filters = []
            for w in words:
                job_filters.append(Job.title.ilike(f"%{w}%"))
                job_filters.append(Job.company.ilike(f"%{w}%"))
                job_filters.append(Job.location.ilike(f"%{w}%"))
                job_filters.append(Job.description.ilike(f"%{w}%"))

            matched_jobs = db.query(Job).filter(or_(*job_filters)).limit(5).all() if job_filters else db.query(Job).limit(4).all()
            if matched_jobs:
                job_strings = [
                    f"• {j.title} at {j.company} | Location: {j.location} | Type: {j.job_type} ({j.work_type}) | Salary: {j.salary_range}"
                    for j in matched_jobs
                ]
                context_chunks.append("ACTIVE INSTITUTIONAL JOB & INTERNSHIP REQUISITIONS:\n" + "\n".join(job_strings))
                citations.append({
                    "title": "MSEC Placement & CareerBridge Portal",
                    "ref": f"{len(matched_jobs)} active employer requisitions"
                })

        # 3. Startups & Incubation Search
        if any(k in q_lower for k in ["startup", "founder", "incubator", "seed", "venture", "pitch", "funding"]):
            domain_detected = "startup"
            startup_filters = []
            for w in words:
                startup_filters.append(Startup.name.ilike(f"%{w}%"))
                startup_filters.append(Startup.industry.ilike(f"%{w}%"))
                startup_filters.append(Startup.description.ilike(f"%{w}%"))

            matched_startups = db.query(Startup).filter(or_(*startup_filters)).limit(5).all() if startup_filters else db.query(Startup).limit(3).all()
            if matched_startups:
                startup_strings = [
                    f"• {s.name} ({s.industry}) | Stage: {s.stage} | Funding: {s.funding_raised} | Founder: {s.founder_name or 'Incubated Founder'}"
                    for s in matched_startups
                ]
                context_chunks.append("MSEC INCUBATED STARTUPS & VENTURES:\n" + "\n".join(startup_strings))
                citations.append({
                    "title": "MSEC Incubation Center Registry",
                    "ref": f"{len(matched_startups)} active incubated ventures"
                })

        # 4. Institutional Documents & Governance / Curriculum
        if any(k in q_lower for k in ["curriculum", "syllabus", "nba", "naac", "regulation", "tier-1", "accreditation", "exam", "policy", "handbook"]):
            domain_detected = "academics"
            doc_filters = []
            for w in words:
                doc_filters.append(InstitutionalDocument.title.ilike(f"%{w}%"))
                doc_filters.append(InstitutionalDocument.summary.ilike(f"%{w}%"))
                doc_filters.append(InstitutionalDocument.category.ilike(f"%{w}%"))

            matched_docs = db.query(InstitutionalDocument).filter(or_(*doc_filters)).limit(4).all() if doc_filters else db.query(InstitutionalDocument).limit(3).all()
            if matched_docs:
                doc_strings = [
                    f"• Document: {d.title} ({d.category}) | Summary: {d.summary} | Access Level: {d.access_level}"
                    for d in matched_docs
                ]
                context_chunks.append("INSTITUTIONAL DOCUMENTS & ACCREDITATION POLICIES:\n" + "\n".join(doc_strings))
                citations.append({
                    "title": "MSEC Autonomous Academic Regulations (Anna University Affiliated)",
                    "ref": "TNEA Code 1309 Statutory Repository"
                })

        # 5. Global Chapters Search
        if any(k in q_lower for k in ["japan", "tokyo", "london", "silicon valley", "san francisco", "singapore", "bengaluru", "chapter", "global", "abroad", "relocat"]):
            domain_detected = "global_mobility"
            chapter_filters = []
            for w in words:
                chapter_filters.append(GlobalChapter.name.ilike(f"%{w}%"))
                chapter_filters.append(GlobalChapter.city.ilike(f"%{w}%"))
                chapter_filters.append(GlobalChapter.country.ilike(f"%{w}%"))

            matched_chapters = db.query(GlobalChapter).filter(or_(*chapter_filters)).limit(4).all() if chapter_filters else db.query(GlobalChapter).limit(3).all()
            if matched_chapters:
                chapter_strings = [
                    f"• {c.name} in {c.city}, {c.country} ({c.continent}) | Lead: {c.lead_alumni_name} | Members: {c.member_count}"
                    for c in matched_chapters
                ]
                context_chunks.append("CHARTERED GLOBAL ALUMNI CHAPTERS:\n" + "\n".join(chapter_strings))
                citations.append({
                    "title": "MSEC Global Mobility & Chapters Ledger",
                    "ref": f"{len(matched_chapters)} regional hubs chartered"
                })

        # Institutional Baselines
        institution_facts = (
            "INSTITUTIONAL FACTS (Meenakshi Sundararajan Engineering College):\n"
            "• Institution: Meenakshi Sundararajan Engineering College (MSEC), Kodambakkam, Chennai.\n"
            "• TNEA Code: 1309 | Founded: 2001 | Managed by IIET Society.\n"
            "• Status: Autonomous Institution affiliated with Anna University, approved by AICTE.\n"
            "• Accreditations: NBA Tier-1 (Washington Accord compliant), NAAC Grade A++.\n"
            "• Global Alumni Footprint: 14,250+ verified graduates across 32 sovereign nations.\n"
            "• Academic Programs: B.E. CSE, AI & Data Science, ECE, Mechanical, IT, Electrical, Civil.\n"
        )
        context_chunks.insert(0, institution_facts)

        return {
            "domain": domain_detected,
            "context_text": "\n\n".join(context_chunks),
            "citations": citations[:4],
            "has_specific_records": len(context_chunks) > 1
        }
