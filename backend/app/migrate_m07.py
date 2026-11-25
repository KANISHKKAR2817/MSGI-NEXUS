import sqlite3
import datetime
from backend.app.database import engine, SessionLocal, Base
from backend.app.models.all_models import (
    User, Project, ProjectApplication, ProjectSponsorship
)

def migrate_and_seed_m07():
    print("Migrating Module 07 tables and schema...")
    
    # 1. Inspect existing columns in projects table
    conn = sqlite3.connect("msgi_nexus.db")
    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(projects)")
    existing_cols = {row[1] for row in cursor.fetchall()}
    
    new_columns = [
        ("category", "VARCHAR(100) DEFAULT 'AI & Machine Learning'"),
        ("stage", "VARCHAR(50) DEFAULT 'Prototype PoC'"),
        ("funding_status", "VARCHAR(100) DEFAULT 'Institutional Seed Grant'"),
        ("funding_amount", "VARCHAR(50) DEFAULT '₹2,50,000'"),
        ("faculty_advisor", "VARCHAR(150) DEFAULT 'Dr. Maya Lin'"),
        ("co_leads", "VARCHAR(200) DEFAULT ''"),
        ("open_roles", "TEXT DEFAULT 'Frontend UI Architect, Embedded Firmware Dev'"),
        ("publications", "VARCHAR(255) DEFAULT ''"),
        ("patent_status", "VARCHAR(255) DEFAULT ''"),
        ("likes_count", "INTEGER DEFAULT 0"),
    ]
    
    for col_name, col_def in new_columns:
        if col_name not in existing_cols:
            print(f"Adding column '{col_name}' to 'projects' table...")
            cursor.execute(f"ALTER TABLE projects ADD COLUMN {col_name} {col_def}")
            
    conn.commit()
    conn.close()
    
    # 2. Create project_applications and project_sponsorships if not present
    Base.metadata.create_all(bind=engine)
    print("Tables verified/created successfully.")
    
    # 3. Seed / enrich projects
    db = SessionLocal()
    try:
        faculty = db.query(User).filter(User.role == "faculty").first()
        alumni = db.query(User).filter(User.role == "alumni").first()
        student = db.query(User).filter(User.role == "student").first()
        
        faculty_id = faculty.id if faculty else None
        alumni_id = alumni.id if alumni else None
        student_id = student.id if student else None
        
        # Clear existing projects to replace with 6 high-caliber institutional showcases
        db.query(ProjectApplication).delete()
        db.query(ProjectSponsorship).delete()
        db.query(Project).delete()
        db.commit()
        
        projects_data = [
            {
                "title": "Neural Nexus: Decentralized Institutional Knowledge Graph",
                "abstract": "Developing high-assurance vector indexing and semantic reasoning graphs across 25 years of institutional theses, alumni patent databases, and research publications with privacy-preserving RAG.",
                "category": "AI & Machine Learning",
                "department": "Computer Science & Engineering",
                "stage": "Working Prototype",
                "funding_status": "Institutional Seed Grant Approved",
                "funding_amount": "₹5,00,000",
                "faculty_advisor": "Prof. Elena Vance (Chair, CSE)",
                "co_leads": "Aryan Sen (B.Tech '26), Rhea Nair (ECE '25)",
                "open_roles": "Vector Database Engineer, PyTorch Graph Researcher, Next.js UI Specialist",
                "publications": "IEEE Transactions on Neural Systems (Accepted 2026)",
                "patent_status": "Provisional Patent Filed #202641019283",
                "lead_name": "Prof. Elena Vance & Aryan Sen",
                "lead_user_id": faculty_id,
                "status": "ongoing",
                "required_skills": "PyTorch, Graph Neural Networks, FastAPI, React, pgvector",
                "collaborators_count": 5,
                "likes_count": 38,
                "github_url": "https://github.com/msgi-nexus/neural-knowledge-graph",
                "demo_url": "https://nexus-kg.msgi.edu"
            },
            {
                "title": "Edge-Accelerated ROS2 Autonomous Fleet Navigation",
                "abstract": "Real-time multi-agent autonomous path planning and obstacle negotiation under ultra-low latency constraints utilizing quantized edge vision-language models on NVIDIA Jetson Orin.",
                "category": "Robotics & Autonomous Systems",
                "department": "Robotics & Mechanical Systems",
                "stage": "Lab Validation",
                "funding_status": "Alumni Sponsored (Sony AI)",
                "funding_amount": "₹12,00,000",
                "faculty_advisor": "Dr. Rajesh K. & Kenji Sato (Sony AI Alumni Fellow)",
                "co_leads": "Akira Tanaka & Campus Robotics Guild",
                "open_roles": "ROS2 Navigation Architect, Embedded CUDA Optimizer, Sensor Fusion Specialist",
                "publications": "ICRA 2026 Robotics Symposium Abstract",
                "patent_status": "IP Clearance Under Review",
                "lead_name": "Akira Tanaka & Robotics Lab",
                "lead_user_id": alumni_id,
                "status": "ongoing",
                "required_skills": "ROS2, C++, CUDA, Python, Computer Vision, LiDAR SLAM",
                "collaborators_count": 6,
                "likes_count": 52,
                "github_url": "https://github.com/msgi-nexus/edge-ros2-fleet",
                "demo_url": "https://fleet-nav.msgi.edu"
            },
            {
                "title": "BionicExo: Low-Cost Myoelectric EMG Prosthetic Hand",
                "abstract": "A 3D-printed anthropomorphic hand utilizing surface electromyography (sEMG) biosensors and on-device micro-neural networks for multi-gesture grasping at under 5% the cost of commercial prosthetics.",
                "category": "Biomedical & Healthcare",
                "department": "Biomedical & Electronics Engineering",
                "stage": "Working Prototype",
                "funding_status": "MSGI Innovation Council Seed Grant",
                "funding_amount": "₹3,50,000",
                "faculty_advisor": "Prof. Ananya Iyer (Biomedical Lab Director)",
                "co_leads": "Kavya Murthy (BME '25), Harish V. (Mech '26)",
                "open_roles": "Analog Circuit Engineer, 3D Mechanical CAD Designer, TinyML Embedded Dev",
                "publications": "Biomedical Engineering Society Journal (Under Review)",
                "patent_status": "Provisional Indian Patent #202641044192",
                "lead_name": "Kavya Murthy & Prof. Ananya Iyer",
                "lead_user_id": student_id,
                "status": "ongoing",
                "required_skills": "sEMG Biosensors, Embedded C, STM32, 3D CAD SolidWorks, TinyML",
                "collaborators_count": 4,
                "likes_count": 64,
                "github_url": "https://github.com/msgi-nexus/bionic-exo-hand",
                "demo_url": "https://bionicexo.msgi.edu"
            },
            {
                "title": "SolarPulse: AI-Optimized Campus Microgrid & Storage",
                "abstract": "Intelligent edge predictive power distribution for academic campuses combining rooftop solar PV telemetry, weather forecasters, and battery storage balancing to cut peak electricity grid draw by 34%.",
                "category": "CleanTech & Renewable Energy",
                "department": "Electrical & Electronics Engineering",
                "stage": "Pre-Incubation",
                "funding_status": "Institutional MoU & Green Energy Grant",
                "funding_amount": "₹8,00,000",
                "faculty_advisor": "Prof. Sundaram K. & Alumni Green Tech Council",
                "co_leads": "Vikram Seth (EEE '25)",
                "open_roles": "Power Systems Simulation Dev, IoT Telemetry Engineer, React Analytics Dev",
                "publications": "IEEE Power & Energy Society Letters (2026)",
                "patent_status": "None",
                "lead_name": "Prof. Sundaram K. & Vikram Seth",
                "lead_user_id": faculty_id,
                "status": "ongoing",
                "required_skills": "IoT Telemetry, Time-Series ML, Python, Modbus / SCADA, React",
                "collaborators_count": 5,
                "likes_count": 29,
                "github_url": "https://github.com/msgi-nexus/solarpulse-microgrid",
                "demo_url": "https://solarpulse.msgi.edu"
            },
            {
                "title": "ZeroProof: Post-Quantum Academic Credential Ledger",
                "abstract": "Zero-Knowledge verifiable credential architecture built on lattice-based post-quantum cryptography to instantaneously authenticate degrees, transcripts, and verified student skills across global employers.",
                "category": "Cybersecurity & Cryptography",
                "department": "Information Technology",
                "stage": "Working Prototype",
                "funding_status": "Seeking Seed Grant",
                "funding_amount": "₹4,00,000",
                "faculty_advisor": "Dr. Vikram Rao (Information Security Fellow)",
                "co_leads": "Deepak Sharma (IT '26)",
                "open_roles": "Rust Cryptography Dev, ZK-SNARKs Researcher, Smart Contract Auditor",
                "publications": "ACM Conference on Computer & Communications Security (Submission)",
                "patent_status": "Institutional IP Clearance Approved",
                "lead_name": "Deepak Sharma & Dr. Vikram Rao",
                "lead_user_id": student_id,
                "status": "ongoing",
                "required_skills": "Rust, ZK-Proofs, Post-Quantum Cryptography, WebAssembly, TypeScript",
                "collaborators_count": 3,
                "likes_count": 41,
                "github_url": "https://github.com/msgi-nexus/zeroproof-credentials",
                "demo_url": "https://zeroproof.msgi.edu"
            },
            {
                "title": "AeroSwarm: Autonomous Precision Agriculture UAV Fleet",
                "abstract": "Decentralized drone swarm coordination using multispectral imaging and RTK centimeter-precision GPS for targeted crop health diagnostics and precision nutrient delivery.",
                "category": "Aerospace & Autonomous UAVs",
                "department": "Aerospace & Computer Science",
                "stage": "Lab Validation",
                "funding_status": "Alumni Venture Sponsored (AgriTech Hub)",
                "funding_amount": "₹6,50,000",
                "faculty_advisor": "Prof. Meenakshi S. (Aero Lab Head)",
                "co_leads": "Siddharth Rao (Aero '25)",
                "open_roles": "Flight Controller Firmware Dev, OpenCV Specialist, Mission Planner Pilot",
                "publications": "AIAA Aviation Forum (Accepted)",
                "patent_status": "Provisional Patent Filed #202641098172",
                "lead_name": "Siddharth Rao & Aero Lab",
                "lead_user_id": student_id,
                "status": "ongoing",
                "required_skills": "PX4 Autopilot, OpenCV, ROS2, Python, Multispectral Imaging, C++",
                "collaborators_count": 5,
                "likes_count": 47,
                "github_url": "https://github.com/msgi-nexus/aeroswarm-uav",
                "demo_url": "https://aeroswarm.msgi.edu"
            }
        ]
        
        created_projects = []
        for p_data in projects_data:
            proj = Project(**p_data)
            db.add(proj)
            created_projects.append(proj)
            
        db.commit()
        for p in created_projects:
            db.refresh(p)
            
        print(f"Created {len(created_projects)} rich projects.")
        
        # 4. Seed sample applications
        if student and created_projects:
            app1 = ProjectApplication(
                project_id=created_projects[0].id,
                user_id=student.id,
                applicant_name=student.full_name,
                applicant_email=student.email,
                applicant_role="student",
                applicant_department="Computer Science & Engineering",
                preferred_role="Vector Database Engineer",
                pitch_note="I have hands-on experience building HNSW vector indices and Pinecone/pgvector pipelines during my 3rd year ML project. Eager to contribute to the institutional knowledge graph RAG architecture.",
                portfolio_url="https://github.com/aryansen/semantic-search-hnsw",
                status="accepted"
            )
            app2 = ProjectApplication(
                project_id=created_projects[1].id,
                user_id=student.id,
                applicant_name=student.full_name,
                applicant_email=student.email,
                applicant_role="student",
                applicant_department="Computer Science & Engineering",
                preferred_role="Embedded CUDA Optimizer",
                pitch_note="Completed CUDA programming coursework and optimized TensorRT models for real-time camera tracking. Would love to run benchmarks on Jetson hardware.",
                portfolio_url="https://github.com/aryansen/cuda-kernel-tuning",
                status="pending"
            )
            db.add_all([app1, app2])
            
        # 5. Seed sample sponsorships from Alumni
        if alumni and created_projects:
            spon1 = ProjectSponsorship(
                project_id=created_projects[1].id,
                sponsor_user_id=alumni.id,
                sponsor_name=alumni.full_name,
                sponsor_role="alumni",
                sponsor_type="compute_gpu",
                amount_or_details="NVIDIA H100 GPU Cluster Access (500 Compute Hours)",
                notes="Pledged by Sony AI Alumni Group to support distributed reinforcement learning navigation policies.",
                status="approved"
            )
            spon2 = ProjectSponsorship(
                project_id=created_projects[0].id,
                sponsor_user_id=alumni.id,
                sponsor_name=alumni.full_name,
                sponsor_role="alumni",
                sponsor_type="financial_grant",
                amount_or_details="₹2,00,000 Institutional Research Grant",
                notes="Donation pledge towards server hosting and open-source cloud infrastructure.",
                status="transferred"
            )
            db.add_all([spon1, spon2])
            
        db.commit()
        print("Sample applications and sponsorships seeded successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    migrate_and_seed_m07()
