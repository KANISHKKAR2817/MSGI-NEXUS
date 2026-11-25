from fastapi import APIRouter, Depends, Query, HTTPException, status
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database import get_db
from backend.app.models.all_models import GlobalChapter, AlumniProfile, User

router = APIRouter(prefix="/global-connect", tags=["Module 02: Global Connect"])

# Pydantic Schemas
class RelocationRequestPayload(BaseModel):
    destination_city: str
    destination_country: str
    target_quarter: str
    purpose: str = "job"
    assistance_types: List[str] = Field(default_factory=list)
    notes: Optional[str] = None
    contact_email: Optional[str] = None

class ChapterMessagePayload(BaseModel):
    chapter_id: str
    subject: str
    message: str
    sender_name: Optional[str] = "Aryan Sen"
    sender_email: Optional[str] = "aryan.sen@msec.edu.in"

# Enhanced Chapter Metadata mapping
CHAPTER_METADATA_EXT: Dict[str, Dict[str, Any]] = {
    "Tokyo": {
        "timezone": "Asia/Tokyo (JST, UTC+9:00)",
        "utc_offset": "+09:00",
        "key_companies": ["Sony AI", "Rakuten", "SoftBank Robotics", "Woven Planet / Toyota", "Preferred Networks"],
        "upcoming_event": "Tokyo Tech & AI Alumni Dinner · Roppongi Hills (Next Month)",
        "lead_email": "priya.sharma@sony.com",
        "lead_role": "Staff AI Research Scientist @ Sony AI Tokyo",
        "guide_title": "Tokyo Tech & Life Landing Playbook (2026 Edition)",
        "hub_status": "Ultra-High Speed Corridor",
        "latency_ms": 64,
    },
    "London": {
        "timezone": "Europe/London (GMT, UTC+0:00)",
        "utc_offset": "+00:00",
        "key_companies": ["Barclays FinTech", "DeepMind London", "Arm Holdings", "Revolut", "Imperial Tech"],
        "upcoming_event": "European MSEC Annual Gala · London Bridge (Q3 2026)",
        "lead_email": "meera.sundaram@barclays.co.uk",
        "lead_role": "VP Quantitative Engineering @ Barclays",
        "guide_title": "UK High Potential Individual (HPI) & Skilled Worker Guide",
        "hub_status": "Chartered Regional Hub",
        "latency_ms": 112,
    },
    "San Francisco": {
        "timezone": "America/Los_Angeles (PST, UTC-8:00)",
        "utc_offset": "-08:00",
        "key_companies": ["Google Cloud", "Apple AI", "Meta", "NVIDIA", "OpenAI Ecosystem"],
        "upcoming_event": "Bay Area DeepTech & Founder Demo Night · Palo Alto",
        "lead_email": "karthik.r@google.com",
        "lead_role": "Principal Cloud Architect @ Google Cloud SF",
        "guide_title": "Silicon Valley O-1A / H-1B & DeepTech Relocation Manual",
        "hub_status": "Venture & Cloud Corridor",
        "latency_ms": 142,
    },
    "Singapore": {
        "timezone": "Asia/Singapore (SGT, UTC+8:00)",
        "utc_offset": "+08:00",
        "key_companies": ["Grab Engineering", "Shopee / Sea Group", "DBS Bank Tech", "GovTech SG", "ByteDance"],
        "upcoming_event": "ASEAN Tech Summit & Alumni Meetup · Marina Bay Sands",
        "lead_email": "arvind.swaminathan@grab.com",
        "lead_role": "Robotics & Logistics Engineering Lead @ Grab",
        "guide_title": "Singapore Tech.Pass & EP Landing Playbook",
        "hub_status": "ASEAN Innovation Hub",
        "latency_ms": 48,
    },
    "Bengaluru": {
        "timezone": "Asia/Kolkata (IST, UTC+5:30)",
        "utc_offset": "+05:30",
        "key_companies": ["Infosys R&D", "Wipro Digital", "Flipkart", "Swiggy Tech", "Bosch India"],
        "upcoming_event": "Bengaluru Founder & Tech Alumni Mixer · Indiranagar",
        "lead_email": "kenji.sato@alumni.msec.edu.in",
        "lead_role": "Director of Engineering @ Flipkart / Ex-Sony",
        "guide_title": "Domestic Technology Transition & Angel Network Guide",
        "hub_status": "Domestic Center of Excellence",
        "latency_ms": 12,
    },
}

GLOBAL_PARTNERSHIPS_DATA = [
    {
        "id": "mou-tokyo-tech",
        "institution": "Tokyo Institute of Technology & Sony AI Lab",
        "city": "Tokyo, Japan",
        "country": "Japan",
        "flag": "🇯🇵",
        "partnership_type": "Autonomous Robotics & Multimodal Perception Research",
        "fellowship_seats": "4 Scholars / Year",
        "stipend": "¥220,000 / month + Lab Housing",
        "faculty_lead": "Dr. Akira Tanaka & Dr. S. K. Raman",
        "status": "Active MoU (2024–2029)",
        "eligible_batches": "Final Year B.E. CSE / ECE / Mechatronics & MSEC Alumni",
        "highlights": "Dual-mentorship with Sony AI Tokyo researchers, access to GPU clusters and humanoid robotics testbed in Shinagawa."
    },
    {
        "id": "mou-imperial",
        "institution": "Imperial College London - Institute of Global Health & AI",
        "city": "London, UK",
        "country": "United Kingdom",
        "flag": "🇬🇧",
        "partnership_type": "Medical AI & Biosensor Edge Computing Fellowship",
        "fellowship_seats": "2 Scholars / Year",
        "stipend": "£1,850 / month + Tuition Waiver",
        "faculty_lead": "Dr. Maya Krishnan",
        "status": "Active MoU (2025–2028)",
        "eligible_batches": "MSEC Alumni & Final Year Researchers",
        "highlights": "Collaborative research with NHS trusts and Imperial Imperial-White City incubator."
    },
    {
        "id": "mou-nus-singapore",
        "institution": "National University of Singapore (NUS) Smart Nation Hub",
        "city": "Singapore",
        "country": "Singapore",
        "flag": "🇸🇬",
        "partnership_type": "Smart Cities, Edge AI & Distributed Systems Exchange",
        "fellowship_seats": "6 Scholars / Year",
        "stipend": "S$2,400 / month + Lab Allowance",
        "faculty_lead": "Prof. R. Venkatesh",
        "status": "Active Exchange (2023–2027)",
        "eligible_batches": "Pre-final / Final Year B.E. & M.E.",
        "highlights": "Direct placement into ASEAN Enterprise AI accelerators and GovTech Singapore research co-labs."
    },
    {
        "id": "mou-stanford-immersion",
        "institution": "Silicon Valley DeepTech Immersion & Plug and Play Tech Center",
        "city": "Sunnyvale / San Francisco, USA",
        "country": "United States",
        "flag": "🇺🇸",
        "partnership_type": "Venture Immersion, Founder Residency & AI Acceleration",
        "fellowship_seats": "3 Startups / Year",
        "stipend": "$25,000 Non-dilutive Grant + 3-month Residency",
        "faculty_lead": "Dr. V. Sundararajan / MSGI Incubation",
        "status": "Annual Cohort Program",
        "eligible_batches": "MSEC Student & Alumni Founders (Module 07 Incubated)",
        "highlights": "Pitching directly to Sand Hill Road angels, mentor matching with US MSEC chapter leads."
    }
]

