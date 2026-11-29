import sys
import os
import uuid
import datetime
from sqlalchemy.orm import Session

# Add project root to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from backend.app.database import engine, Base, SessionLocal
from backend.app.core.security import hash_password
from backend.app.models.all_models import (
    User, AlumniProfile, Connection, AlumniActivity
)

MORE_ALUMNI_DATA = [
    {
        "email": "ren.tanaka@msgi.nexus",
        "full_name": "Dr. Ren Tanaka",
        "department": "Mechanical Engineering",
        "headline": "Lead Robotics Autonomous Perception Engineer at Woven by Toyota",
        "bio": "MSEC Class of 2017 Mechanical. Leading LiDAR and vision-language navigation integration for urban autonomous mobility at Woven City Tokyo. Active advisor for MSEC Robotics Club.",
        "location": "Tokyo, Japan",
        "avatar_url": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300",
        "phone": "+81 3 5555 0142",
        "graduation_year": 2017,
        "degree": "B.E. Mechanical & Robotics Engineering",
        "current_company": "Woven by Toyota",
        "current_designation": "Lead Robotics Autonomous Perception Engineer",
        "industry": "Autonomous Vehicles & Robotics",
        "experience_years": 7,
        "location_country": "Japan",
        "location_city": "Tokyo",
        "lat": 35.6762,
        "lng": 139.6503,
        "skills": "ROS2, Point Cloud SLAM, Sensor Fusion, Autonomous Vehicles, C++, Python, Computer Vision",
        "achievements": "Toyota Innovation Frontier Award 2024, Published 4 IROS papers, Mentored 20+ MSEC robotics students",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/ren-tanaka-toyota"
    },
    {
        "email": "elena.rostova@msgi.nexus",
        "full_name": "Elena Rostova",
        "department": "Computer Science & Engineering",
        "headline": "Quantum Software Architect at IBM Quantum / ETH Zurich",
        "bio": "MSEC CSE Class of 2018. Pioneering quantum error mitigation and variational quantum algorithms on superconducting qubits in Zurich. Welcoming academic collaborations.",
        "location": "Zurich, Switzerland",
        "avatar_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
        "phone": "+41 44 632 1111",
        "graduation_year": 2018,
        "degree": "B.Tech Computer Science & Engineering",
        "current_company": "IBM Quantum",
        "current_designation": "Quantum Software Architect",
        "industry": "Quantum Computing & HPC",
        "experience_years": 6,
        "location_country": "Switzerland",
        "location_city": "Zurich",
        "lat": 47.3769,
        "lng": 8.5417,
        "skills": "Qiskit, Quantum Computing, Python, Linear Algebra, HPC, C++, Quantum Algorithms",
        "achievements": "IEEE Quantum Week Speaker 2023, Co-authored 5 Nature Quantum Information papers",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/elena-rostova-quantum"
    },
    {
        "email": "hiroshi.takahashi@msgi.nexus",
        "full_name": "Hiroshi Takahashi",
        "department": "Information Technology",
        "headline": "Staff High-Performance AI Infrastructure Engineer at Preferred Networks",
        "bio": "MSEC IT Class of 2016. Building custom MN-Core supercomputing clusters, distributed tensor interconnects, and low-precision matrix kernels in Tokyo.",
        "location": "Tokyo, Japan",
        "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
        "phone": "+81 3 6205 8888",
        "graduation_year": 2016,
        "degree": "B.Tech Information Technology",
        "current_company": "Preferred Networks",
        "current_designation": "Staff High-Performance AI Infrastructure Engineer",
        "industry": "Supercomputing & Semiconductor Architecture",
        "experience_years": 8,
        "location_country": "Japan",
        "location_city": "Tokyo",
        "lat": 35.6895,
        "lng": 139.6917,
        "skills": "Distributed Systems, CUDA, Supercomputing, InfiniBand, Linux Kernel, C++, High-Performance Computing",
        "achievements": "Led Green500 #1 Subsystem Optimization, Certified Japanese-English Technical Mentor",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/hiroshi-takahashi-pfn"
    },
    {
        "email": "marcus.vance@msgi.nexus",
        "full_name": "Dr. Marcus Vance",
        "department": "School of AI & Advanced Computing",
        "headline": "Principal AI Research Scientist at DeepMind Health / Oxford AI Lab",
        "bio": "MSEC School of AI Class of 2015. Developing multi-modal reasoning models for clinical diagnostics and genomic sequence alignment in London.",
        "location": "London, United Kingdom",
        "avatar_url": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300",
        "phone": "+44 20 7946 0991",
        "graduation_year": 2015,
        "degree": "M.Tech AI & Data Science",
        "current_company": "Google DeepMind",
        "current_designation": "Principal AI Research Scientist",
        "industry": "Frontier AI & Bio-Computing",
        "experience_years": 9,
        "location_country": "United Kingdom",
        "location_city": "London",
        "lat": 51.5074,
        "lng": -0.1278,
        "skills": "AlphaFold, Multimodal LLMs, PyTorch, Computational Biology, Reinforcement Learning, JAX",
        "achievements": "NeurIPS Outstanding Paper 2022, Royal Society Research Fellowship Finalist",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/marcus-vance-deepmind"
    },
    {
        "email": "aarohi.sen@msgi.nexus",
        "full_name": "Aarohi Sen",
        "department": "Electronics & Communication Engineering",
        "headline": "Lead Silicon Verification Engineer at Qualcomm India",
        "bio": "MSEC ECE Class of 2019. Leading UVM/SystemVerilog verification for Snapdragon Hexagon NPU cores in Bengaluru. Passionate about bringing MSEC women engineers into VLSI silicon design.",
        "location": "Bengaluru, India",
        "avatar_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
        "phone": "+91 80 6655 4321",
        "graduation_year": 2019,
        "degree": "B.E. Electronics & Communication Engineering",
        "current_company": "Qualcomm",
        "current_designation": "Lead Silicon Verification Engineer",
        "industry": "Semiconductors & Wireless Silicon",
        "experience_years": 5,
        "location_country": "India",
        "location_city": "Bengaluru",
        "lat": 12.9716,
        "lng": 77.5946,
        "skills": "SystemVerilog, UVM, ASIC Verification, NPU Architecture, Python, Formal Verification, Silicon Debug",
        "achievements": "Qualcomm Qualcomm Star Performer Award 2023, Guided 25+ MSEC VLSI campus placements",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/aarohi-sen-qualcomm"
    },
    {
        "email": "lucas.moreau@msgi.nexus",
        "full_name": "Lucas Moreau",
        "department": "Mechanical Engineering",
        "headline": "Principal Autonomous Flight Controls Engineer at Airbus Defence & Space",
        "bio": "MSEC Mechanical Class of 2016. Architecting safety-critical flight control algorithms, real-time telemetry, and autonomous drone docking systems in Toulouse/Paris.",
        "location": "Paris, France",
        "avatar_url": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300",
        "phone": "+33 1 40 55 12 34",
        "graduation_year": 2016,
        "degree": "B.E. Mechanical & Aerospace Engineering",
        "current_company": "Airbus",
        "current_designation": "Principal Autonomous Flight Controls Engineer",
        "industry": "Aerospace & Defence Systems",
        "experience_years": 8,
        "location_country": "France",
        "location_city": "Paris",
        "lat": 48.8566,
        "lng": 2.3522,
        "skills": "Aerospace Controls, MATLAB Simulink, Real-Time C++, DO-178C Safety Standards, Flight Telemetry",
        "achievements": "Airbus Innovation Trophy 2022, Mentored 12 MSEC drone competition teams",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/lucas-moreau-airbus"
    },
    {
        "email": "sunita.subramanian@msgi.nexus",
        "full_name": "Sunita Subramanian",
        "department": "Computer Science & Engineering",
        "headline": "Managing Director & Head of Cloud FinTech Engineering at DBS Bank Singapore",
        "bio": "MSEC Class of 2012 CSE. Directing hybrid cloud banking architecture, distributed transaction ledgers, and zero-trust security infrastructure for Asia's leading digital bank.",
        "location": "Singapore",
        "avatar_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
        "phone": "+65 6878 8888",
        "graduation_year": 2012,
        "degree": "B.Tech Computer Science & Engineering",
        "current_company": "DBS Bank",
        "current_designation": "Managing Director & Head of Cloud FinTech Engineering",
        "industry": "Financial Technology & Enterprise Cloud",
        "experience_years": 12,
        "location_country": "Singapore",
        "location_city": "Singapore",
        "lat": 1.3521,
        "lng": 103.8198,
        "skills": "FinTech Architecture, Zero Trust, Multi-Cloud, Kubernetes, Event Streaming, Enterprise Leadership",
        "achievements": "Asian Banker Tech Leader of the Year 2023, Sponsored MSEC Women in Technology Scholarships",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/sunita-subramanian-dbs"
    },
    {
        "email": "tatsuya.endo@msgi.nexus",
        "full_name": "Tatsuya Endo",
        "department": "Electrical & Electronics Engineering",
        "headline": "Senior Embedded Firmware & Control Systems Architect at Panasonic Industrial AI",
        "bio": "MSEC EEE Class of 2018. Designing hard real-time RTOS firmware, motor drive electronics, and industrial edge inference gateways in Osaka.",
        "location": "Osaka, Japan",
        "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        "phone": "+81 6 6908 1121",
        "graduation_year": 2018,
        "degree": "B.E. Electrical & Electronics Engineering",
        "current_company": "Panasonic",
        "current_designation": "Senior Embedded Firmware & Control Systems Architect",
        "industry": "Industrial Automation & Power Electronics",
        "experience_years": 6,
        "location_country": "Japan",
        "location_city": "Osaka",
        "lat": 34.6937,
        "lng": 135.5023,
        "skills": "FreeRTOS, Embedded C++, CANopen, Power Electronics, Edge AI Inference, Microcontrollers",
        "achievements": "Panasonic R&D Excellence Award 2023, Active coordinator for MSEC Japan Chapter",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/tatsuya-endo-panasonic"
    },
    {
        "email": "devika.pillai@msgi.nexus",
        "full_name": "Devika Pillai",
        "department": "Mechanical Engineering",
        "headline": "Lead Autonomous Drive Systems Architect at BMW Group Munich",
        "bio": "MSEC Mechanical Class of 2017. Speccing level 3 highway autonomy, radar/camera perception fusion, and ISO 26262 ASIL-D safety compliance for BMW electric platforms in Munich.",
        "location": "Munich, Germany",
        "avatar_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
        "phone": "+49 89 382 0",
        "graduation_year": 2017,
        "degree": "B.E. Mechanical & Automotive Engineering",
        "current_company": "BMW Group",
        "current_designation": "Lead Autonomous Drive Systems Architect",
        "industry": "Automotive Engineering & Connected Mobility",
        "experience_years": 7,
        "location_country": "Germany",
        "location_city": "Munich",
        "lat": 48.1351,
        "lng": 11.5820,
        "skills": "Autonomous Driving, ASIL-D, Sensor Fusion, CAN/Ethernet, C++, AUTOSAR, Systems Engineering",
        "achievements": "German Automotive Council Young Innovator 2023, Mentored 15 MSEC students in Munich",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/devika-pillai-bmw"
    },
    {
        "email": "aiden.campbell@msgi.nexus",
        "full_name": "Aiden Campbell",
        "department": "Electronics & Communication Engineering",
        "headline": "Senior AI Platform & Hardware Acceleration Engineer at AMD Instinct",
        "bio": "MSEC ECE Class of 2019. Optimizing ROCm, HIP matrix cores, and high-bandwidth memory (HBM3) throughput on AMD Instinct MI300 accelerators in Austin.",
        "location": "Austin, USA",
        "avatar_url": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300",
        "phone": "+1 512 555 0184",
        "graduation_year": 2019,
        "degree": "B.E. Electronics & Communication Engineering",
        "current_company": "AMD",
        "current_designation": "Senior AI Platform & Hardware Acceleration Engineer",
        "industry": "Semiconductors & High-Performance Computing",
        "experience_years": 5,
        "location_country": "United States",
        "location_city": "Austin",
        "lat": 30.2672,
        "lng": -97.7431,
        "skills": "ROCm, AMD Instinct, HIP, GPU Kernel Optimization, C++, HBM3 Memory, High Performance Computing",
        "achievements": "Delivered 2.8x speedup on Llama-3 FP8 kernels, AMD Spotlight Innovator 2024",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/aiden-campbell-amd"
    },
    {
        "email": "ryoichi.maeda@msgi.nexus",
        "full_name": "Ryoichi Maeda",
        "department": "Computer Science & Engineering",
        "headline": "Chief Architect & Perception Lead at Nissan Advanced R&D Lab",
        "bio": "MSEC CSE Class of 2015. Leading deep neural network quantization for in-cabin driver monitoring and exterior surround-view perception at Nissan Technical Center Yokohama.",
        "location": "Yokohama, Japan",
        "avatar_url": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
        "phone": "+81 45 523 5555",
        "graduation_year": 2015,
        "degree": "B.Tech Computer Science & Engineering",
        "current_company": "Nissan Motor Corporation",
        "current_designation": "Chief Architect & Perception Lead",
        "industry": "Autonomous Vehicles & Artificial Intelligence",
        "experience_years": 9,
        "location_country": "Japan",
        "location_city": "Yokohama",
        "lat": 35.4437,
        "lng": 139.6380,
        "skills": "Computer Vision, PyTorch, Edge AI, TensorRT, Autonomous Driving, Automotive Perception",
        "achievements": "Holder of 6 Japanese and US Patents on surround-view perception, Bilingual Placement Mentor",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/ryoichi-maeda-nissan"
    },
    {
        "email": "zainab.mansoor@msgi.nexus",
        "full_name": "Zainab Al-Mansoor",
        "department": "Civil Engineering",
        "headline": "Senior Smart Cities & Digital Twin Infrastructure Lead at Dubai Digital Authority",
        "bio": "MSEC Civil Class of 2018. Pioneering 3D GIS spatial twin modeling, urban sensor telemetry, and AI traffic flow optimization across the Emirate of Dubai.",
        "location": "Dubai, UAE",
        "avatar_url": "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300",
        "phone": "+971 4 555 1234",
        "graduation_year": 2018,
        "degree": "B.E. Civil & Smart Infrastructure Engineering",
        "current_company": "Dubai Digital Authority",
        "current_designation": "Senior Smart Cities & Digital Twin Infrastructure Lead",
        "industry": "Smart Infrastructure & Urban AI",
        "experience_years": 6,
        "location_country": "United Arab Emirates",
        "location_city": "Dubai",
        "lat": 25.2048,
        "lng": 55.2708,
        "skills": "BIM, Digital Twins, GIS, IoT Sensors, Python, Smart City Infrastructure, Urban Analytics",
        "achievements": "Dubai Government Excellence Award 2023, Keynote Speaker at World Cities Summit",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/zainab-mansoor-dubai"
    },
    {
        "email": "kavya.nambiar@msgi.nexus",
        "full_name": "Kavya Nambiar",
        "department": "Computer Science & Engineering",
        "headline": "Senior AI Alignment & Safety Researcher at Anthropic",
        "bio": "MSEC CSE Class of 2021. Investigating circuit interpretability, mechanistic anomaly detection, and red-teaming for frontier Claude models in San Francisco.",
        "location": "San Francisco, USA",
        "avatar_url": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300",
        "phone": "+1 415 555 0177",
        "graduation_year": 2021,
        "degree": "B.Tech Computer Science & Engineering",
        "current_company": "Anthropic",
        "current_designation": "Senior AI Alignment & Safety Researcher",
        "industry": "Frontier AI & Model Safety",
        "experience_years": 3,
        "location_country": "United States",
        "location_city": "San Francisco",
        "lat": 37.7749,
        "lng": -122.4194,
        "skills": "AI Safety, Mechanistic Interpretability, PyTorch, Transformer Architecture, Prompt Evaluation, Python",
        "achievements": "Co-authored Anthropic Interpretability Technical Paper, Gold Medalist Class of 2021",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/kavya-nambiar-anthropic"
    },
    {
        "email": "girish.varma@msgi.nexus",
        "full_name": "Girish Varma",
        "department": "Information Technology",
        "headline": "Principal Site Reliability & Distributed Consensus Architect at Stripe",
        "bio": "MSEC IT Class of 2015. Ensuring 99.999% availability for global financial checkout rails, Raft/Paxos consensus clusters, and multi-region disaster recovery in Dublin.",
        "location": "Dublin, Ireland",
        "avatar_url": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300",
        "phone": "+353 1 555 0123",
        "graduation_year": 2015,
        "degree": "B.Tech Information Technology",
        "current_company": "Stripe",
        "current_designation": "Principal Site Reliability & Distributed Consensus Architect",
        "industry": "Financial Infrastructure & Cloud SRE",
        "experience_years": 9,
        "location_country": "Ireland",
        "location_city": "Dublin",
        "lat": 53.3498,
        "lng": -6.2603,
        "skills": "Site Reliability Engineering, Distributed Consensus, Go, Raft, Kubernetes, Chaos Engineering",
        "achievements": "Stripe Core Infrastructure Reliability Award 2023, Mentored 30+ MSEC alumni in Europe",
        "willing_to_refer": True,
        "willing_to_mentor": True,
        "linkedin_url": "https://linkedin.com/in/girish-varma-stripe"
    }
]

