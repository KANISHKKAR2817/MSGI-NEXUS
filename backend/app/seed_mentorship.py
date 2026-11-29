import datetime
from sqlalchemy.orm import Session
from backend.app.database import engine, Base, SessionLocal
from backend.app.models.all_models import (
    User,
    MentorshipMatch,
    MentorshipGoal,
    MentorshipMilestone,
    MentorshipSession,
    MentorshipFeedback
)

def seed_mentorship_data():
    db: Session = SessionLocal()
    try:
        aryan = db.query(User).filter(User.email == "student@msgi.nexus").first()
        if not aryan:
            print("Student user aryan not found.")
            return

        kenji = db.query(User).filter(User.email == "alumni@msgi.nexus").first()
        elena_vance = db.query(User).filter(User.email == "faculty@msgi.nexus").first()
        maya_lin = db.query(User).filter(User.email == "alumni2@msgi.nexus").first()
        priya_r = db.query(User).filter(User.email == "priya.ramanathan@msgi.nexus").first()
        karthik_s = db.query(User).filter(User.email == "karthik.sundaram@msgi.nexus").first()

        ren_tanaka = db.query(User).filter(User.email == "ren.tanaka@msgi.nexus").first()
        kavya_nambiar = db.query(User).filter(User.email == "kavya.nambiar@msgi.nexus").first()
        elena_rostova = db.query(User).filter(User.email == "elena.rostova@msgi.nexus").first()
        marcus_vance = db.query(User).filter(User.email == "marcus.vance@msgi.nexus").first()

        rohan = db.query(User).filter(User.email.like("new_student%")).first()

        # Update existing Kenji match or create
        m_kenji = db.query(MentorshipMatch).filter(
            MentorshipMatch.mentor_id == kenji.id,
            MentorshipMatch.mentee_id == aryan.id
        ).first()

        if not m_kenji:
            m_kenji = MentorshipMatch(
                mentor_id=kenji.id,
                mentee_id=aryan.id,
                topic="Tokyo AI Careers, System Architecture & Sony AI Referral Preparation",
                goals="Master Japanese technical interview protocols, optimize distributed inference architectures, and prepare for Tokyo Tier-1 engineering opportunities.",
                category="career_guidance",
                expected_duration="6 months",
                preferred_frequency="Bi-weekly",
                status="active",
                sessions_completed=4,
                next_session="Thursday, Dec 4 • 19:30 JST",
                mentor_rating=4.95,
                shared_notes="Weekly sync notes: Aryan completed the distributed KV cache profiling. Focus next on TensorRT engine optimization and Tokyo high-frequency trading latency bounds."
            )
            db.add(m_kenji)
            db.commit()
            db.refresh(m_kenji)
        else:
            m_kenji.topic = "Tokyo AI Careers, System Architecture & Sony AI Referral Preparation"
            m_kenji.next_session = "Thursday, Dec 4 • 19:30 JST"
            m_kenji.sessions_completed = 4
            m_kenji.status = "active"
            db.commit()

        # Ensure Kenji goals exist
        if db.query(MentorshipGoal).filter(MentorshipGoal.match_id == m_kenji.id).count() == 0:
            g1 = MentorshipGoal(
                match_id=m_kenji.id,
                created_by_id=kenji.id,
                title="Japanese Tech Interview Protocol & System Design",
                description="Deep dive into distributed microservices, consensus protocols, and Tokyo Tier-1 whiteboard interviews.",
                category="Technical Mastery",
                deadline="Dec 20, 2026",
                status="in_progress",
                progress_pct=80,
                mentor_feedback="Superb grasp of Raft consensus and p99 latency trade-offs. Polish Japanese business communication etiquette for final round."
            )
            db.add(g1)
            db.commit()
            db.refresh(g1)

            db.add_all([
                MentorshipMilestone(
                    goal_id=g1.id,
                    title="Distributed Key-Value Store Implementation with Raft",
                    description="Build 3-node cluster in Go with leader election and log compaction",
                    due_date="Nov 15, 2026",
                    is_completed=True,
                    completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=14)
                ),
                MentorshipMilestone(
                    goal_id=g1.id,
                    title="Sony AI Architecture Mock Interview (Whiteboard)",
                    description="Design multi-tenant model inference engine serving 50k QPS",
                    due_date="Nov 28, 2026",
                    is_completed=True,
                    completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=2)
                ),
                MentorshipMilestone(
                    goal_id=g1.id,
                    title="Tokyo AI Tech Referral Packet & Portfolio Submission",
                    description="Finalize dual-language GitHub repository and engineering dossier",
                    due_date="Dec 15, 2026",
                    is_completed=False
                )
            ])
            db.commit()

        # Update Elena Vance match
        m_elena = db.query(MentorshipMatch).filter(
            MentorshipMatch.mentor_id == elena_vance.id,
            MentorshipMatch.mentee_id == aryan.id
        ).first()

        if not m_elena:
            m_elena = MentorshipMatch(
                mentor_id=elena_vance.id,
                mentee_id=aryan.id,
                topic="Neural-Symbolic Multi-Agent Frameworks for Autonomous Systems",
                goals="Formal safety verification of LLM-based autonomous agent policies using linear temporal logic constraints.",
                category="research_guidance",
                expected_duration="6 months",
                preferred_frequency="Weekly",
                status="active",
                sessions_completed=6,
                next_session="Friday, Dec 5 • 14:00 JST",
                mentor_rating=5.0,
                shared_notes="Lab research update: Formal verification proof completed for safety boundary constraints on multi-agent drone coordination."
            )
            db.add(m_elena)
            db.commit()
            db.refresh(m_elena)
        else:
            m_elena.next_session = "Friday, Dec 5 • 14:00 JST"
            m_elena.sessions_completed = 6
            m_elena.status = "active"
            db.commit()

        # Ensure Elena Vance goals
        if db.query(MentorshipGoal).filter(MentorshipGoal.match_id == m_elena.id).count() == 0:
            g2 = MentorshipGoal(
                match_id=m_elena.id,
                created_by_id=elena_vance.id,
                title="IEEE Robotics & Automation Society Paper Formulation",
                description="Co-author peer-reviewed publication on safe reinforcement learning for autonomous swarm robotics.",
                category="Academic Publication",
                deadline="Jan 15, 2027",
                status="in_progress",
                progress_pct=65,
                mentor_feedback="Exceptional experimental methodology in simulation. Proceed to real hardware testbed evaluation in Lab 402."
            )
            db.add(g2)
            db.commit()
            db.refresh(g2)

            db.add_all([
                MentorshipMilestone(
                    goal_id=g2.id,
                    title="Formulate Temporal Logic Constraints for Collision Avoidance",
                    description="Mathematical proof of bounded trajectory envelopes",
                    due_date="Nov 10, 2026",
                    is_completed=True,
                    completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=19)
                ),
                MentorshipMilestone(
                    goal_id=g2.id,
                    title="AirSim High-Fidelity Swarm Simulation Benchmark",
                    description="Simulate 32-agent drone flight in urban canyon environment",
                    due_date="Nov 24, 2026",
                    is_completed=True,
                    completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=5)
                ),
                MentorshipMilestone(
                    goal_id=g2.id,
                    title="Draft Section IV & Experimental Results for IEEE Submission",
                    description="Write LaTeX manuscript and render publication-grade telemetry charts",
                    due_date="Dec 20, 2026",
                    is_completed=False
                )
            ])
            db.commit()

        # 3. Active Mentor: Dr. Maya Lin (Google DeepMind)
        if maya_lin:
            m_maya = db.query(MentorshipMatch).filter(
                MentorshipMatch.mentor_id == maya_lin.id,
                MentorshipMatch.mentee_id == aryan.id
            ).first()
            if not m_maya:
                m_maya = MentorshipMatch(
                    mentor_id=maya_lin.id,
                    mentee_id=aryan.id,
                    topic="Multimodal Foundation Models & Speculative Decoding Architecture",
                    goals="Research speculative decoding methods to accelerate multi-modal transformer token generation with zero accuracy loss.",
                    category="research_guidance",
                    expected_duration="6 months",
                    preferred_frequency="Bi-weekly",
                    status="active",
                    sessions_completed=3,
                    next_session="Monday, Dec 8 • 18:00 JST",
                    mentor_rating=5.0,
                    shared_notes="Discussed draft speculative tree architectures. Aryan's preliminary benchmarks on Gemma-2 9B indicate a 2.4x speedup."
                )
                db.add(m_maya)
                db.commit()
                db.refresh(m_maya)

                g3 = MentorshipGoal(
                    match_id=m_maya.id,
                    created_by_id=maya_lin.id,
                    title="Speculative Decoding Acceleration on JAX / TPU v5e",
                    description="Implement candidate draft tree verification algorithm with KV cache memory reuse.",
                    category="Algorithmic Research",
                    deadline="Jan 20, 2027",
                    status="in_progress",
                    progress_pct=50,
                    mentor_feedback="Promising token acceptance rate (74%). Benchmark against Medusa and Eagle heads next."
                )
                db.add(g3)
                db.commit()
                db.refresh(g3)

                db.add_all([
                    MentorshipMilestone(
                        goal_id=g3.id,
                        title="Draft Model Latency Profiling in JAX",
                        description="Profile FLOPs and memory bandwidth utilization on cloud TPU",
                        due_date="Nov 18, 2026",
                        is_completed=True,
                        completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=11)
                    ),
                    MentorshipMilestone(
                        goal_id=g3.id,
                        title="Tree-Structured Verification Kernel Implementation",
                        description="Write custom Triton kernel for parallel token candidate validation",
                        due_date="Dec 12, 2026",
                        is_completed=False
                    )
                ])

                db.add(MentorshipSession(
                    match_id=m_maya.id,
                    mentor_id=maya_lin.id,
                    mentee_id=aryan.id,
                    title="DeepMind Speculative Decoding Architecture Sync",
                    agenda="Review draft model tree verification kernel and discuss DeepMind London residency pathways.",
                    session_date="2026-12-08",
                    start_time="18:00",
                    end_time="19:00",
                    timezone="Asia/Tokyo",
                    mode="online",
                    meeting_link="https://meet.msgi.nexus/deepmind-mentorship",
                    status="scheduled"
                ))
                db.commit()

        # 4. Active Mentor: Priya Ramanathan (Google Distributed Systems)
        if priya_r:
            m_priya = db.query(MentorshipMatch).filter(
                MentorshipMatch.mentor_id == priya_r.id,
                MentorshipMatch.mentee_id == aryan.id
            ).first()
            if not m_priya:
                m_priya = MentorshipMatch(
                    mentor_id=priya_r.id,
                    mentee_id=aryan.id,
                    topic="High-Throughput Distributed Systems & gRPC Microservices",
                    goals="Design planetary-scale RPC infrastructures, distributed locks with Chubby/ZooKeeper principles, and circuit breakers.",
                    category="technical_architecture",
                    expected_duration="3 months",
                    preferred_frequency="Bi-weekly",
                    status="active",
                    sessions_completed=2,
                    next_session="Wednesday, Dec 10 • 16:00 JST",
                    mentor_rating=4.9,
                    shared_notes="Aryan completed the custom Go gRPC load balancer prototype. Next session will tackle zero-downtime database sharding."
                )
                db.add(m_priya)
                db.commit()
                db.refresh(m_priya)

                g4 = MentorshipGoal(
                    match_id=m_priya.id,
                    created_by_id=priya_r.id,
                    title="Distributed Consensus & Sharded Database Engine",
                    description="Implement distributed two-phase commit with Paxos consensus under partial network partitions.",
                    category="System Architecture",
                    deadline="Dec 28, 2026",
                    status="in_progress",
                    progress_pct=75,
                    mentor_feedback="Excellent architecture diagram and fault injection testing using Jepsen."
                )
                db.add(g4)
                db.commit()
                db.refresh(g4)

                db.add_all([
                    MentorshipMilestone(
                        goal_id=g4.id,
                        title="Implement gRPC Client-Side Balancing & Keepalive Tuning",
                        description="Configure round-robin and outlier detection algorithms",
                        due_date="Nov 12, 2026",
                        is_completed=True,
                        completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=17)
                    ),
                    MentorshipMilestone(
                        goal_id=g4.id,
                        title="Simulate Network Partitions with Toxiproxy & Jepsen",
                        description="Verify split-brain resistance across 5 storage nodes",
                        due_date="Dec 05, 2026",
                        is_completed=False
                    )
                ])

                db.add(MentorshipSession(
                    match_id=m_priya.id,
                    mentor_id=priya_r.id,
                    mentee_id=aryan.id,
                    title="Planetary Distributed Architecture Review",
                    agenda="Review two-phase commit failure recovery protocols and discuss Google L5 engineering rubric.",
                    session_date="2026-12-10",
                    start_time="16:00",
                    end_time="17:00",
                    timezone="Asia/Tokyo",
                    mode="online",
                    meeting_link="https://meet.msgi.nexus/google-systems-mentorship",
                    status="scheduled"
                ))
                db.commit()

        # 5. Active Mentor: Karthik Sundaram (Microsoft Cloud & AI)
        if karthik_s:
            m_karthik = db.query(MentorshipMatch).filter(
                MentorshipMatch.mentor_id == karthik_s.id,
                MentorshipMatch.mentee_id == aryan.id
            ).first()
            if not m_karthik:
                m_karthik = MentorshipMatch(
                    mentor_id=karthik_s.id,
                    mentee_id=aryan.id,
                    topic="Enterprise Agentic Workflows & Multi-Modal Copilot Orchestration",
                    goals="Architect fault-tolerant agent graphs, long-term memory retrieval using Azure AI Search, and human-in-the-loop approvals.",
                    category="career_guidance",
                    expected_duration="4 months",
                    preferred_frequency="Bi-weekly",
                    status="active",
                    sessions_completed=2,
                    next_session="Friday, Dec 12 • 15:30 JST",
                    mentor_rating=5.0,
                    shared_notes="Explored semantic router patterns for dispatching between specialized domain LLMs and deterministic code interpreters."
                )
                db.add(m_karthik)
                db.commit()
                db.refresh(m_karthik)

                g5 = MentorshipGoal(
                    match_id=m_karthik.id,
                    created_by_id=karthik_s.id,
                    title="Production Enterprise Multi-Agent Copilot Architecture",
                    description="Build autonomous workflow engine capable of parallel subagent execution and state checkpoints.",
                    category="Enterprise AI",
                    deadline="Jan 10, 2027",
                    status="in_progress",
                    progress_pct=60,
                    mentor_feedback="Impressive state graph recovery logic. Let's wire in real-time streaming telemetry next."
                )
                db.add(g5)
                db.commit()
                db.refresh(g5)

                db.add_all([
                    MentorshipMilestone(
                        goal_id=g5.id,
                        title="Design LangGraph State Machine with Durable Persistence",
                        description="Implement PostgreSQL checkpoint saver for resuming interrupted agent runs",
                        due_date="Nov 20, 2026",
                        is_completed=True,
                        completed_at=datetime.datetime.utcnow() - datetime.timedelta(days=9)
                    ),
                    MentorshipMilestone(
                        goal_id=g5.id,
                        title="Evaluate Tool-Calling Reliability with Benchmark Harness",
                        description="Test 100 enterprise scenarios with structured schema outputs",
                        due_date="Dec 18, 2026",
                        is_completed=False
                    )
                ])

                db.add(MentorshipSession(
                    match_id=m_karthik.id,
                    mentor_id=karthik_s.id,
                    mentee_id=aryan.id,
                    title="Microsoft Cloud Agentic Systems Check-in",
                    agenda="Review multi-agent DAG serialization, streaming SSE protocol, and discuss Microsoft Redmond interview preparation.",
                    session_date="2026-12-12",
                    start_time="15:30",
                    end_time="16:30",
                    timezone="Asia/Tokyo",
                    mode="online",
                    meeting_link="https://meet.msgi.nexus/microsoft-ai-mentorship",
                    status="scheduled"
                ))
                db.commit()

        # =====================================================================
        # PENDING MENTORSHIP REQUESTS (STATUS = 'requested')
        # =====================================================================
        requests_data = [
            {
                "mentor": ren_tanaka,
                "topic": "Tokyo Autonomous Driving, ROS2 Sensor Fusion & Deep SLAM",
                "goals": "Seeking senior engineering mentorship to prepare for Woven by Toyota automated driving perception tracks. Looking for direct guidance on real-time LiDAR point-cloud clustering, modern C++20 concurrency, and navigating Tokyo engineering team dynamics.",
                "category": "career_guidance",
                "duration": "3 months",
                "frequency": "Bi-weekly"
            },
            {
                "mentor": kavya_nambiar,
                "topic": "AI Safety, RLHF Alignment & Constitutional AI Principles",
                "goals": "Seeking technical guidance on reinforcement learning from human feedback (RLHF), constitutional steering vectors, and evaluating jailbreak resilience for LLM agent deployments in production environments.",
                "category": "research_guidance",
                "duration": "6 months",
                "frequency": "Monthly"
            },
            {
                "mentor": elena_rostova,
                "topic": "Quantum Computing & Hybrid Quantum-Classical Machine Learning",
                "goals": "Final-year capstone project guidance on Variational Quantum Eigensolver (VQE) algorithm simulation with Qiskit, error mitigation techniques, and preparing for quantum software engineering pathways in Europe.",
                "category": "final_year_project",
                "duration": "4 months",
                "frequency": "Bi-weekly"
            },
            {
                "mentor": marcus_vance,
                "topic": "Medical Computer Vision & Clinical Multimodal Diffusion Models",
                "goals": "Academic thesis guidance on generative diffusion models for synthetic 3D MRI reconstruction and clinical protocol alignment with NHS / Oxford partner hospitals.",
                "category": "academic_guidance",
                "duration": "3 months",
                "frequency": "Bi-weekly"
            }
        ]

        for req in requests_data:
            if not req["mentor"]:
                continue
            existing_req = db.query(MentorshipMatch).filter(
                MentorshipMatch.mentor_id == req["mentor"].id,
                MentorshipMatch.mentee_id == aryan.id
            ).first()

            if not existing_req:
                new_match = MentorshipMatch(
                    mentor_id=req["mentor"].id,
                    mentee_id=aryan.id,
                    topic=req["topic"],
                    goals=req["goals"],
                    category=req["category"],
                    expected_duration=req["duration"],
                    preferred_frequency=req["frequency"],
                    status="requested",
                    sessions_completed=0,
                    mentor_rating=5.0
                )
                db.add(new_match)
                db.commit()
                print(f"Added pending request to {req['mentor'].full_name}")
            else:
                existing_req.status = "requested"
                existing_req.topic = req["topic"]
                existing_req.goals = req["goals"]
                db.commit()
                print(f"Updated pending request to {req['mentor'].full_name}")

        # Also add an incoming request for Kenji from student Rohan if available
        if rohan and kenji:
            existing_rohan_kenji = db.query(MentorshipMatch).filter(
                MentorshipMatch.mentor_id == kenji.id,
                MentorshipMatch.mentee_id == rohan.id
            ).first()
            if not existing_rohan_kenji:
                db.add(MentorshipMatch(
                    mentor_id=kenji.id,
                    mentee_id=rohan.id,
                    topic="Computer Vision & Autonomous Perception Mentorship",
                    goals="Looking to understand edge device deployment on Sony Spresense and NVIDIA Jetson, model pruning, and Japanese tech corporate culture.",
                    category="career_guidance",
                    expected_duration="3 months",
                    preferred_frequency="Bi-weekly",
                    status="requested",
                    sessions_completed=0
                ))
                db.commit()
                print("Added incoming request for Kenji Sato from Rohan Deshmukh")

        print("Mentorship seeding completed successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_mentorship_data()