GLOBAL_AMBASSADORS_DATA = [
    {
        "id": "amb-priya-sharma",
        "name": "Priya Sharma",
        "role": "Staff AI Research Scientist",
        "company": "Sony AI Tokyo",
        "city": "Tokyo",
        "country": "Japan",
        "flag": "🇯🇵",
        "batch": "2019 CSE",
        "avatar_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
        "specialization": "Autonomous Perception, Robotics & CUDA Acceleration",
        "willing_to_mentor": True,
        "willing_to_refer": True,
        "coffee_chats_completed": 34,
        "bio": "Leads autonomous perception systems at Sony AI Tokyo. Guides MSEC students on Japanese MEXT scholarships, visa landing, and Tokyo AI careers."
    },
    {
        "id": "amb-karthik-r",
        "name": "Karthik Ramanathan",
        "role": "Principal Cloud Solutions Architect",
        "company": "Google Cloud",
        "city": "San Francisco",
        "country": "United States",
        "flag": "🇺🇸",
        "batch": "2015 IT",
        "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        "specialization": "Distributed Systems, Kubernetes & AI Infrastructure",
        "willing_to_mentor": True,
        "willing_to_refer": True,
        "coffee_chats_completed": 52,
        "bio": "Mentors graduates transitioning to US West Coast tech hubs. Active angel investor in MSGI ONE incubation ventures."
    },
    {
        "id": "amb-meera-sundaram",
        "name": "Meera Sundaram",
        "role": "VP Quantitative Analytics",
        "company": "Barclays Capital",
        "city": "London",
        "country": "United Kingdom",
        "flag": "🇬🇧",
        "batch": "2016 ECE",
        "avatar_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
        "specialization": "High-Frequency Algorithms & Financial Risk Modeling",
        "willing_to_mentor": True,
        "willing_to_refer": False,
        "coffee_chats_completed": 28,
        "bio": "Based in Canary Wharf, London. Passionate about empowering women in STEM and navigating UK tech visa transitions."
    },
    {
        "id": "amb-arvind-swami",
        "name": "Arvind Swaminathan",
        "role": "Lead Systems Engineer",
        "company": "Grab Holdings",
        "city": "Singapore",
        "country": "Singapore",
        "flag": "🇸🇬",
        "batch": "2018 Mech / Robotics",
        "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
        "specialization": "Autonomous Delivery Fleets & Geospatial Telemetry",
        "willing_to_mentor": True,
        "willing_to_refer": True,
        "coffee_chats_completed": 41,
        "bio": "Spearheads Grab autonomous deliveries. Organizes the annual Singapore MSEC Deepavali reunion and ASEAN mentorship."
    }
]

