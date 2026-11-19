import json
import datetime
from sqlalchemy.orm import Session
from backend.app.database import engine, Base, SessionLocal
from backend.app.core.security import hash_password
from backend.app.core.vector_store import compute_sparse_embedding
from backend.app.models.all_models import (
    User, StudentProfile, AlumniProfile, FacultyProfile, RecruiterProfile,
    GlobalChapter, Job, Application, MentorshipMatch, Event, EventRegistration,
    Project, Startup, Course, CourseEnrollment, Community, CommunityPost,
    DonationCampaign, Donation, InstitutionalDocument, DocumentChunk, CareerTwin,
    Notification
)

def seed_database():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()
    
    # Check if already seeded
    if db.query(User).filter(User.email == "student@msgi.nexus").first():
        print("Database already seeded. Skipping.")
        db.close()
        return

    print("Seeding MSGI NEXUS Enterprise Database...")
    common_pwd = hash_password("Password123!")

    # 1. USERS & ROLES
    student_user = User(
        email="student@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Aryan Sen",
        role="student",
        department="Computer Science & Engineering",
        headline="Aspiring AI Engineer | Final Year B.Tech CSE",
        bio="Final-year student specializing in Agentic AI, Distributed Machine Learning, and Global Tech Careers.",
        location="Tokyo, Japan (Exchange)",
        avatar_url="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300",
        phone="+81 80 1234 5678",
        is_active=True,
        is_verified=True
    )
    
    alumni_user1 = User(
        email="alumni@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Kenji Sato",
        role="alumni",
        department="Information Technology",
        headline="Senior AI Research Engineer at Sony AI",
        bio="MSGI Class of 2021. Researching Foundation Models for Physical Intelligence in Tokyo. Mentor and Chapter Lead.",
        location="Tokyo, Japan",
        avatar_url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        phone="+81 90 9876 5432",
        is_active=True,
        is_verified=True
    )

    alumni_user2 = User(
        email="alumni2@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Dr. Maya Lin",
        role="alumni",
        department="Computer Science & Engineering",
        headline="Staff Research Scientist at Google DeepMind",
        bio="MSGI Class of 2018. PhD in Multi-Agent Reinforcement Learning. Enthusiastic about mentoring underrepresented talents in AI.",
        location="London, United Kingdom",
        avatar_url="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
        phone="+44 20 7946 0192",
        is_active=True,
        is_verified=True
    )

    alumni_user3 = User(
        email="alumni3@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Akira Tanaka",
        role="alumni",
        department="Mechanical & Aerospace Engineering",
        headline="Founder & CEO at DroneFlow (YC W22, Series A)",
        bio="Class of 2019. Building autonomous drone delivery fleets. Keen to hire MSGI interns and co-founders.",
        location="San Francisco, USA",
        avatar_url="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
        phone="+1 415 555 0183",
        is_active=True,
        is_verified=True
    )

    faculty_user = User(
        email="faculty@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Prof. Elena Vance",
        role="faculty",
        department="School of AI & Advanced Computing",
        headline="Department Chair & Lab Director, Autonomous Systems Lab",
        bio="Leading neural symbolic research, supervising graduate theses, and connecting students with global research labs.",
        location="Tokyo, Japan",
        avatar_url="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
        phone="+81 3 3222 1111",
        is_active=True,
        is_verified=True
    )

    recruiter_user = User(
        email="recruiter@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Hiroshi Takahashi",
        role="recruiter",
        department="Corporate Relations",
        headline="VP of Global Tech Talent Acquisition at Rakuten Symphony",
        bio="Looking for exceptional software engineers, AI specialists, and cloud architects from MSGI's verified talent pool.",
        location="Tokyo, Japan",
        avatar_url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
        phone="+81 3 5555 8899",
        is_active=True,
        is_verified=True
    )

    admin_user = User(
        email="admin@msgi.nexus",
        hashed_password=common_pwd,
        full_name="Dr. Arthur Sterling",
        role="admin",
        department="Office of Institutional Engagement",
        headline="Dean of Institutional Intelligence & Global Alumni Network",
        bio="Overseeing institutional governance, alumni impact metrics, accreditation records, and system-wide agent compliance.",
        location="MSGI Global Headquarters",
        avatar_url="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300",
        phone="+1 800 555 0199",
        is_active=True,
        is_verified=True
    )

    db.add_all([
        student_user, alumni_user1, alumni_user2, alumni_user3,
        faculty_user, recruiter_user, admin_user
    ])
    db.commit()

    # 2. PROFILES
    student_profile = StudentProfile(
        user_id=student_user.id,
        student_id="STU-2026-081",
        batch_year=2026,
        degree="B.Tech in Computer Science",
        cgpa=3.88,
        skills="Python, PyTorch, React, TypeScript, FastAPI, Machine Learning, SQL, Docker",
        interests="Generative AI, Agentic Workflows, Robotics, Tokyo Tech Careers",
        career_goals="Senior AI Engineer at a top research institute or tier-1 tech firm in Tokyo",
        github_url="https://github.com/aryansen",
        linkedin_url="https://linkedin.com/in/aryansen"
    )

    alumni_profile1 = AlumniProfile(
        user_id=alumni_user1.id,
        graduation_year=2021,
        degree="B.Tech in Information Technology",
        current_company="Sony AI",
        current_designation="Senior AI Research Engineer",
        industry="Artificial Intelligence & Robotics",
        experience_years=5,
        location_country="Japan",
        location_city="Tokyo",
        lat=35.6762,
        lng=139.6503,
        skills="Python, PyTorch, Computer Vision, LangGraph, Distributed Training, ROS2",
        achievements="Co-authored Sony Sensory Agent framework, 2024 Innovator of the Year Award",
        willing_to_refer=True,
        willing_to_mentor=True
    )

    alumni_profile2 = AlumniProfile(
        user_id=alumni_user2.id,
        graduation_year=2018,
        degree="B.Tech Computer Science",
        current_company="Google DeepMind",
        current_designation="Staff Research Scientist",
        industry="Artificial Intelligence",
        experience_years=8,
        location_country="United Kingdom",
        location_city="London",
        lat=51.5074,
        lng=-0.1278,
        skills="Multi-Agent Systems, Reinforcement Learning, JAX, Python, LLMs",
        achievements="Published NeurIPS/ICML keynote papers, Lead of DeepMind Academic Outreach",
        willing_to_refer=True,
        willing_to_mentor=True
    )

    alumni_profile3 = AlumniProfile(
        user_id=alumni_user3.id,
        graduation_year=2019,
        degree="B.Tech Mechanical Engineering",
        current_company="DroneFlow Inc.",
        current_designation="Founder & Chief Executive Officer",
        industry="Autonomous Robotics & Supply Chain",
        experience_years=7,
        location_country="United States",
        location_city="San Francisco",
        lat=37.7749,
        lng=-122.4194,
        skills="Startup Strategy, Venture Fundraising, Drone Avionics, System Architecture",
        achievements="Raised $4.2M Series A, 40+ Enterprise Logistics Customers",
        willing_to_refer=True,
        willing_to_mentor=True
    )

    faculty_profile = FacultyProfile(
        user_id=faculty_user.id,
        department="School of AI & Advanced Computing",
        designation="Professor & Director of Neural Systems Lab",
        research_interests="Agentic AI, Neural-Symbolic Reasoning, Ethical AI Governance",
        office_hours="Mon & Thu 14:00 - 17:00 JST",
        publications_count=48,
        open_for_collaboration=True
    )

    recruiter_profile = RecruiterProfile(
        user_id=recruiter_user.id,
        company_name="Rakuten Symphony",
        company_website="https://symphony.rakuten.com",
        industry="Cloud Infrastructure & AI Telecommunications",
        company_size="5,000+ employees",
        verified_partner=True,
        hiring_roles="AI Research Engineers, Senior Cloud Architects, Full Stack TypeScript Developers"
    )

    career_twin = CareerTwin(
        user_id=student_user.id,
        target_role="AI Research Engineer (Tokyo, Japan)",
        target_country="Japan",
        readiness_score=82,
        skills_possessed="Python, PyTorch, React, TypeScript, FastAPI, Machine Learning, SQL",
        skills_missing="ROS2, TensorRT, Japanese Business JLPT N2, Embedded CUDA",
        roadmap_steps_json=json.dumps([
            {"phase": "Phase 1: Foundation Gap", "title": "Embedded CUDA & TensorRT Model Acceleration", "status": "in_progress", "progress": 60},
            {"phase": "Phase 2: Robotics", "title": "ROS2 Navigation & Physical Sensor Pipeline", "status": "pending", "progress": 20},
            {"phase": "Phase 3: Language & Culture", "title": "Business Japanese JLPT N2 Technical Vocabulary", "status": "in_progress", "progress": 75},
            {"phase": "Phase 4: Capstone", "title": "Deploy Autonomous Agent on Edge Device with Sony Alum Review", "status": "pending", "progress": 0}
        ])
    )

    db.add_all([
        student_profile, alumni_profile1, alumni_profile2, alumni_profile3,
        faculty_profile, recruiter_profile, career_twin
    ])
    db.commit()

    # 3. GLOBAL CHAPTERS
    chapters = [
        GlobalChapter(
            name="Tokyo Innovation Chapter",
            country="Japan",
            city="Tokyo",
            continent="Asia",
            lat=35.6762,
            lng=139.6503,
            lead_alumni_name="Kenji Sato",
            member_count=148,
            description="Active regional powerhouse connecting MSGI alumni in robotics, generative AI, automotive and fintech across the Greater Tokyo Area.",
            banner_url="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600"
        ),
        GlobalChapter(
            name="London & European Hub",
            country="United Kingdom",
            city="London",
            continent="Europe",
            lat=51.5074,
            lng=-0.1278,
            lead_alumni_name="Dr. Maya Lin",
            member_count=94,
            description="Fostering deep-tech academic research partnerships, biotech crossovers, and venture capital engagement across the UK and Continental Europe.",
            banner_url="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600"
        ),
        GlobalChapter(
            name="Silicon Valley & West Coast Chapter",
            country="United States",
            city="San Francisco",
            continent="North America",
            lat=37.7749,
            lng=-122.4194,
            lead_alumni_name="Akira Tanaka",
            member_count=215,
            description="Premier entrepreneurship and tech hub supporting alumni founders, Y Combinator applicants, and engineering leaders in the Bay Area.",
            banner_url="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600"
        ),
        GlobalChapter(
            name="Singapore & ASEAN Gateway",
            country="Singapore",
            city="Singapore",
            continent="Asia",
            lat=1.3521,
            lng=103.8198,
            lead_alumni_name="Rachel Tan",
            member_count=120,
            description="Southeast Asian commercial, fin-tech, and logistics innovation bridge linking alumni across Singapore, Indonesia, and Malaysia.",
            banner_url="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600"
        ),
        GlobalChapter(
            name="Bengaluru High-Tech Chapter",
            country="India",
            city="Bengaluru",
            continent="Asia",
            lat=12.9716,
            lng=77.5946,
            lead_alumni_name="Rohan Varma",
            member_count=182,
            description="Dynamic engineering and product chapter powering next-generation SaaS, cloud platforms, and aerospace collaborations.",
            banner_url="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600"
        )
    ]
    db.add_all(chapters)
    db.commit()

    # 4. JOBS
    jobs = [
        Job(
            title="Senior AI Research Engineer (Physical Intelligence)",
            company="Sony AI",
            company_logo="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100",
            location="Tokyo, Japan (Hybrid)",
            work_type="hybrid",
            job_type="full-time",
            salary_range="¥9,500,000 - ¥14,000,000 / yr",
            description="Lead foundational research on neural-symbolic perception and reinforcement learning algorithms for next-generation robotic agents.",
            requirements="Python, PyTorch, FastAPI, Computer Vision, ROS2, Distributed Training",
            department_affinity="Computer Science & Engineering",
            recruiter_id=recruiter_user.id,
            is_active=True,
            views_count=182
        ),
        Job(
            title="Distributed Cloud & AI Platform Engineer",
            company="Rakuten Symphony",
            company_logo="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100",
            location="Tokyo, Japan (Onsite)",
            work_type="onsite",
            job_type="full-time",
            salary_range="¥8,000,000 - ¥11,500,000 / yr",
            description="Design high-throughput, low-latency microservices for telco edge cloud orchestration using Kubernetes and modern Python/Go stacks.",
            requirements="Python, Go, Kubernetes, Docker, Microservices, CI/CD, SQL",
            department_affinity="Information Technology",
            recruiter_id=recruiter_user.id,
            is_active=True,
            views_count=214
        ),
        Job(
            title="Autonomous Robotics Perception Intern",
            company="DroneFlow Inc.",
            company_logo="https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
            location="San Francisco, USA / Tokyo (Remote)",
            work_type="remote",
            job_type="internship",
            salary_range="$5,500 - $7,000 / month",
            description="Work directly alongside the founding team on sensor fusion, obstacle avoidance, and real-time inference on edge computing boards.",
            requirements="Python, C++, OpenCV, PyTorch, Git, Embedded Linux",
            department_affinity="Computer Science & Engineering",
            recruiter_id=alumni_user3.id,
            is_active=True,
            views_count=320
        ),
        Job(
            title="Multi-Agent Systems Research Fellow",
            company="DeepMind Partner Academic Lab",
            company_logo="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100",
            location="London, United Kingdom (Hybrid)",
            work_type="hybrid",
            job_type="full-time",
            salary_range="£65,000 - £85,000 / yr",
            description="Conduct cutting-edge exploration on cooperative game theory and emergent communication protocols in multi-agent LLM systems.",
            requirements="Python, JAX, PyTorch, Multi-Agent Systems, Game Theory",
            department_affinity="Computer Science & Engineering",
            recruiter_id=alumni_user2.id,
            is_active=True,
            views_count=295
        )
    ]
    db.add_all(jobs)
    db.commit()

    # 5. MENTORSHIP MATCHES
    mentorship1 = MentorshipMatch(
        mentor_id=alumni_user1.id,
        mentee_id=student_user.id,
        topic="Tokyo AI Careers & System Design Mentorship",
        goals="Review Japanese tech interview patterns, portfolio architecture, and Sony AI referral preparation.",
        status="active",
        sessions_completed=3,
        next_session="Thursday, 8:00 PM JST",
        mentor_rating=4.95
    )
    db.add(mentorship1)

    # 6. EVENTS
    events = [
        Event(
            title="MSGI Global Alumni Summit 2026: The Intelligence Frontier",
            event_type="conference",
            organizer_name="MSGI Global Alumni Directorate",
            organizer_id=admin_user.id,
            department="Institutional Wide",
            date_time="December 18, 2026 • 09:30 JST",
            location="MSGI Grand Auditorium & Global Live Stream",
            is_virtual=True,
            virtual_link="https://nexus.msgi.edu/summit-2026",
            capacity=800,
            registered_count=614,
            banner_url="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            description="Annual marquee institutional summit bringing together 800+ alumni leaders, venture capitalists, researchers and students across 30 countries."
        ),
        Event(
            title="Tokyo Tech Alumni & Student Mixer",
            event_type="networking",
            organizer_name="Tokyo Chapter Lead (Kenji Sato)",
            organizer_id=alumni_user1.id,
            department="School of Computing & Engineering",
            date_time="January 12, 2027 • 18:30 JST",
            location="Roppongi Hills Club, Tokyo",
            is_virtual=False,
            capacity=120,
            registered_count=98,
            banner_url="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
            description="Exclusive in-person evening networking mixer connecting current exchange students with senior engineering executives in Tokyo."
        ),
        Event(
            title="Agentic AI Architecture Masterclass",
            event_type="workshop",
            organizer_name="Prof. Elena Vance & Dr. Maya Lin",
            organizer_id=faculty_user.id,
            department="Artificial Intelligence Lab",
            date_time="December 22, 2026 • 15:00 JST",
            location="Virtual Interactive Lab",
            is_virtual=True,
            virtual_link="https://nexus.msgi.edu/workshop-agentic",
            capacity=300,
            registered_count=285,
            banner_url="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800",
            description="Deep-dive hands-on technical workshop on building multi-agent graph workflows, human-in-the-loop approvals, and verification pipelines."
        )
    ]
    db.add_all(events)
    db.commit()

    # 7. INNOVATION PROJECTS
    projects = [
        Project(
            title="Neural Nexus: Decentralized Institutional Knowledge Graph",
            abstract="Developing high-assurance vector indexing and semantic reasoning graphs across decades of institutional theses and alumni publications.",
            department="Computer Science & Engineering",
            lead_name="Prof. Elena Vance & Aryan Sen",
            lead_user_id=faculty_user.id,
            status="ongoing",
            required_skills="PyTorch, Graph Neural Networks, FastAPI, React",
            collaborators_count=5,
            github_url="https://github.com/msgi-nexus/neural-knowledge-graph"
        ),
        Project(
            title="Edge-Accelerated ROS2 Autonomous Fleet Navigation",
            abstract="Real-time multi-agent path planning under low-bandwidth constraints using quantized lightweight vision models.",
            department="Robotics & Mechanical Systems",
            lead_name="Akira Tanaka & Robotics Lab",
            lead_user_id=alumni_user3.id,
            status="ongoing",
            required_skills="ROS2, C++, CUDA, Python, Computer Vision",
            collaborators_count=4,
            github_url="https://github.com/msgi-nexus/edge-ros2-fleet"
        )
    ]
    db.add_all(projects)

    # 8. STARTUPS
    startups = [
        Startup(
            name="DroneFlow",
            tagline="Intelligent Aerial Logistics Infrastructure",
            founder_name="Akira Tanaka (Class of 2019)",
            founder_id=alumni_user3.id,
            industry="Autonomous Robotics & Supply Chain",
            stage="Series A",
            website="https://droneflow.io",
            funding_raised="$4,200,000",
            hiring_status="Hiring Interns & Full-Time Engineers",
            description="Developing autonomous hardware and software routing networks for rapid emergency and medical payload logistics across rugged terrains.",
            logo_url="https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=200"
        ),
        Startup(
            name="CognitiveSense AI",
            tagline="Enterprise Multi-Agent Decision Systems",
            founder_name="Dr. Maya Lin & Class of 2020 Founders",
            founder_id=alumni_user2.id,
            industry="Enterprise Software & AI",
            stage="Seed",
            website="https://cognitivesense.ai",
            funding_raised="$1,850,000",
            hiring_status="Hiring Senior Backend & ML Engineers",
            description="Next-generation orchestration infrastructure enabling mission-critical enterprise workflows with verifiable safety guarantees.",
            logo_url="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200"
        )
    ]
    db.add_all(startups)

    # 9. COURSES
    courses = [
        Course(
            title="Production Agentic AI Architecture & LangGraph",
            instructor_name="Dr. Maya Lin & Kenji Sato",
            category="Artificial Intelligence",
            level="Advanced",
            duration_hours=24,
            modules_count=8,
            enrolled_count=512,
            rating=4.96,
            thumbnail_url="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600",
            description="Master the engineering fundamentals of multi-agent orchestration, state graphs, tool registries, checkpointing, and human-in-the-loop safety."
        ),
        Course(
            title="Japanese Tech Industry: Professional Communication & Interviewing",
            instructor_name="Kenji Sato & Tokyo Alumni Guild",
            category="Career & Language",
            level="Intermediate",
            duration_hours=16,
            modules_count=6,
            enrolled_count=340,
            rating=4.91,
            thumbnail_url="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
            description="Practical preparation for engineering interviews, corporate etiquette (Keigo essentials), and resume localization for Tokyo tech giants."
        ),
        Course(
            title="Modern Distributed Cloud with FastAPI & Kubernetes",
            instructor_name="Hiroshi Takahashi & Rakuten Engineers",
            category="Cloud & DevOps",
            level="Intermediate",
            duration_hours=20,
            modules_count=7,
            enrolled_count=428,
            rating=4.88,
            thumbnail_url="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
            description="Learn how to architect, test, deploy, and scale microservices with production-grade monitoring, CI/CD, and asynchronous queues."
        )
    ]
    db.add_all(courses)

    # 10. COMMUNITIES
    communities = [
        Community(
            name="Tokyo Tech Pioneers",
            slug="tokyo-tech-pioneers",
            category="department",
            description="Connecting MSGI students and alumni active in Tokyo's thriving robotics, artificial intelligence, and startup ecosystems.",
            member_count=214,
            cover_image="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600"
        ),
        Community(
            name="MSGI Agentic AI & Robotics Guild",
            slug="agentic-ai-guild",
            category="technical",
            description="Research forum and code sharing circle dedicated to LLM multi-agent architectures, perception algorithms, and autonomous robotics.",
            member_count=389,
            cover_image="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600"
        ),
        Community(
            name="Class of 2026 Career Launchpad",
            slug="class-of-2026",
            category="batch",
            description="Official peer cohort community for graduating students sharing interview experiences, referral openings, and career advice.",
            member_count=460,
            cover_image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600"
        )
    ]
    db.add_all(communities)
    db.commit()

    # Community Post
    tokyo_community = db.query(Community).filter(Community.slug == "tokyo-tech-pioneers").first()
    post = CommunityPost(
        community_id=tokyo_community.id,
        author_id=alumni_user1.id,
        author_name="Kenji Sato",
        title="Guide: Navigating the 2027 Tokyo AI Hiring Season as an MSGI Graduate",
        content="Welcome to all exchange and graduating students! Over the past 3 years at Sony AI, we have hired multiple MSGI graduates. Here are the top 3 capabilities Japanese tech leads look for: 1. Practical GitHub repositories showing end-to-end deployment. 2. Clean system design fundamentals over buzzword memorization. 3. Willingness to engage in cross-cultural communication. Feel free to connect or ask questions below!",
        tags="Tokyo, Careers, AI, Mentorship",
        likes_count=67,
        comments_count=12
    )
    db.add(post)

    # 11. SOCIAL IMPACT CAMPAIGNS
    campaigns = [
        DonationCampaign(
            title="Global Student Opportunity & Excellence Scholarship Fund",
            category="Scholarship Endowment",
            target_amount=15000000.0,
            raised_amount=11420000.0,
            currency="JPY",
            donors_count=248,
            description="Endowed alumni fund providing merit and financial-need scholarships for students undertaking international research and global internships.",
            banner_url="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600",
            is_active=True
        ),
        DonationCampaign(
            title="NextGen Robotics & Autonomous Systems Lab Expansion",
            category="Campus Infrastructure",
            target_amount=25000000.0,
            raised_amount=18900000.0,
            currency="JPY",
            donors_count=132,
            description="Funding state-of-the-art GPU clusters, robotic manipulators, and simulation workstations for student-led innovation teams.",
            banner_url="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600",
            is_active=True
        )
    ]
    db.add_all(campaigns)

    # 12. INSTITUTIONAL DOCUMENTS (FOR PERMISSION-AWARE RAG)
    docs = [
        InstitutionalDocument(
            title="MSGI Global Career Mobility & International Internship Regulations 2026",
            category="policy",
            access_level="public",
            summary="Official institutional framework governing international corporate internships, credit transfers, visa sponsor validations, and alumni referral ethics.",
            full_content="""MSGI INSTITUTIONAL POLICY: GLOBAL CAREER MOBILITY & INTERNSHIP PROTOCOL (REVISED 2026)
1. Eligibility: Students entering their penultimate or final academic year with minimum CGPA of 3.2 are eligible for accredited international internships.
2. Verified Alumni Referrals: All alumni referral requests must be transacted through the verified MSGI NEXUS platform to ensure student data protection and ethical placement standards.
3. Tokyo & Asia-Pacific Mobility Framework: Students accepting placements in Japan are supported by the MSGI Tokyo Alumni Chapter, which provides pre-arrival orientation, housing advisory, and bilingual peer mentorship.
4. Academic Credit Transfer: Full-time corporate internships extending beyond 12 weeks qualify for 6 academic elective credits upon formal submission of the employer evaluation report and technical portfolio defense.
5. Code of Conduct: Students represent MSGI globally. Any breach of corporate confidentiality, intellectual property laws, or host nation regulations will result in disciplinary committee review.""",
            author="Office of Academic Affairs & Global Mobility"
        ),
        InstitutionalDocument(
            title="MSGI Institutional Accreditation & Strategic Excellence Report 2025-2026",
            category="accreditation",
            access_level="internal",
            summary="Comprehensive institutional performance metrics, graduate placement statistics, alumni giving indices, and research citations for ABET and international accreditation.",
            full_content="""MSGI INSTITUTIONAL ACCREDITATION & QUALITY METRICS (2025-2026)
1. Placement Statistics: 94.6% of graduating engineering and science cohorts secured placement or postgraduate admission within 6 months of graduation.
2. Global Alumni Density: Over 14,200 verified alumni across 52 nations. Key metropolitan clusters include Tokyo (1,450+), San Francisco (2,100+), London (980+), and Bengaluru (1,850+).
3. Faculty Research Impact: The School of AI & Advanced Computing published 142 peer-reviewed papers in Q1 journals and top conferences (NeurIPS, ICML, CVPR, IEEE Transactions).
4. Philanthropic Endowment: Alumni giving reached JPY 145 Million in FY 2025, directly funding 84 full-tuition student scholarships and 6 collaborative research labs.""",
            author="Board of Institutional Governors"
        ),
        InstitutionalDocument(
            title="Intellectual Property & Student Startup Incubation Charter",
            category="report",
            access_level="public",
            summary="Guidelines regarding patent rights, university equity models, and venture acceleration support for student-founded and alumni-backed enterprises.",
            full_content="""MSGI STARTUP INCUBATION & IP FRAMEWORK
1. Student Ownership: MSGI guarantees that all intellectual property conceived and developed independently by students during extracurricular projects or hackathons remains 100% student-owned.
2. Incubation Services: Student and alumni founders gain zero-equity access to campus lab facilities, GPU compute credits, and legal advisory via the MSGI Innovation Hub.
3. Angel Network Syndicate: The MSGI Global Alumni Angel Network co-invests alongside institutional seed funds in approved campus ventures, offering check sizes ranging from $50,000 to $250,000.""",
            author="Office of Technology Transfer & Incubation"
        )
    ]
    db.add_all(docs)

    # Notifications
    notifications = [
        Notification(
            user_id=student_user.id,
            title="Welcome to MSGI NEXUS",
            message="Your student profile is active. Explore Career Twin and connect with Tokyo Alumni Chapter.",
            type="system",
            link="/career"
        ),
        Notification(
            user_id=student_user.id,
            title="Mentorship Session Confirmed",
            message="Kenji Sato confirmed your upcoming Tokyo AI Career Pathway session.",
            type="mentorship",
            link="/mentorship"
        )
    ]
    db.add_all(notifications)

    db.commit()
    print("Database successfully seeded with realistic enterprise data across all 12 modules!")
    db.close()

if __name__ == "__main__":
    seed_database()