def seed_more_alumni():
    db: Session = SessionLocal()
    print("Seeding 14 additional global alumni profiles...")
    default_pw_hash = hash_password("Alumni@123")
    created_count = 0

    for data in MORE_ALUMNI_DATA:
        user = db.query(User).filter(User.email == data["email"]).first()
        if not user:
            user = User(
                id=str(uuid.uuid4()),
                email=data["email"],
                hashed_password=default_pw_hash,
                full_name=data["full_name"],
                role="alumni",
                department=data["department"],
                headline=data["headline"],
                bio=data["bio"],
                location=data["location"],
                avatar_url=data["avatar_url"],
                phone=data.get("phone"),
                is_verified=True,
                created_at=datetime.datetime.utcnow() - datetime.timedelta(days=120)
            )
            db.add(user)
            db.flush()
            created_count += 1
        else:
            user.full_name = data["full_name"]
            user.department = data["department"]
            user.headline = data["headline"]
            user.bio = data["bio"]
            user.location = data["location"]
            user.avatar_url = data["avatar_url"]
            user.phone = data.get("phone")
            user.is_verified = True

        prof = db.query(AlumniProfile).filter(AlumniProfile.user_id == user.id).first()
        if not prof:
            prof = AlumniProfile(
                id=str(uuid.uuid4()),
                user_id=user.id,
                graduation_year=data["graduation_year"],
                degree=data["degree"],
                current_company=data["current_company"],
                current_designation=data["current_designation"],
                industry=data["industry"],
                experience_years=data["experience_years"],
                location_country=data["location_country"],
                location_city=data["location_city"],
                lat=data.get("lat"),
                lng=data.get("lng"),
                skills=data["skills"],
                achievements=data.get("achievements"),
                willing_to_refer=data["willing_to_refer"],
                willing_to_mentor=data["willing_to_mentor"],
                linkedin_url=data.get("linkedin_url")
            )
            db.add(prof)
        else:
            prof.graduation_year = data["graduation_year"]
            prof.degree = data["degree"]
            prof.current_company = data["current_company"]
            prof.current_designation = data["current_designation"]
            prof.industry = data["industry"]
            prof.experience_years = data["experience_years"]
            prof.location_country = data["location_country"]
            prof.location_city = data["location_city"]
            prof.lat = data.get("lat")
            prof.lng = data.get("lng")
            prof.skills = data["skills"]
            prof.achievements = data.get("achievements")
            prof.willing_to_refer = data["willing_to_refer"]
            prof.willing_to_mentor = data["willing_to_mentor"]
            prof.linkedin_url = data.get("linkedin_url")

    db.commit()

    total_alumni = db.query(AlumniProfile).count()
    print(f"Successfully seeded! Created: {created_count}, Total Alumni in DB: {total_alumni}")
    db.close()

if __name__ == "__main__":
    seed_more_alumni()
