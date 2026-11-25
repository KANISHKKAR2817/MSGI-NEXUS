import sqlite3
import json
import datetime
from backend.app.database import engine, SessionLocal, Base
from backend.app.models.all_models import (
    User, Course, CourseEnrollment, Community, CommunityMembership,
    CommunityPost, PostComment, PostLike, DonationCampaign, Donation
)

def migrate_and_seed():
    print("Migrating Modules 09, 10, 11 schemas...")
    conn = sqlite3.connect("msgi_nexus.db")
    cursor = conn.cursor()
    
    # 1. Update courses table
    cursor.execute("PRAGMA table_info(courses)")
    course_cols = {row[1] for row in cursor.fetchall()}
    if "syllabus_json" not in course_cols:
        cursor.execute("ALTER TABLE courses ADD COLUMN syllabus_json TEXT DEFAULT '[]'")
    if "certification_name" not in course_cols:
        cursor.execute("ALTER TABLE courses ADD COLUMN certification_name VARCHAR(150) DEFAULT 'MSGI Accredited Masterclass Certificate'")
    if "prerequisites" not in course_cols:
        cursor.execute("ALTER TABLE courses ADD COLUMN prerequisites VARCHAR(255) DEFAULT 'Python, Linear Algebra'")
        
    # 2. Update donation_campaigns table
    cursor.execute("PRAGMA table_info(donation_campaigns)")
    camp_cols = {row[1] for row in cursor.fetchall()}
    if "beneficiary_type" not in camp_cols:
        cursor.execute("ALTER TABLE donation_campaigns ADD COLUMN beneficiary_type VARCHAR(100) DEFAULT 'Student Scholarship'")
    if "impact_stat" not in camp_cols:
        cursor.execute("ALTER TABLE donation_campaigns ADD COLUMN impact_stat VARCHAR(150) DEFAULT 'Directly supports 12 full-tuition students'")
        
    conn.commit()
    conn.close()
    
    Base.metadata.create_all(bind=engine)
    print("Tables verified successfully.")
    
    db = SessionLocal()
    try:
        faculty = db.query(User).filter(User.role == "faculty").first()
        alumni = db.query(User).filter(User.role == "alumni").first()
        student = db.query(User).filter(User.role == "student").first()
        
        faculty_id = faculty.id if faculty else None
        alumni_id = alumni.id if alumni else None
        student_id = student.id if student else None
        
        # -------------------------------------------------------------
        # MODULE 09: SEED COURSES
        # -------------------------------------------------------------
        db.query(CourseEnrollment).delete()
        db.query(Course).delete()
        db.commit()
        
        courses_data = [
            {
                "title": "Production Agentic AI Architecture & LangGraph",
                "instructor_name": "Dr. Maya Lin & Kenji Sato (Sony AI Fellow)",
                "category": "Artificial Intelligence",
                "level": "Advanced",
                "duration_hours": 24,
                "modules_count": 8,
                "enrolled_count": 680,
                "rating": 4.96,
                "thumbnail_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
                "description": "Design high-assurance stateful multi-agent systems, cyclic DAG execution graphs, self-healing tool pipelines, and production observability.",
                "certification_name": "MSGI Certified Autonomous Agent Architect",
                "prerequisites": "Python 3.11+, AsyncIO, PyTorch Basics, Docker",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "Stateful Agent Graphs & Cycles", "duration": "3 Hours"},
                    {"module": 2, "title": "Tool Calling & Deterministic Validation", "duration": "4 Hours"},
                    {"module": 3, "title": "Human-in-the-Loop Approval Workflows", "duration": "3 Hours"},
                    {"module": 4, "title": "Memory, Checkpointing & Semantic Search", "duration": "4 Hours"},
                    {"module": 5, "title": "Production Deployment on Kubernetes", "duration": "4 Hours"},
                    {"module": 6, "title": "Capstone: Institutional Agent Swarm", "duration": "6 Hours"}
                ])
            },
            {
                "title": "ROS2 Navigation & Embedded CUDA Kernel Acceleration",
                "instructor_name": "Akira Tanaka (DroneFlow Founder)",
                "category": "Robotics & Hardware",
                "level": "Advanced",
                "duration_hours": 20,
                "modules_count": 6,
                "enrolled_count": 520,
                "rating": 4.92,
                "thumbnail_url": "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600",
                "description": "Hands-on real-time autonomous robotics: TensorRT quantization, LiDAR SLAM, low-latency obstacle negotiation, and Jetson Orin tuning.",
                "certification_name": "Certified Robotics Embedded Specialist",
                "prerequisites": "Modern C++, ROS2 Humble, CUDA Fundamentals",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "ROS2 Humble Architecture & DDS Tuning", "duration": "3 Hours"},
                    {"module": 2, "title": "Point Cloud SLAM & Sensor Calibration", "duration": "4 Hours"},
                    {"module": 3, "title": "Custom CUDA Kernels for PointPillars", "duration": "4 Hours"},
                    {"module": 4, "title": "TensorRT Model Quantization (INT8/FP16)", "duration": "4 Hours"},
                    {"module": 5, "title": "Hardware Capstone: Autonomous Rover Lap", "duration": "5 Hours"}
                ])
            },
            {
                "title": "Post-Quantum Cryptography & Zero-Knowledge Circuits",
                "instructor_name": "Dr. Vikram Rao & CipherLedger Labs",
                "category": "Cybersecurity",
                "level": "Intermediate",
                "duration_hours": 18,
                "modules_count": 6,
                "enrolled_count": 410,
                "rating": 4.89,
                "thumbnail_url": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600",
                "description": "Learn lattice-based NIST post-quantum cryptographic standards, ZK-SNARK circuit construction in Circom, and verifiable credential verification.",
                "certification_name": "Post-Quantum Security Professional",
                "prerequisites": "Abstract Algebra, Discrete Math, Rust or C++",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "Quantum Threat Model & Shor's Algorithm", "duration": "2.5 Hours"},
                    {"module": 2, "title": "CRYSTALS-Kyber Key Encapsulation", "duration": "3 Hours"},
                    {"module": 3, "title": "CRYSTALS-Dilithium Digital Signatures", "duration": "3 Hours"},
                    {"module": 4, "title": "ZK-SNARKs & R1CS Constraint Systems", "duration": "4 Hours"},
                    {"module": 5, "title": "Verifiable Identity Capstone", "duration": "5.5 Hours"}
                ])
            },
            {
                "title": "Early Oncology Diagnostic Biomarkers & Clinical ML",
                "instructor_name": "Dr. Sanjay Verma & Prof. Ananya Iyer",
                "category": "Biotechnology",
                "level": "Intermediate",
                "duration_hours": 16,
                "modules_count": 5,
                "enrolled_count": 340,
                "rating": 4.94,
                "thumbnail_url": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
                "description": "Applied bioinformatics and genomic sequence modeling for early cancer detection, clinical trials dataset validation, and microfluidic integration.",
                "certification_name": "Clinical Health AI Specialist",
                "prerequisites": "Python, Biopython, Scikit-Learn, Biology 101",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "Clinical Genomics & High-Throughput Assays", "duration": "3 Hours"},
                    {"module": 2, "title": "Transformer Encoders for DNA/RNA Sequences", "duration": "4 Hours"},
                    {"module": 3, "title": "FDA Software as a Medical Device (SaMD)", "duration": "3 Hours"},
                    {"module": 4, "title": "Predictive Diagnostic Model Capstone", "duration": "6 Hours"}
                ])
            },
            {
                "title": "Smart EV Powertrain Telemetry & Battery Management",
                "instructor_name": "Aditya Nambiar (VoltGrid Mobility)",
                "category": "Clean Energy",
                "level": "Beginner",
                "duration_hours": 14,
                "modules_count": 5,
                "enrolled_count": 480,
                "rating": 4.88,
                "thumbnail_url": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600",
                "description": "Understand lithium-ion battery chemistry, CAN bus telemetry logging, state-of-charge Kalman filtering, and solar microgrid load balancing.",
                "certification_name": "EV Mobility & Telemetry Engineer",
                "prerequisites": "Basic Circuit Theory, Embedded C or Python",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "Battery Chemistry, Thermal Runaway & Safety", "duration": "2.5 Hours"},
                    {"module": 2, "title": "CAN Bus Protocols & Real-Time Sensors", "duration": "3 Hours"},
                    {"module": 3, "title": "Kalman Filtering for SoC / SoH Estimation", "duration": "3.5 Hours"},
                    {"module": 4, "title": "Automated Swapping Station Design", "duration": "5 Hours"}
                ])
            },
            {
                "title": "Global Japanese Business & Technical JLPT Preparation",
                "instructor_name": "Kenji Sato & Tokyo Chapter Guild",
                "category": "Global Careers",
                "level": "Beginner",
                "duration_hours": 30,
                "modules_count": 10,
                "enrolled_count": 890,
                "rating": 4.97,
                "thumbnail_url": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600",
                "description": "Specialized curriculum designed for MSGI engineering graduates preparing for software and robotics careers in Tokyo: Keigo, technical interviews, and culture.",
                "certification_name": "MSGI Global Tokyo Business Readiness",
                "prerequisites": "None (Beginner Friendly)",
                "syllabus_json": json.dumps([
                    {"module": 1, "title": "Japanese Engineering Phonetics & Hiragana", "duration": "3 Hours"},
                    {"module": 2, "title": "IT & Tech Vocabulary: Cloud, AI, Firmware", "duration": "4 Hours"},
                    {"module": 3, "title": "Business Email Etiquette & Ringi Systems", "duration": "3 Hours"},
                    {"module": 4, "title": "Simulated Sony & Rakuten Tech Interviews", "duration": "6 Hours"}
                ])
            }
        ]
        
        created_courses = []
        for c in courses_data:
            course = Course(**c)
            db.add(course)
            created_courses.append(course)
        db.commit()
        
        # Seed 1 enrollment for current student
        if student and created_courses:
            enr = CourseEnrollment(
                course_id=created_courses[0].id,
                user_id=student.id,
                progress_percentage=45,
                status="in_progress"
            )
            db.add(enr)
            db.commit()
            
        print(f"Created {len(created_courses)} masterclasses.")
        
        # -------------------------------------------------------------
        # MODULE 10: SEED COMMUNITIES & POSTS
        # -------------------------------------------------------------
        db.query(PostComment).delete()
        db.query(PostLike).delete()
        db.query(CommunityPost).delete()
        db.query(CommunityMembership).delete()
        db.query(Community).delete()
        db.commit()
        
        communities_data = [
            {
                "name": "Tokyo Tech Pioneers",
                "slug": "tokyo-tech-pioneers",
                "category": "Regional Alumni",
                "description": "Alumni engineers, researchers, and venture founders living and working in the Greater Tokyo area (Sony, Rakuten, Mercari, Preferred Networks).",
                "member_count": 420,
                "cover_image": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800",
                "is_official": True,
                "is_private": False,
                "rules": "Be constructive, share open roles, respect cultural etiquette."
            },
            {
                "name": "AI & Deep Learning Guild",
                "slug": "ai-deep-learning-guild",
                "category": "Technical Interest",
                "description": "Interdisciplinary faculty, alumni researchers, and students discussing PyTorch, LLM agents, GNNs, and research papers from NeurIPS, ICML, and CVPR.",
                "member_count": 890,
                "cover_image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
                "is_official": True,
                "is_private": False,
                "rules": "Cite sources, share benchmark code, encourage peer review."
            },
            {
                "name": "Founders & Venture Builders",
                "slug": "founders-venture-builders",
                "category": "Entrepreneurship",
                "description": "Active student and alumni founders sharing pitch deck teardowns, YC/Techstars application tips, seed funding updates, and early-stage hiring.",
                "member_count": 560,
                "cover_image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
                "is_official": True,
                "is_private": False,
                "rules": "No unsolicited spam, support fellow founders, confidentiality on unreleased decks."
            },
            {
                "name": "Placement & Career Masterclass",
                "slug": "placement-career-masterclass",
                "category": "Career Development",
                "description": "Alumni mentors sharing interview question debriefs, resume templates, system design breakdowns, and referral opportunities for campus placements.",
                "member_count": 1250,
                "cover_image": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
                "is_official": True,
                "is_private": False,
                "rules": "Tag company name and batch in referral posts."
            },
            {
                "name": "Women in STEM & Leadership",
                "slug": "women-in-stem-leadership",
                "category": "Diversity & Leadership",
                "description": "Connecting women engineering students, alumni executives, and faculty researchers for technical mentorship, leadership panels, and research fellowships.",
                "member_count": 380,
                "cover_image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
                "is_official": True,
                "is_private": False,
                "rules": "Supportive and inclusive environment."
            }
        ]
        
        created_comms = []
        for c in communities_data:
            comm = Community(**c)
            db.add(comm)
            created_comms.append(comm)
        db.commit()
        for comm in created_comms:
            db.refresh(comm)
            
        # Seed posts
        p1 = CommunityPost(
            community_id=created_comms[0].id,
            author_id=alumni_id or student_id,
            author_name="Kenji Sato (Class of 2018)",
            title="Tokyo Robotics & AI Hiring Trends for 2026 Graduates",
            content="We are seeing a surging demand across Kanto-region tech hubs for engineers proficient in ROS2, embedded CUDA, and basic business Japanese. For seniors preparing for Sony, Rakuten, or Woven by Toyota: make sure your GitHub showcases real hardware or simulator demos.",
            tags="Tokyo, Career, Robotics, Japan",
            likes_count=48,
            comments_count=12
        )
        p2 = CommunityPost(
            community_id=created_comms[1].id,
            author_id=faculty_id or student_id,
            author_name="Dr. Maya Lin & Research Council",
            title="Institutional Knowledge Graph Vector Store Now Open for Student Experiments",
            content="Our Module 07 Neural Nexus team has released the first public beta of the high-assurance institutional RAG API. Students working on final year projects can query 25 years of MSEC theses via pgvector. Let us know your feedback on latency!",
            tags="Research, PyTorch, VectorDB, MSEC",
            likes_count=64,
            comments_count=18
        )
        p3 = CommunityPost(
            community_id=created_comms[2].id,
            author_id=alumni_id or student_id,
            author_name="Akira Tanaka (DroneFlow)",
            title="Lessons from Raising our $4.2M Series A from Tokyo & Bay Area Angels",
            content="Early-stage technical founders often obsess over pitch deck aesthetics instead of unit economics and pilot customer retention. In deep tech, one working hardware video or verifiable benchmark is worth 50 slides. Happy to review student decks this weekend.",
            tags="Founders, Series A, Venture, Hardware",
            likes_count=92,
            comments_count=24
        )
        db.add_all([p1, p2, p3])
        db.commit()
        print(f"Created {len(created_comms)} communities and rich posts.")
        
        # -------------------------------------------------------------
        # MODULE 11: SEED CAMPAIGNS & DONATIONS
        # -------------------------------------------------------------
        db.query(Donation).delete()
        db.query(DonationCampaign).delete()
        db.commit()
        
        campaigns_data = [
            {
                "title": "Global Scholars Hardship & Conference Travel Endowment",
                "category": "Student Scholarships",
                "target_amount": 5000000,
                "raised_amount": 4200000,
                "currency": "INR",
                "donors_count": 184,
                "beneficiary_type": "Student Merit & Hardship Grants",
                "impact_stat": "Funded 28 students presenting research in Tokyo, Vienna & San Francisco",
                "description": "Providing travel grants, registration stipends, and emergency semester support for underprivileged engineering students representing MSGI at premier global conferences.",
                "banner_url": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
                "is_active": True
            },
            {
                "title": "Dr. APJ Abdul Kalam Innovation Prototyping Laboratory",
                "category": "Campus Infrastructure",
                "target_amount": 8000000,
                "raised_amount": 6850000,
                "currency": "INR",
                "donors_count": 242,
                "beneficiary_type": "Interdisciplinary Research Labs",
                "impact_stat": "Installed 8 Industrial 3D Printers, 12 Jetson Orin Stations & PCB Milling Machine",
                "description": "Equipping on-campus multidisciplinary makerspaces with advanced prototyping equipment, GPU development clusters, and safety gear accessible 24/7 to all student teams.",
                "banner_url": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800",
                "is_active": True
            },
            {
                "title": "Women in Deep Tech Fellowship & Merit Tuition Grant",
                "category": "Diversity & Inclusion",
                "target_amount": 3500000,
                "raised_amount": 3100000,
                "currency": "INR",
                "donors_count": 128,
                "beneficiary_type": "Full-Tuition & Laptop Fellowships",
                "impact_stat": "Granted 14 full-tuition scholarships to first-generation women engineers",
                "description": "Full 4-year tuition scholarships, enterprise laptops, and guaranteed executive alumni mentorship for high-merit female students pursuing AI, Robotics, and Semiconductor degrees.",
                "banner_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
                "is_active": True
            },
            {
                "title": "Rural STEM Outreach & School Robotics Kits Initiative",
                "category": "Social Impact",
                "target_amount": 2000000,
                "raised_amount": 1650000,
                "currency": "INR",
                "donors_count": 96,
                "beneficiary_type": "Public School Children Across Tamil Nadu",
                "impact_stat": "Distributed 2,400 Arduino STEM kits to 45 rural government schools",
                "description": "MSGI student volunteers travel to rural high schools to teach fundamental coding, electronics, and drone mechanics using custom Arduino and Raspberry Pi hardware kits.",
                "banner_url": "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
                "is_active": True
            },
            {
                "title": "Clean Energy Campus Microgrid & Solar PV Expansion",
                "category": "Green Campus",
                "target_amount": 4000000,
                "raised_amount": 2750000,
                "currency": "INR",
                "donors_count": 82,
                "beneficiary_type": "Institutional Net-Zero Operations",
                "impact_stat": "Offsetting 380 Tons of CO2 annually across MSEC academic blocks",
                "description": "Accelerating campus decarbonization through rooftop photovoltaic solar panels, battery energy storage systems, and real-time smart IoT power distribution.",
                "banner_url": "https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800",
                "is_active": True
            }
        ]
        
        created_camps = []
        for c in campaigns_data:
            camp = DonationCampaign(**c)
            db.add(camp)
            created_camps.append(camp)
        db.commit()
        for camp in created_camps:
            db.refresh(camp)
            
        # Seed sample donations
        don1 = Donation(
            campaign_id=created_camps[0].id,
            donor_id=alumni_id,
            donor_name="Kenji Sato (Class of 2018)",
            amount=150000,
            currency="INR",
            is_anonymous=False,
            payment_status="completed",
            transaction_ref="TXN-NEXUS-7A8B9C0D"
        )
        don2 = Donation(
            campaign_id=created_camps[1].id,
            donor_id=alumni_id,
            donor_name="Dr. Maya Lin & Sony AI Alumni Guild",
            amount=500000,
            currency="INR",
            is_anonymous=False,
            payment_status="completed",
            transaction_ref="TXN-NEXUS-2E3F4G5H"
        )
        db.add_all([don1, don2])
        db.commit()
        print(f"Created {len(created_camps)} campaigns and sample donations.")
        
    finally:
        db.close()

if __name__ == "__main__":
    migrate_and_seed()