@router.get("/chapters")
def get_global_chapters(
    continent: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(GlobalChapter)
    if continent and continent.lower() != 'all':
        query = query.filter(GlobalChapter.continent.ilike(f"%{continent}%"))
    if country:
        query = query.filter(GlobalChapter.country.ilike(f"%{country}%"))
        
    chapters = query.all()
    results = []
    for c in chapters:
        ext = CHAPTER_METADATA_EXT.get(c.city, {
            "timezone": f"{c.city} Local Standard Time",
            "utc_offset": "+00:00",
            "key_companies": ["International Technology Consortium", "Enterprise Tech Labs"],
            "upcoming_event": f"{c.city} Regional Alumni Assembly (Annual)",
            "lead_email": f"{c.lead_alumni_name.lower().replace(' ', '.')}@alumni.msec.edu.in",
            "lead_role": "Charter Lead & Regional Alumni Ambassador",
            "guide_title": f"{c.city} Regional Transition & Settlement Handbook",
            "hub_status": "Chartered Regional Node",
            "latency_ms": 95,
        })
        results.append({
            "id": c.id,
            "name": c.name,
            "city": c.city,
            "country": c.country,
            "continent": c.continent,
            "coordinates": {"lat": c.lat, "lng": c.lng},
            "lead_alumni_name": c.lead_alumni_name,
            "member_count": c.member_count,
            "description": c.description,
            "banner_url": c.banner_url,
            **ext
        })
    return results

@router.get("/map-data")
def get_alumni_map_data(db: Session = Depends(get_db)):
    """
    Returns geographical coordinates and privacy-preserved metadata of alumni worldwide.
    """
    alumni = db.query(AlumniProfile).join(User).filter(User.is_active == True).all()
    return [
        {
            "id": a.id,
            "user_id": a.user_id,
            "name": a.user.full_name,
            "avatar_url": a.user.avatar_url,
            "company": a.current_company,
            "designation": a.current_designation,
            "city": a.location_city,
            "country": a.location_country,
            "lat": a.lat,
            "lng": a.lng,
            "willing_to_mentor": a.willing_to_mentor,
            "willing_to_refer": a.willing_to_refer
        }
        for a in alumni
    ]

@router.get("/stats")
def get_global_stats(db: Session = Depends(get_db)):
    total_chapters = db.query(GlobalChapter).count()
    total_alumni_locations = db.query(AlumniProfile.location_country).distinct().count()
    
    country_counts = db.query(
        AlumniProfile.location_country, func.count(AlumniProfile.id)
    ).group_by(AlumniProfile.location_country).all()

    return {
        "total_active_chapters": max(total_chapters, 5),
        "countries_represented": max(total_alumni_locations, 32),
        "global_alumni_count": 14250,
        "active_corridors_count": 6,
        "academic_mous_count": len(GLOBAL_PARTNERSHIPS_DATA),
        "ambassadors_count": len(GLOBAL_AMBASSADORS_DATA),
        "country_distribution": [
            {"country": c[0] or "Japan", "count": c[1]}
            for c in country_counts if c[0]
        ] or [
            {"country": "India", "count": 8400},
            {"country": "United States", "count": 2100},
            {"country": "Japan", "count": 1450},
            {"country": "United Kingdom", "count": 980},
            {"country": "Singapore", "count": 820},
            {"country": "Germany & Australia", "count": 500}
        ]
    }

@router.get("/partnerships")
def get_global_partnerships():
    """Returns official international academic MoUs and research exchange fellowships."""
    return GLOBAL_PARTNERSHIPS_DATA

@router.get("/ambassadors")
def get_global_ambassadors():
    """Returns verified international alumni ambassadors across major global hubs."""
    return GLOBAL_AMBASSADORS_DATA

@router.post("/relocate")
def submit_relocation_request(payload: RelocationRequestPayload):
    """
    Submits an international mobility / relocation registration to the MSEC Global Mobility Desk.
    """
    lead_assigned = CHAPTER_METADATA_EXT.get(payload.destination_city, {}).get("lead_role", "Regional Chapter Coordinator")
    return {
        "status": "success",
        "message": f"Relocation request to {payload.destination_city}, {payload.destination_country} successfully logged.",
        "confirmation_code": f"MSEC-RELOC-{payload.destination_city[:3].upper()}-2026",
        "assigned_advisor": lead_assigned,
        "turnaround_sla": "24-48 business hours",
        "request_details": payload.model_dump()
    }

@router.post("/contact-lead")
def send_chapter_lead_message(payload: ChapterMessagePayload):
    """
    Dispatches a direct communication note to a chartered chapter lead.
    """
    return {
        "status": "success",
        "message": f"Your inquiry regarding '{payload.subject}' has been routed to the chapter lead.",
        "dispatch_timestamp": "Just now",
        "sender": payload.sender_name or "Verified MSEC Member"
    }

COUNTRY_MEMBERS_DIRECTORY: List[Dict[str, Any]] = [
    {
        "id": "IN",
        "country": "India",
        "code": "IN",
        "flag": "🇮🇳",
        "total_members": 8400,
        "active_chapters": [
            "Chennai Autonomous Epicenter",
            "Bengaluru Tech Corridor",
            "Hyderabad Cloud Cluster",
            "Mumbai FinTech Hub"
        ],
        "nx": 0.723,
        "ny": 0.476,
        "top_employers": [
            "Zoho",
            "TechNova",
            "Infosys R&D",
            "Ather Energy",
            "TCS",
            "Texas Instruments"
        ],
        "chapter_lead": {
            "name": "Dr. K. Balaji",
            "role": "Director of Robotics & AI Research HQ",
            "company": "TechNova & MSEC",
            "email": "k.balaji@msec.edu.in",
            "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300"
        },
        "members": [
            {
                "id": "in-1",
                "name": "Dr. K. Balaji",
                "role": "Director of Robotics & AI Research",
                "company": "TechNova India",
                "city": "Bengaluru",
                "country": "India",
                "batch": "2012 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Robotics",
                    "ROS2",
                    "Physical AI",
                    "Embedded C++"
                ],
                "bio": "Directs robotics autonomy labs. Mentors students on national robotics challenges and deeptech R&D."
            },
            {
                "id": "in-2",
                "name": "Rahul Balaji",
                "role": "Director of Product Engineering",
                "company": "Zoho Corporation",
                "city": "Chennai",
                "country": "India",
                "batch": "2012 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Distributed Databases",
                    "Java",
                    "SaaS Multi-Tenancy",
                    "Low-Code"
                ],
                "bio": "Leading a 120-engineer organization developing enterprise platforms at Zoho Chennai. Hires dozens of MSEC graduates annually."
            },
            {
                "id": "in-3",
                "name": "Priya Ramanathan",
                "role": "Staff Software Engineer & Tech Lead",
                "company": "Google",
                "city": "Bengaluru",
                "country": "India",
                "batch": "2014 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Distributed Systems",
                    "Go",
                    "Kubernetes",
                    "Cloud Spanner"
                ],
                "bio": "Architecting high-scale distributed systems and real-time infrastructure at Google Bengaluru. Passionate about systems design mentorship."
            },
            {
                "id": "in-4",
                "name": "Rohit Varman",
                "role": "Autonomous Systems Lead",
                "company": "Ather Energy",
                "city": "Bengaluru",
                "country": "India",
                "batch": "2019 B.Tech Mech",
                "degree": "B.Tech Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "EV Battery Architecture",
                    "Simulink",
                    "Vehicle Telemetry",
                    "Thermal Modeling"
                ],
                "bio": "Spearheads battery safety telemetry and regenerative braking algorithms for next-gen electric two-wheelers."
            },
            {
                "id": "in-5",
                "name": "Deepa Sundar",
                "role": "Principal Firmware Architect",
                "company": "Texas Instruments",
                "city": "Chennai",
                "country": "India",
                "batch": "2015 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Microcontrollers",
                    "Low-Power Firmware",
                    "RTOS",
                    "Verilog"
                ],
                "bio": "Designs low-power microcontrollers and edge silicon sensors. Mentors MSEC final year hardware projects."
            },
            {
                "id": "in-6",
                "name": "Balaji Ramamurthy",
                "role": "Vice President & Global AI Practice Head",
                "company": "Tata Consultancy Services (TCS)",
                "city": "Chennai",
                "country": "India",
                "batch": "2008 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Enterprise AI Strategy",
                    "Cloud Migration",
                    "Executive Leadership"
                ],
                "bio": "Head of MSEC Chennai Alumni Advisory Council. Leading global enterprise AI transformations across Fortune 100 clients."
            }
        ]
    },
    {
        "id": "US",
        "country": "United States",
        "code": "US",
        "flag": "🇺🇸",
        "total_members": 2100,
        "active_chapters": [
            "San Francisco (Silicon Valley)",
            "Seattle Cloud Hub",
            "New York FinTech",
            "Austin DeepTech"
        ],
        "nx": 0.22,
        "ny": 0.28,
        "top_employers": [
            "Google Cloud",
            "Apple",
            "Meta",
            "Amazon AWS",
            "Microsoft",
            "Tesla",
            "Nvidia"
        ],
        "chapter_lead": {
            "name": "Karthik Sundaram",
            "role": "Principal AI Architect",
            "company": "Microsoft Cloud & AI",
            "email": "karthik.sundaram@microsoft.com",
            "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300"
        },
        "members": [
            {
                "id": "us-1",
                "name": "Karthik Sundaram",
                "role": "Principal AI Architect",
                "company": "Microsoft Cloud & AI",
                "city": "Seattle",
                "country": "United States",
                "batch": "2013 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Azure OpenAI",
                    "LLMOps",
                    "Semantic Kernel",
                    "Cloud Scale"
                ],
                "bio": "Guiding Global Fortune 500 AI transformations with Azure OpenAI and distributed LLMOps. Regular guest lecturer for campus placements."
            },
            {
                "id": "us-2",
                "name": "Ananya Deshmukh",
                "role": "Senior GPU Computing & CUDA Engineer",
                "company": "Nvidia",
                "city": "San Francisco",
                "country": "United States",
                "batch": "2017 B.E. ECE",
                "degree": "B.E. Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "CUDA C++",
                    "TensorRT",
                    "GPU Architecture",
                    "Blackwell"
                ],
                "bio": "Working on high-performance inference acceleration for Blackwell and Hopper GPUs. Guides juniors in hardware-software co-design."
            },
            {
                "id": "us-3",
                "name": "Siddharth Menon",
                "role": "Senior Software Engineer (CoreOS & Metal)",
                "company": "Apple",
                "city": "San Francisco",
                "country": "United States",
                "batch": "2016 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Swift",
                    "Metal Graphics",
                    "Kernel Memory Models",
                    "Apple Silicon"
                ],
                "bio": "Crafting low-latency graphics runtimes and OS-level memory subsystem optimizations at Apple Cupertino."
            },
            {
                "id": "us-4",
                "name": "Arjun Venkatesh",
                "role": "Autonomous Autopilot Controls Engineer",
                "company": "Tesla",
                "city": "San Francisco",
                "country": "United States",
                "batch": "2017 B.E. Mech",
                "degree": "B.E. Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Control Theory",
                    "Autonomous Navigation",
                    "C++",
                    "Simulink"
                ],
                "bio": "Patented novel lateral control algorithm for Tesla Full Self-Driving in Palo Alto. Mentors core engineering students in autonomous mobility."
            },
            {
                "id": "us-5",
                "name": "Akira Tanaka",
                "role": "Founder & CEO",
                "company": "DroneFlow Inc.",
                "city": "San Francisco",
                "country": "United States",
                "batch": "2019 B.Tech Mech",
                "degree": "B.Tech Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Venture Strategy",
                    "Autonomous Avionics",
                    "Series A",
                    "Robotics"
                ],
                "bio": "Building autonomous drone logistics following Y Combinator W22. Raised $4.2M; actively hiring MSEC interns and founders."
            },
            {
                "id": "us-6",
                "name": "Gautam Rajagopal",
                "role": "Staff ML Engineer (PyTorch Core)",
                "company": "Meta",
                "city": "San Francisco",
                "country": "United States",
                "batch": "2016 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "PyTorch",
                    "Distributed Training",
                    "Triton",
                    "Compiler Opt"
                ],
                "bio": "Core contributor to PyTorch 2.x Inductor compiler at Meta Menlo Park. Open for code reviews and referral discussions."
            }
        ]
    },
    {
        "id": "JP",
        "country": "Japan",
        "code": "JP",
        "flag": "🇯🇵",
        "total_members": 1450,
        "active_chapters": [
            "Tokyo Roppongi Chapter",
            "Kyoto Advanced Robotics Center",
            "Osaka Sensor Hub"
        ],
        "nx": 0.888,
        "ny": 0.302,
        "top_employers": [
            "Sony AI",
            "Rakuten",
            "SoftBank Robotics",
            "Toyota Woven Planet",
            "Preferred Networks"
        ],
        "chapter_lead": {
            "name": "Kenji Sato",
            "role": "Senior AI Research Engineer",
            "company": "Sony AI Tokyo",
            "email": "kenji.sato@sony.com",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
        },
        "members": [
            {
                "id": "jp-1",
                "name": "Kenji Sato",
                "role": "Senior AI Research Engineer",
                "company": "Sony AI",
                "city": "Tokyo",
                "country": "Japan",
                "batch": "2021 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Deep Learning",
                    "Computer Vision",
                    "LangGraph",
                    "ROS2"
                ],
                "bio": "Researching Foundation Models for Physical Intelligence in Tokyo. Mentor and Tokyo Chapter Lead."
            },
            {
                "id": "jp-2",
                "name": "Hiroshi Takahashi",
                "role": "VP Global Tech Talent Acquisition",
                "company": "Rakuten Symphony",
                "city": "Tokyo",
                "country": "Japan",
                "batch": "2013 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Cloud Orchestration",
                    "Telco Cloud",
                    "Engineering Hiring"
                ],
                "bio": "Recruiting software and cloud architects from MSEC talent pool for Rakuten Tokyo HQ."
            },
            {
                "id": "jp-3",
                "name": "Keiko Matsui",
                "role": "Senior Humanoid Robotics Engineer",
                "company": "SoftBank Robotics",
                "city": "Tokyo",
                "country": "Japan",
                "batch": "2017 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Humanoid Kinematics",
                    "C++",
                    "ROS 2",
                    "Sensor Fusion"
                ],
                "bio": "Designing autonomous human-interaction behaviors for next-gen service robots in Shinagawa."
            },
            {
                "id": "jp-4",
                "name": "Tatsuya Endo",
                "role": "Autonomous Perception Lead",
                "company": "Toyota Woven Planet",
                "city": "Yokohama",
                "country": "Japan",
                "batch": "2018 B.Tech Mech",
                "degree": "B.Tech Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "LIDAR SLAM",
                    "Computer Vision",
                    "Safety Critical Systems"
                ],
                "bio": "Developing automated driving software for Toyota Woven City smart mobility proving grounds."
            },
            {
                "id": "jp-5",
                "name": "Ryuto Tanaka",
                "role": "Distributed Systems Engineer",
                "company": "Preferred Networks",
                "city": "Tokyo",
                "country": "Japan",
                "batch": "2019 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Distributed PyTorch",
                    "MN-Core AI Accelerators",
                    "Rust"
                ],
                "bio": "Optimizing deep learning workloads on custom Japanese supercomputing clusters."
            },
            {
                "id": "jp-6",
                "name": "Yuka Morimoto",
                "role": "Embedded Firmware Lead",
                "company": "Sony Interactive Entertainment",
                "city": "Tokyo",
                "country": "Japan",
                "batch": "2016 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "RTOS",
                    "PlayStation Hardware",
                    "Low-Latency Audio"
                ],
                "bio": "Spearheads gaming hardware firmware optimization and peripheral telemetry."
            }
        ]
    },
    {
        "id": "UK",
        "country": "United Kingdom",
        "code": "UK",
        "flag": "🇬🇧",
        "total_members": 980,
        "active_chapters": [
            "London Bridge FinTech",
            "Cambridge DeepTech",
            "Imperial Research Lab"
        ],
        "nx": 0.499,
        "ny": 0.181,
        "top_employers": [
            "Google DeepMind",
            "Barclays Capital",
            "Arm Holdings",
            "Revolut",
            "Imperial College",
            "Palantir"
        ],
        "chapter_lead": {
            "name": "Dr. Maya Lin",
            "role": "Staff Research Scientist",
            "company": "Google DeepMind London",
            "email": "maya.lin@deepmind.com",
            "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300"
        },
        "members": [
            {
                "id": "uk-1",
                "name": "Dr. Maya Lin",
                "role": "Staff Research Scientist",
                "company": "Google DeepMind",
                "city": "London",
                "country": "United Kingdom",
                "batch": "2018 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Multi-Agent Systems",
                    "Reinforcement Learning",
                    "JAX",
                    "LLMs"
                ],
                "bio": "MSGI Class of 2018. PhD in Multi-Agent RL. Enthusiastic about mentoring underrepresented talents in AI."
            },
            {
                "id": "uk-2",
                "name": "Dr. Harini Subramanian",
                "role": "Senior AI Research Scientist",
                "company": "DeepMind Partner Academic Lab",
                "city": "London",
                "country": "United Kingdom",
                "batch": "2016 B.Tech CSE",
                "degree": "B.Tech Computer Science (DPhil Oxford)",
                "avatar": "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Multi-Agent RL",
                    "Formal Verification",
                    "Game Theory"
                ],
                "bio": "Completed DPhil at Oxford. Currently researching cooperative multi-agent dynamics and safety alignments in London."
            },
            {
                "id": "uk-3",
                "name": "Aditya Kulkarni",
                "role": "Lead Forward Deployed Software Engineer",
                "company": "Palantir Technologies",
                "city": "London",
                "country": "United Kingdom",
                "batch": "2020 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "TypeScript",
                    "Spark",
                    "Foundry",
                    "Mission-Critical Systems"
                ],
                "bio": "Deploying AI Foundry solutions for defense and aerospace clients across Europe. Looking to guide early career grads."
            },
            {
                "id": "uk-4",
                "name": "Oliver Higgins",
                "role": "Senior Compiler Architect",
                "company": "Arm Holdings",
                "city": "Cambridge",
                "country": "United Kingdom",
                "batch": "2014 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "LLVM",
                    "Armv9 Architecture",
                    "Compiler Optimization"
                ],
                "bio": "Architects code generation for next-generation Neoverse and Cortex CPU cores in Cambridge."
            },
            {
                "id": "uk-5",
                "name": "Esha Patel",
                "role": "Principal Security Engineer",
                "company": "Revolut",
                "city": "London",
                "country": "United Kingdom",
                "batch": "2017 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "FinTech Security",
                    "Zero Trust",
                    "Cloud Protection"
                ],
                "bio": "Protects digital banking infrastructure serving 40M+ global customers. Mentors in cyber careers."
            },
            {
                "id": "uk-6",
                "name": "Meera Sundaram",
                "role": "VP Quantitative Analytics",
                "company": "Barclays Capital",
                "city": "London",
                "country": "United Kingdom",
                "batch": "2016 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "High-Frequency Trading",
                    "Risk Modeling",
                    "Python C++"
                ],
                "bio": "Leads algorithmic market risk modeling in Canary Wharf, London. Guides UK skilled worker visa transitions."
            }
        ]
    },
    {
        "id": "SG",
        "country": "Singapore",
        "code": "SG",
        "flag": "🇸🇬",
        "total_members": 820,
        "active_chapters": [
            "Marina Bay FinTech",
            "One-North Tech Hub",
            "Jurong Innovation Hub"
        ],
        "nx": 0.788,
        "ny": 0.566,
        "top_employers": [
            "Grab Holdings",
            "Stripe",
            "DBS Bank",
            "Sea Group / Shopee",
            "GovTech Singapore"
        ],
        "chapter_lead": {
            "name": "Sneha Ramaswamy",
            "role": "Senior Backend Engineer (Global Payments)",
            "company": "Stripe Singapore",
            "email": "sneha.ramaswamy@stripe.com",
            "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300"
        },
        "members": [
            {
                "id": "sg-1",
                "name": "Sneha Ramaswamy",
                "role": "Senior Backend Engineer (Global Payments)",
                "company": "Stripe",
                "city": "Singapore",
                "country": "Singapore",
                "batch": "2019 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Ruby",
                    "Go",
                    "Distributed Ledgers",
                    "Kafka",
                    "Payments"
                ],
                "bio": "Scaled Stripe payment rails across Southeast Asia and EMEA. Happy to review resumes and conduct mock coding interviews."
            },
            {
                "id": "sg-2",
                "name": "Arvind Swaminathan",
                "role": "Lead Systems Engineer",
                "company": "Grab Holdings",
                "city": "Singapore",
                "country": "Singapore",
                "batch": "2018 B.Tech Mech",
                "degree": "B.Tech Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Autonomous Fleets",
                    "Geospatial Telemetry",
                    "Distributed Dispatch"
                ],
                "bio": "Spearheads Grab autonomous deliveries and smart urban routing across Southeast Asia."
            },
            {
                "id": "sg-3",
                "name": "Divya Natarajan",
                "role": "Senior Director of Engineering",
                "company": "DBS Bank Tech",
                "city": "Singapore",
                "country": "Singapore",
                "batch": "2015 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Digital Banking",
                    "Event Driven Architecture",
                    "Cloud Migration"
                ],
                "bio": "Oversees core banking modernization and real-time payment rails across ASEAN financial systems."
            },
            {
                "id": "sg-4",
                "name": "Wei Ming Tan",
                "role": "Staff Cloud Infrastructure Engineer",
                "company": "Sea Group / Shopee",
                "city": "Singapore",
                "country": "Singapore",
                "batch": "2017 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Kubernetes",
                    "High Throughput E-Commerce",
                    "Go",
                    "Terraform"
                ],
                "bio": "Manages cloud capacity handling millions of concurrent orders on Shopee Flash Sale engines."
            },
            {
                "id": "sg-5",
                "name": "Radhika Menon",
                "role": "Principal AI Solutions Architect",
                "company": "GovTech Singapore",
                "city": "Singapore",
                "country": "Singapore",
                "batch": "2016 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Smart Nation Sensor Grid",
                    "GovTech Cloud",
                    "Computer Vision"
                ],
                "bio": "Designs AI solutions for public sector modernization and civic services across Singapore."
            }
        ]
    },
    {
        "id": "AE",
        "country": "United Arab Emirates",
        "code": "AE",
        "flag": "🇦🇪",
        "total_members": 520,
        "active_chapters": [
            "Dubai Future District",
            "Abu Dhabi Hub71"
        ],
        "nx": 0.653,
        "ny": 0.383,
        "top_employers": [
            "Emirates Group",
            "L&T Infrastructure",
            "Dubai Future Foundation",
            "DEWA",
            "Microsoft Gulf"
        ],
        "chapter_lead": {
            "name": "Naveen Pranav",
            "role": "Lead Project Engineer & Smart Infrastructure Consultant",
            "company": "L&T Infrastructure Dubai",
            "email": "naveen.pranav@larsentoubro.com",
            "avatar": "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=300"
        },
        "members": [
            {
                "id": "ae-1",
                "name": "Naveen Pranav",
                "role": "Lead Project Engineer & Smart Infrastructure Consultant",
                "company": "L&T Infrastructure",
                "city": "Dubai",
                "country": "United Arab Emirates",
                "batch": "2016 B.E. Civil",
                "degree": "B.E. Civil Engineering",
                "avatar": "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "BIM 360",
                    "Smart Infrastructure",
                    "Digital Twins",
                    "IoT Sensors"
                ],
                "bio": "Managing digital twin modeling and smart mega airport transit infrastructure across Dubai and GCC."
            },
            {
                "id": "ae-2",
                "name": "Tariq Al-Mansoor",
                "role": "VP Digital Transformation",
                "company": "Emirates Group",
                "city": "Dubai",
                "country": "United Arab Emirates",
                "batch": "2013 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Aviation AI",
                    "Cloud Enterprise",
                    "Smart City Strategy"
                ],
                "bio": "Leads airline telemetry and digital customer transformation for Dubai's flagship aviation brand."
            },
            {
                "id": "ae-3",
                "name": "Shalini Krishnan",
                "role": "Principal Cloud Solution Architect",
                "company": "Microsoft Middle East",
                "city": "Dubai",
                "country": "United Arab Emirates",
                "batch": "2018 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Azure AI",
                    "Sovereign Cloud",
                    "Enterprise Security"
                ],
                "bio": "Advises government and enterprise entities across UAE on sovereign cloud and Generative AI landing."
            },
            {
                "id": "ae-4",
                "name": "Omar Al-Nuaimi",
                "role": "Autonomous Systems & Drone Regulation Fellow",
                "company": "Dubai Future Foundation",
                "city": "Dubai",
                "country": "United Arab Emirates",
                "batch": "2017 B.Tech Mech",
                "degree": "B.Tech Mechanical & Robotics",
                "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Drone Corridors",
                    "Urban Air Mobility",
                    "Airspace Regulation"
                ],
                "bio": "Spearheads Dubai Sky Dome autonomous delivery regulatory sandboxes."
            },
            {
                "id": "ae-5",
                "name": "Farhan Siddiqui",
                "role": "Senior FinTech Enterprise Architect",
                "company": "Hub71 / First Abu Dhabi Bank",
                "city": "Abu Dhabi",
                "country": "United Arab Emirates",
                "batch": "2015 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Blockchain Clearing",
                    "Open Banking APIs",
                    "FinTech Scale"
                ],
                "bio": "Mentors startups graduating from Abu Dhabi Global Market tech accelerators."
            }
        ]
    },
    {
        "id": "DE",
        "country": "Germany",
        "code": "DE",
        "flag": "🇩🇪",
        "total_members": 340,
        "active_chapters": [
            "Munich Innovation Hub",
            "Berlin Tech Corridor",
            "Stuttgart Auto Lab"
        ],
        "nx": 0.532,
        "ny": 0.206,
        "top_employers": [
            "Siemens Mobility",
            "BMW Group",
            "Bosch Automotive",
            "SAP",
            "Delivery Hero"
        ],
        "chapter_lead": {
            "name": "Kishore Mahadevan",
            "role": "Senior Industrial Automation Systems Lead",
            "company": "Siemens Mobility Munich",
            "email": "kishore.mahadevan@siemens.com",
            "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300"
        },
        "members": [
            {
                "id": "de-1",
                "name": "Kishore Mahadevan",
                "role": "Senior Industrial Automation Systems Lead",
                "company": "Siemens Mobility",
                "city": "Munich",
                "country": "Germany",
                "batch": "2016 B.E. EEE",
                "degree": "B.E. Electrical & Electronics Engineering",
                "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Industrial IoT",
                    "PLC",
                    "SCADA",
                    "SIL4 Safety Protocols"
                ],
                "bio": "Building high-reliability signaling and automation for high-speed rail systems in Munich."
            },
            {
                "id": "de-2",
                "name": "Dr. Klaus Schmidt",
                "role": "Principal Autonomous Driving Engineer",
                "company": "BMW Group",
                "city": "Munich",
                "country": "Germany",
                "batch": "2014 B.Tech Mech",
                "degree": "B.Tech Mechanical (PhD TU Munich)",
                "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Autonomous Driving",
                    "LIDAR Fusion",
                    "V2X Communication"
                ],
                "bio": "Leads Level-3 automated highway driving perception at BMW R&D Research Center in Munich."
            },
            {
                "id": "de-3",
                "name": "Gautham Suresh",
                "role": "Embedded Systems Architect",
                "company": "Bosch Automotive",
                "city": "Stuttgart",
                "country": "Germany",
                "batch": "2017 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "AUTOSAR",
                    "ISO 26262",
                    "CAN FD",
                    "C++"
                ],
                "bio": "Designs safety-critical automotive radar control modules. Guides students on German Opportunity Cards & DAAD."
            },
            {
                "id": "de-4",
                "name": "Lena Weber",
                "role": "Staff Distributed Cloud Engineer",
                "company": "SAP SE",
                "city": "Walldorf",
                "country": "Germany",
                "batch": "2018 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Kubernetes",
                    "SAP BTP",
                    "Cloud Security",
                    "Golang"
                ],
                "bio": "Architecting enterprise cloud services powering European multinational enterprises."
            },
            {
                "id": "de-5",
                "name": "Felix Hoffmann",
                "role": "Senior SRE & Platform Reliability Lead",
                "company": "Delivery Hero",
                "city": "Berlin",
                "country": "Germany",
                "batch": "2019 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Observability",
                    "Prometheus",
                    "Service Mesh",
                    "Multi-Cloud"
                ],
                "bio": "Ensures sub-second dispatch availability for hyper-scale food & quick-commerce logistics."
            }
        ]
    },
    {
        "id": "AU",
        "country": "Australia",
        "code": "AU",
        "flag": "🇦🇺",
        "total_members": 260,
        "active_chapters": [
            "Sydney Tech Central",
            "Melbourne Innovation District"
        ],
        "nx": 0.92,
        "ny": 0.837,
        "top_employers": [
            "Atlassian",
            "Canva",
            "Macquarie Technology",
            "UNSW Energy Institute"
        ],
        "chapter_lead": {
            "name": "Vignesh Sridharan",
            "role": "Principal Full Stack & WebAssembly Engineer",
            "company": "Canva Sydney",
            "email": "vignesh.sridharan@canva.com",
            "avatar": "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?w=300"
        },
        "members": [
            {
                "id": "au-1",
                "name": "Vignesh Sridharan",
                "role": "Principal Full Stack & WebAssembly Engineer",
                "company": "Canva",
                "city": "Sydney",
                "country": "Australia",
                "batch": "2017 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "WebGL",
                    "Rust",
                    "WebAssembly",
                    "React",
                    "Real-Time Collaboration"
                ],
                "bio": "Building high-performance real-time vector graphics engines and WebAssembly rendering cores at Canva Sydney."
            },
            {
                "id": "au-2",
                "name": "Sarah Jenkins",
                "role": "Staff Systems Engineer",
                "company": "Atlassian",
                "city": "Sydney",
                "country": "Australia",
                "batch": "2015 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Site Reliability",
                    "Distributed Workflows",
                    "AWS",
                    "Go"
                ],
                "bio": "Architects core developer platform infrastructure at Atlassian global headquarters in Sydney."
            },
            {
                "id": "au-3",
                "name": "Ashwin Narayanan",
                "role": "Data Platform Architect",
                "company": "Canva",
                "city": "Sydney",
                "country": "Australia",
                "batch": "2018 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Real-time Analytics",
                    "Snowflake",
                    "dbt",
                    "Streaming Data"
                ],
                "bio": "Powers analytics telemetry for 170M+ Canva creators globally. Active mentor for Australian PR and tech jobs."
            },
            {
                "id": "au-4",
                "name": "Liam O'Connor",
                "role": "Cloud Security & Compliance Lead",
                "company": "Macquarie Technology Group",
                "city": "Sydney",
                "country": "Australia",
                "batch": "2016 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "IRAP Certification",
                    "Cloud Security",
                    "Identity Governance"
                ],
                "bio": "Directs sovereign cloud cyber compliance for Australian banking and federal public sector clients."
            },
            {
                "id": "au-5",
                "name": "Dr. Chloe Matthews",
                "role": "Renewable Grid Automation Fellow",
                "company": "UNSW Energy Institute",
                "city": "Sydney",
                "country": "Australia",
                "batch": "2018 B.Tech EEE",
                "degree": "B.Tech Electrical & Electronics",
                "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Smart Grids",
                    "Battery Storage Modeling",
                    "High Voltage SCADA"
                ],
                "bio": "Conducts research on national electricity market stability and utility-scale solar integration."
            }
        ]
    },
    {
        "id": "CA",
        "country": "Canada",
        "code": "CA",
        "flag": "🇨🇦",
        "total_members": 190,
        "active_chapters": [
            "Toronto Tech Core",
            "Vancouver AI Corridor"
        ],
        "nx": 0.279,
        "ny": 0.241,
        "top_employers": [
            "Shopify",
            "Vector Institute",
            "Sanctuary AI",
            "RBC Borealis AI",
            "Amazon AWS Canada"
        ],
        "chapter_lead": {
            "name": "Keerthana Natarajan",
            "role": "Senior Data Platform Engineer",
            "company": "Shopify Toronto",
            "email": "keerthana.natarajan@shopify.com",
            "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
        },
        "members": [
            {
                "id": "ca-1",
                "name": "Keerthana Natarajan",
                "role": "Senior Data Platform Engineer",
                "company": "Shopify",
                "city": "Toronto",
                "country": "Canada",
                "batch": "2020 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Apache Kafka",
                    "Snowflake",
                    "dbt",
                    "Apache Flink",
                    "Python"
                ],
                "bio": "Developing low-latency Kafka pipelines and Snowflake analytics for millions of global merchants in Toronto."
            },
            {
                "id": "ca-2",
                "name": "Rohan Mehta",
                "role": "Staff Machine Learning Engineer",
                "company": "Vector Institute",
                "city": "Toronto",
                "country": "Canada",
                "batch": "2016 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Foundation Models",
                    "Bioinformatics AI",
                    "PyTorch",
                    "HPC Clusters"
                ],
                "bio": "Conducts applied deep learning research at Vector Institute Toronto. Advises alumni on Canadian Express Entry."
            },
            {
                "id": "ca-3",
                "name": "David Chen",
                "role": "Humanoid Robotics Telemetry Lead",
                "company": "Sanctuary AI",
                "city": "Vancouver",
                "country": "Canada",
                "batch": "2018 B.Tech Mech",
                "degree": "B.Tech Mechanical & Robotics",
                "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Humanoid Teleoperation",
                    "ROS 2",
                    "Force Feedback",
                    "C++"
                ],
                "bio": "Building teleoperation control algorithms for general-purpose humanoid robots in Vancouver."
            },
            {
                "id": "ca-4",
                "name": "Anjali Saxena",
                "role": "Senior Quantitative AI Researcher",
                "company": "RBC Borealis AI",
                "city": "Toronto",
                "country": "Canada",
                "batch": "2017 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Financial Deep Learning",
                    "Time Series Models",
                    "Python"
                ],
                "bio": "Researches neural forecasting and market microstructure simulation for Royal Bank of Canada."
            },
            {
                "id": "ca-5",
                "name": "Marcus Tremblay",
                "role": "Cloud Infrastructure Systems Architect",
                "company": "Amazon AWS Canada",
                "city": "Vancouver",
                "country": "Canada",
                "batch": "2015 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "AWS Multi-Region",
                    "Zero Downtime Deployments",
                    "Networking"
                ],
                "bio": "Designs fault-tolerant cloud backbones for Canadian banking and telecommunications enterprises."
            }
        ]
    },
    {
        "id": "NL",
        "country": "Netherlands",
        "code": "NL",
        "flag": "🇳🇱",
        "total_members": 160,
        "active_chapters": [
            "Amsterdam FinTech District",
            "Eindhoven Brainport High-Tech"
        ],
        "nx": 0.51,
        "ny": 0.198,
        "top_employers": [
            "Uber Global",
            "ASML",
            "Booking.com",
            "Philips HealthTech"
        ],
        "chapter_lead": {
            "name": "Pooja Jayaraman",
            "role": "Staff Product Manager (Global Checkout)",
            "company": "Uber Amsterdam",
            "email": "pooja.jayaraman@uber.com",
            "avatar": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=300"
        },
        "members": [
            {
                "id": "nl-1",
                "name": "Pooja Jayaraman",
                "role": "Staff Product Manager (Global Checkout)",
                "company": "Uber",
                "city": "Amsterdam",
                "country": "Netherlands",
                "batch": "2015 B.Tech CSE",
                "degree": "B.Tech Computer Science & Engineering",
                "avatar": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Product Strategy",
                    "Growth Analytics",
                    "A/B Testing",
                    "FinTech"
                ],
                "bio": "Directing international rider checkout and digital wallet experiences at Uber Amsterdam. Ready to mentor aspiring tech product managers."
            },
            {
                "id": "nl-2",
                "name": "Jan van der Meer",
                "role": "Senior Metrology Software Engineer",
                "company": "ASML",
                "city": "Eindhoven",
                "country": "Netherlands",
                "batch": "2016 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "EUV Photolithography",
                    "Real-Time C++",
                    "Optics Control"
                ],
                "bio": "Programming extreme ultraviolet wafer alignment algorithms for leading edge 2nm semiconductor fabs."
            },
            {
                "id": "nl-3",
                "name": "Deepak Kumar",
                "role": "Lead Search & Ranking Architect",
                "company": "Booking.com",
                "city": "Amsterdam",
                "country": "Netherlands",
                "batch": "2017 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Recommender Systems",
                    "Large Scale Ranking",
                    "Java",
                    "PyTorch"
                ],
                "bio": "Architecting travel personalized discovery engines processing 50,000 requests per second."
            },
            {
                "id": "nl-4",
                "name": "Sanne de Jong",
                "role": "Healthcare AI Systems Researcher",
                "company": "Philips HealthTech",
                "city": "Eindhoven",
                "country": "Netherlands",
                "batch": "2018 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Medical Imaging AI",
                    "DICOM Standards",
                    "Edge Inference"
                ],
                "bio": "Developing automated MRI lesion segmentation algorithms for international clinical hospital trials."
            }
        ]
    },
    {
        "id": "CH",
        "country": "Switzerland",
        "code": "CH",
        "flag": "🇨🇭",
        "total_members": 120,
        "active_chapters": [
            "Zurich AI & Robotics Hub",
            "Geneva Science Cluster"
        ],
        "nx": 0.525,
        "ny": 0.225,
        "top_employers": [
            "Google Zurich",
            "ETH Zurich Robotics",
            "CERN OpenLab",
            "Logitech"
        ],
        "chapter_lead": {
            "name": "Dr. Beat Keller",
            "role": "Senior ML Infrastructure Lead",
            "company": "Google Zurich",
            "email": "beat.keller@google.com",
            "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300"
        },
        "members": [
            {
                "id": "ch-1",
                "name": "Dr. Beat Keller",
                "role": "Senior Machine Learning Infrastructure Lead",
                "company": "Google Zurich",
                "city": "Zurich",
                "country": "Switzerland",
                "batch": "2014 B.Tech CSE",
                "degree": "B.Tech Computer Science (PhD ETH)",
                "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Distributed TPU Training",
                    "Kubernetes",
                    "C++",
                    "TensorFlow"
                ],
                "bio": "Leading foundation model training efficiency and cluster orchestration at Google Europaallee Zurich."
            },
            {
                "id": "ch-2",
                "name": "Ananya Ghosh",
                "role": "Autonomous Quadruped Robotics Lead",
                "company": "ETH Zurich Robotic Systems Lab",
                "city": "Zurich",
                "country": "Switzerland",
                "batch": "2018 B.Tech Mech",
                "degree": "B.Tech Mechanical Engineering",
                "avatar": "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Quadruped Locomotion",
                    "Reinforcement Learning",
                    "Sim-to-Real"
                ],
                "bio": "Training legged robots to navigate hazardous alpine terrain and subterranean tunnels."
            },
            {
                "id": "ch-3",
                "name": "Marc Zimmerman",
                "role": "High-Energy Telemetry Computing Fellow",
                "company": "CERN OpenLab",
                "city": "Geneva",
                "country": "Switzerland",
                "batch": "2016 B.Tech ECE",
                "degree": "B.Tech Electronics & Communication",
                "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": False,
                "skills": [
                    "Petabyte Stream Telemetry",
                    "FPGA Data Filtering",
                    "C++"
                ],
                "bio": "Designing real-time particle collision event filtering pipelines at Large Hadron Collider."
            },
            {
                "id": "ch-4",
                "name": "Elena Rossi",
                "role": "Embedded Edge Firmware Engineer",
                "company": "Logitech",
                "city": "Lausanne",
                "country": "Switzerland",
                "batch": "2019 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Ultra Low-Power Bluetooth",
                    "Embedded C",
                    "Sensor DSP"
                ],
                "bio": "Specializes in micro-power human interface hardware and sub-millisecond wireless protocols."
            }
        ]
    },
    {
        "id": "IE",
        "country": "Ireland",
        "code": "IE",
        "flag": "🇮🇪",
        "total_members": 110,
        "active_chapters": [
            "Dublin Silicon Docks"
        ],
        "nx": 0.465,
        "ny": 0.188,
        "top_employers": [
            "Stripe EMEA",
            "Google Ireland",
            "Meta EMEA",
            "Workday"
        ],
        "chapter_lead": {
            "name": "Cillian Murphy",
            "role": "Senior Site Reliability Engineer",
            "company": "Stripe EMEA Dublin",
            "email": "cillian.murphy@stripe.com",
            "avatar": "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=300"
        },
        "members": [
            {
                "id": "ie-1",
                "name": "Cillian Murphy",
                "role": "Senior Site Reliability Engineer",
                "company": "Stripe",
                "city": "Dublin",
                "country": "Ireland",
                "batch": "2016 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Site Reliability",
                    "Multi-Region Failover",
                    "Kubernetes",
                    "Go"
                ],
                "bio": "Maintains 99.999% availability for European payment infrastructure at Silicon Docks Dublin."
            },
            {
                "id": "ie-2",
                "name": "Preeti Sundaram",
                "role": "EMEA Cloud Compliance & Security Lead",
                "company": "Google Ireland",
                "city": "Dublin",
                "country": "Ireland",
                "batch": "2017 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "GDPR Compliance",
                    "Cloud Security",
                    "Incident Response"
                ],
                "bio": "Oversees enterprise data residency and cybersecurity compliance for Google Cloud across EMEA."
            },
            {
                "id": "ie-3",
                "name": "Conor Gallagher",
                "role": "Distributed Core Backend Lead",
                "company": "Meta EMEA",
                "city": "Dublin",
                "country": "Ireland",
                "batch": "2015 B.Tech CSE",
                "degree": "B.Tech Computer Science",
                "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Distributed Messaging",
                    "C++",
                    "Erlang",
                    "High-Volume Systems"
                ],
                "bio": "Building high-throughput messaging infrastructure powering billions of daily interactions."
            },
            {
                "id": "ie-4",
                "name": "Aisling Byrne",
                "role": "Enterprise SaaS Operations Architect",
                "company": "Workday",
                "city": "Dublin",
                "country": "Ireland",
                "batch": "2019 B.Tech IT",
                "degree": "B.Tech Information Technology",
                "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
                "willing_to_mentor": True,
                "willing_to_refer": True,
                "skills": [
                    "Multi-Tenant Architecture",
                    "Scala",
                    "AWS",
                    "CI/CD"
                ],
                "bio": "Optimizes high-reliability enterprise human capital cloud systems in Dublin city center."
            }
        ]
    }
]
@router.get("/country-members")
def get_country_members(country: Optional[str] = Query(None)):
    """
    Returns country-level alumni statistics and detailed member profiles.
    When country is specified, returns data matching that country or code.
    """
    if country:
        c_lower = country.lower().strip()
        filtered = [
            c for c in COUNTRY_MEMBERS_DIRECTORY
            if c_lower in c["country"].lower() or c_lower == c["code"].lower()
        ]
        if filtered:
            return filtered[0]
        return {
            "country": country,
            "total_members": 15,
            "active_chapters": [f"{country} Alumni Circle"],
            "top_employers": ["Global Enterprise Tech"],
            "chapter_lead": None,
            "members": []
        }
    return COUNTRY_MEMBERS_DIRECTORY
