import sqlite3
import datetime
from backend.app.database import engine, SessionLocal, Base
from backend.app.models.all_models import (
    User, Startup, StartupInquiry
)

def migrate_and_seed_m08():
    print("Migrating Module 08 tables and schema...")
    
    # 1. Inspect existing columns in startups table
    conn = sqlite3.connect("msgi_nexus.db")
    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(startups)")
    existing_cols = {row[1] for row in cursor.fetchall()}
    
    new_columns = [
        ("co_founders", "VARCHAR(200) DEFAULT ''"),
        ("batch_year", "VARCHAR(50) DEFAULT 'Class of 2019'"),
        ("valuation", "VARCHAR(50) DEFAULT '$10M USD'"),
        ("open_roles", "TEXT DEFAULT ''"),
        ("incubation_status", "VARCHAR(150) DEFAULT 'MSGI TBI Fellow'"),
        ("headquarters", "VARCHAR(150) DEFAULT 'Bangalore & Tokyo'"),
        ("team_size", "INTEGER DEFAULT 8"),
        ("upvotes_count", "INTEGER DEFAULT 12"),
    ]
    
    for col_name, col_def in new_columns:
        if col_name not in existing_cols:
            print(f"Adding column '{col_name}' to 'startups' table...")
            cursor.execute(f"ALTER TABLE startups ADD COLUMN {col_name} {col_def}")
            
    conn.commit()
    conn.close()
    
    # 2. Create startup_inquiries table if not present
    Base.metadata.create_all(bind=engine)
    print("Tables verified/created successfully.")
    
    # 3. Seed / enrich startups
    db = SessionLocal()
    try:
        faculty = db.query(User).filter(User.role == "faculty").first()
        alumni = db.query(User).filter(User.role == "alumni").first()
        student = db.query(User).filter(User.role == "student").first()
        
        alumni_id = alumni.id if alumni else None
        student_id = student.id if student else None
        
        # Clear existing startups and inquiries
        db.query(StartupInquiry).delete()
        db.query(Startup).delete()
        db.commit()
        
        startups_data = [
            {
                "name": "DroneFlow",
                "tagline": "Intelligent Aerial Logistics Infrastructure",
                "founder_name": "Akira Tanaka (Class of 2019)",
                "founder_id": alumni_id,
                "co_founders": "Kenta Mori (COO, Class of '18), Dr. Rajesh K. (Technical Advisor)",
                "batch_year": "Class of 2019",
                "industry": "Autonomous Robotics & Supply Chain",
                "stage": "Series A",
                "website": "https://droneflow.io",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/droneflow_series_a.pdf",
                "funding_raised": "$4,200,000",
                "valuation": "$26,000,000",
                "hiring_status": "Actively Hiring (3 Roles)",
                "open_roles": "Founding ROS2 Robotics Engineer, Vision Perception Lead, Full Stack Next.js Intern",
                "incubation_status": "MSGI Technology Business Incubator (TBI) Fellow & Techstars Tokyo Alum",
                "headquarters": "Tokyo, Japan & Bangalore, India",
                "team_size": 18,
                "upvotes_count": 84,
                "description": "Developing autonomous hardware and AI edge routing networks for rapid emergency and medical payload logistics across rugged terrains in East Asia and South Asia.",
                "logo_url": "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=200"
            },
            {
                "name": "CognitiveSense AI",
                "tagline": "Enterprise Multi-Agent Decision & Compliance Systems",
                "founder_name": "Dr. Maya Lin & Class of 2020 Founders",
                "founder_id": alumni_id,
                "co_founders": "Aryan Sen (Visiting Researcher), Vikram Rao (Security Lead)",
                "batch_year": "Class of 2020",
                "industry": "Enterprise Software & AI",
                "stage": "Seed",
                "website": "https://cognitivesense.ai",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/cognitivesense_seed.pdf",
                "funding_raised": "$1,850,000",
                "valuation": "$12,000,000",
                "hiring_status": "Actively Hiring (2 Roles)",
                "open_roles": "Senior Distributed Systems Engineer, AI Safety & Verification Researcher",
                "incubation_status": "Y Combinator W24 & MSGI Global Venture Network",
                "headquarters": "San Francisco, USA & Bangalore, India",
                "team_size": 11,
                "upvotes_count": 67,
                "description": "Next-generation orchestration infrastructure enabling mission-critical enterprise workflows with mathematical verifiability and ISO compliance guarantees.",
                "logo_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200"
            },
            {
                "name": "QuantHealth Technologies",
                "tagline": "AI-Powered Early Oncology Biomarker Detection",
                "founder_name": "Dr. Sanjay Verma (Class of 2018)",
                "founder_id": alumni_id,
                "co_founders": "Kavya Murthy (BME '25, Embedded Lead), Prof. Ananya Iyer",
                "batch_year": "Class of 2018",
                "industry": "HealthTech & Diagnostics",
                "stage": "Seed",
                "website": "https://quanthealth.bio",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/quanthealth.pdf",
                "funding_raised": "₹3,50,00,000",
                "valuation": "₹28,00,00,000",
                "hiring_status": "Actively Hiring (2 Roles)",
                "open_roles": "Bioinformatics Research Scientist, Medical Imaging ML Engineer",
                "incubation_status": "MSGI TBI Bio-Incubator & BIRAC BIG Grantee",
                "headquarters": "Chennai, India",
                "team_size": 9,
                "upvotes_count": 56,
                "description": "Deploying multi-modal generative neural networks and microfluidic sensors to screen clinical blood assays for stage-I oncological micro-vesicles in under 15 minutes.",
                "logo_url": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200"
            },
            {
                "name": "VoltGrid Mobility",
                "tagline": "Next-Gen 2-Wheeler Fleet Swapping & BMS Telemetry",
                "founder_name": "Aditya Nambiar & Karthik S. (Class of 2022)",
                "founder_id": alumni_id,
                "co_founders": "Rahul Nair (Class of '22, Firmware Head)",
                "batch_year": "Class of 2022",
                "industry": "CleanTech & EV",
                "stage": "Pre-Seed",
                "website": "https://voltgridmobility.com",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/voltgrid.pdf",
                "funding_raised": "₹1,20,00,000",
                "valuation": "₹10,00,00,000",
                "hiring_status": "Founding Engineer Needed",
                "open_roles": "Lead Firmware Architect (CAN/BMS), React Native Mobile Dev",
                "incubation_status": "MSGI Clean Energy Catalyst Grant & NIDHI Prayas",
                "headquarters": "Bangalore & Chennai, India",
                "team_size": 7,
                "upvotes_count": 43,
                "description": "Smart automated battery swapping stations with real-time state-of-health (SoH) cloud diagnostics for commercial delivery fleets across Tier 1 metros.",
                "logo_url": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=200"
            },
            {
                "name": "CipherLedger",
                "tagline": "Post-Quantum ZK Institutional Asset Ledger",
                "founder_name": "Kenji Sato & Class of 2020 Founders",
                "founder_id": alumni_id,
                "co_founders": "Deepak Sharma (IT '26, Cryptography Intern)",
                "batch_year": "Class of 2020",
                "industry": "FinTech & Web3",
                "stage": "Seed",
                "website": "https://cipherledger.io",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/cipherledger.pdf",
                "funding_raised": "$2,100,000",
                "valuation": "$16,50,000",
                "hiring_status": "Actively Hiring (3 Roles)",
                "open_roles": "Rust Core Cryptography Dev, Zero-Knowledge Circuit Engineer",
                "incubation_status": "Singapore FinTech Guild & MSGI Global Venture Hub",
                "headquarters": "Singapore & Tokyo, Japan",
                "team_size": 12,
                "upvotes_count": 71,
                "description": "Lattice-based post-quantum cryptography layer protecting cross-border institutional clearance, programmable escrow, and verifiable credentials against quantum decryption.",
                "logo_url": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200"
            },
            {
                "name": "AgroSwarm Robotics",
                "tagline": "Autonomous Centimeter-Accurate Agricultural Drones",
                "founder_name": "Siddharth Rao & Aryan Sen (Class of 2025/2026)",
                "founder_id": student_id,
                "co_founders": "Harish V. (Mech '26), Meenakshi S. (Faculty Advisor)",
                "batch_year": "Senior Cohort 2025",
                "industry": "Autonomous Robotics & AgriTech",
                "stage": "MSGI Incubation",
                "website": "https://agroswarm.msgi.edu",
                "pitch_deck_url": "https://storage.msgi.nexus/decks/agroswarm.pdf",
                "funding_raised": "₹50,00,000",
                "valuation": "₹5,00,00,000",
                "hiring_status": "Hiring Interns & Co-Founders",
                "open_roles": "Computer Vision Intern, Flight Dynamics Firmware Specialist",
                "incubation_status": "MSGI TBI Direct Seed Grantee (Incubated On-Campus)",
                "headquarters": "MSGI Technology Incubation Center, Chennai",
                "team_size": 5,
                "upvotes_count": 92,
                "description": "Low-cost precision agricultural drone swarms that survey crop stress indices using multispectral optical arrays and spot-spray micro-nutrients with 90% water reduction.",
                "logo_url": "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=200"
            }
        ]
        
        created_startups = []
        for s_data in startups_data:
            s = Startup(**s_data)
            db.add(s)
            created_startups.append(s)
            
        db.commit()
        for s in created_startups:
            db.refresh(s)
            
        print(f"Created {len(created_startups)} startups.")
        
        # 4. Seed sample inquiries
        if alumni and created_startups:
            inq1 = StartupInquiry(
                startup_id=created_startups[0].id,
                user_id=alumni.id,
                inquiry_type="investor_syndicate",
                sender_name=alumni.full_name,
                sender_email=alumni.email,
                sender_role="alumni",
                message="Deeply impressed by the medical payload flight routing in DroneFlow. Our Tokyo Alumni Angel Syndicate would like to participate with a $50K follow-on check. Please share the updated dataroom.",
                cheque_size_or_skills="$50,000 Angel Ticket",
                status="connected"
            )
            db.add(inq1)
            
        if student and created_startups:
            inq2 = StartupInquiry(
                startup_id=created_startups[1].id,
                user_id=student.id,
                inquiry_type="internship_job",
                sender_name=student.full_name,
                sender_email=student.email,
                sender_role="student",
                message="Hi Dr. Maya, I am a 3rd year CSE student specializing in distributed PyTorch systems. I built our campus knowledge graph vector engine and would love to intern at CognitiveSense AI this summer.",
                cheque_size_or_skills="PyTorch, FastAPI, Distributed Systems",
                status="pending"
            )
            inq3 = StartupInquiry(
                startup_id=created_startups[5].id,
                user_id=student.id,
                inquiry_type="cofounder_interest",
                sender_name=student.full_name,
                sender_email=student.email,
                sender_role="student",
                message="Excited about the on-campus AgroSwarm launch! I have experience writing PX4 flight control firmware and want to join as a founding engineer.",
                cheque_size_or_skills="PX4 Autopilot, Embedded C++, ROS2",
                status="reviewed"
            )
            db.add_all([inq2, inq3])
            
        db.commit()
        print("Sample startup inquiries seeded successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    migrate_and_seed_m08()
