"""
CareerBridge Database Seeder for MSGI Nexus
Populates jobs, applications, upcoming technical interviews, and placement announcements.
"""
import datetime
from backend.app.database import SessionLocal
from backend.app.models.all_models import (
    Job, Application, User, Interview, PlacementAnnouncement, JobReferral
)

def seed_careerbridge():
    db = SessionLocal()
    try:
        # Find key users
        student = db.query(User).filter(User.role == "student", User.email == "student@msgi.nexus").first()
        if not student:
            student = db.query(User).filter(User.role == "student").first()

        recruiter = db.query(User).filter(User.role == "recruiter").first()
        alumni = db.query(User).filter(User.role == "alumni").first()
        faculty = db.query(User).filter(User.role == "faculty").first()

        student_id = student.id if student else None
        recruiter_id = recruiter.id if recruiter else None
        alumni_id = alumni.id if alumni else None
        faculty_id = faculty.id if faculty else None

        print(f"Target student ID: {student_id} ({student.email if student else 'None'})")

        # 1. EXPANDED JOBS LIST (20 high-value opportunities)
        all_jobs_data = [
            {
                "title": "Lead AI Systems & Perception Engineer",
                "company": "Sony AI",
                "company_logo": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100",
                "location": "Tokyo, Japan (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "¥11,000,000 - ¥16,500,000 / yr",
                "description": "Architect end-to-end multi-modal neural network perception pipelines for next-generation robotic agents. Work directly with Tokyo AI research fellows on low-latency inference.",
                "requirements": "Python, PyTorch, CUDA, TensorRT, ROS2, C++, Distributed Systems, Docker",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 520
            },
            {
                "title": "Research Scientist — Autonomous Reasoning",
                "company": "Google DeepMind",
                "company_logo": "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100",
                "location": "London, UK / Tokyo (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "£75,000 - £110,000 / yr (₹82 LPA Equiv.)",
                "description": "Investigate frontier reinforcement learning algorithms, tree search reasoning, and agentic planning architectures for complex physical problem solving.",
                "requirements": "Python, JAX, PyTorch, Reinforcement Learning, Mathematical Optimization, Algorithms",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 640
            },
            {
                "title": "Senior CUDA & TensorRT Systems Engineer",
                "company": "Nvidia",
                "company_logo": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=100",
                "location": "Santa Clara, CA / Bengaluru (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "$175,000 - $220,000 / yr (₹45.0 - ₹60.0 LPA)",
                "description": "Engineer low-latency GPU acceleration kernels and deep neural inference graph optimization using TensorRT and CUDA C++ for autonomous edge computing clusters.",
                "requirements": "CUDA, C++, TensorRT, PyTorch, GPU Architecture, Triton, Linux Kernel",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 780
            },
            {
                "title": "CoreOS & Low-Level Systems Runtime Engineer",
                "company": "Apple",
                "company_logo": "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=100",
                "location": "Cupertino, CA / Bengaluru (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "$180,000 - $235,000 / yr (₹48.0 - ₹65.0 LPA)",
                "description": "Build high-performance microkernel drivers, memory isolation frameworks, and unified memory architectures powering Apple Silicon and next-gen OS runtimes.",
                "requirements": "C, C++, Rust, OS Architecture, Concurrency, Virtual Memory, Assembly",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 810
            },
            {
                "title": "Autopilot Navigation & Controls Engineer",
                "company": "Tesla",
                "company_logo": "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100",
                "location": "Palo Alto, CA / Austin, TX (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "$165,000 - $210,000 / yr",
                "description": "Design deterministic path planning, occupancy network integration, and real-time trajectory optimization for Full Self-Driving (FSD) and Optimus humanoid robotics.",
                "requirements": "C++, Python, Controls Theory, SLAM, Occupancy Networks, Trajectory Optimization",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 920
            },
            {
                "title": "Principal Cloud Infrastructure Architect",
                "company": "Microsoft",
                "company_logo": "https://images.unsplash.com/photo-1583321500900-828764eb92a3?w=100",
                "location": "Redmond, WA / Bengaluru (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹42.0 - ₹58.0 LPA",
                "description": "Architect hyperscale Azure AI infrastructure, distributed vector indexing fabrics, and low-latency Kubernetes clusters serving multi-billion token LLM workloads.",
                "requirements": "C#, Go, Python, Azure, Kubernetes, Distributed Storage, Vector DBs",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 490
            },
            {
                "title": "Core Product Architect — Zoho Creator Engine",
                "company": "Zoho Corporation",
                "company_logo": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=100",
                "location": "Chennai, India (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "₹18.0 - ₹28.0 LPA",
                "description": "Architect the low-code DSL compiler, distributed metadata store, and real-time execution engine powering Zoho Creator for millions of enterprise tenants worldwide.",
                "requirements": "Java, C++, Distributed Cache, High-Concurrency RDBMS, DSL Parsing, Linux",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 680
            },
            {
                "title": "Payment Settlement Platform Engineer",
                "company": "Stripe",
                "company_logo": "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100",
                "location": "Singapore / Dublin (Remote)",
                "work_type": "remote",
                "job_type": "full-time",
                "salary_range": "$140,000 - $190,000 / yr (SGD $195,000)",
                "description": "Build idempotent financial ledger services, currency exchange pipelines, and fault-tolerant transaction settlement engines with 99.999% availability.",
                "requirements": "Ruby, Go, Java, PostgreSQL, Kafka, Idempotency, Microservices",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 550
            },
            {
                "title": "Tokyo Autonomous Mobility Intern",
                "company": "Woven by Toyota",
                "company_logo": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=100",
                "location": "Tokyo, Japan (Onsite)",
                "work_type": "onsite",
                "job_type": "internship",
                "salary_range": "¥450,000 / month (Stipend + Housing)",
                "description": "3 to 6-month international internship focused on LiDAR-inertial SLAM and sensor calibration for autonomous commercial fleets in Odaiba, Tokyo.",
                "requirements": "C++, Python, ROS2, Linear Algebra, Point Cloud Library (PCL), Linux",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 890
            },
            {
                "title": "Full-Stack AI Platform Engineer",
                "company": "Rakuten Symphony",
                "company_logo": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100",
                "location": "Bengaluru, India / Tokyo (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹24.0 - ₹34.0 LPA",
                "description": "Build high-performance cloud orchestration platforms and real-time telemetry dashboards for global telecommunications and AI edge infrastructure.",
                "requirements": "Python, FastAPI, TypeScript, React, Kubernetes, PostgreSQL, GraphQL",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 420
            },
            {
                "title": "Edge AI & Robotics Perception Intern",
                "company": "DroneFlow Inc.",
                "company_logo": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
                "location": "San Francisco / Tokyo (Remote)",
                "work_type": "remote",
                "job_type": "internship",
                "salary_range": "$5,000 - $6,800 / month",
                "description": "Develop embedded computer vision inference models for aerial drone survey payloads using Jetson Orin and TensorRT FP16 quantization.",
                "requirements": "Python, OpenCV, PyTorch, C++, TensorRT, Edge Computing",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 510
            },
            {
                "title": "Distributed Systems & Cloud Architect",
                "company": "Amazon Web Services (AWS)",
                "company_logo": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100",
                "location": "Bengaluru, India (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹36.0 - ₹48.0 LPA",
                "description": "Design resilient distributed databases, high-availability caching layers, and fault-tolerant storage engines powering tier-1 AWS cloud services.",
                "requirements": "Java, Go, Python, Distributed Systems, High Availability, Linux Systems, AWS",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 630
            },
            {
                "title": "Real-Time WebGL & Rendering Architect",
                "company": "Canva",
                "company_logo": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100",
                "location": "Sydney, Australia (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "AUD $145,000 - $180,000 / yr",
                "description": "Build high-throughput browser rendering engines, WebAssembly shaders, and GPU-accelerated graphic manipulation components for 150M+ active creators.",
                "requirements": "TypeScript, WebGL, WebGPU, Rust, WebAssembly, Canvas API",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 470
            },
            {
                "title": "Autonomous Rail & Cyber-Physical Systems Lead",
                "company": "Siemens Mobility",
                "company_logo": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=100",
                "location": "Munich, Germany / Bengaluru (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "€78,000 - €96,000 / yr (₹32.0 - ₹44.0 LPA)",
                "description": "Develop fail-safe railway signaling, automated train control (ATO), and industrial IoT telemetry architectures meeting SIL-4 safety standards.",
                "requirements": "C++, Embedded Systems, RTOS, Industrial IoT, CAN bus, Safety-Critical Software",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 390
            },
            {
                "title": "Forward Deployed Software Engineer (AI Platforms)",
                "company": "Palantir Technologies",
                "company_logo": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100",
                "location": "London, UK / New York (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "$160,000 - $205,000 / yr",
                "description": "Deploy Palantir Foundry and AIP enterprise pipelines directly into aerospace, defense, and healthcare partners, solving complex mission-critical data bottlenecks.",
                "requirements": "Java, Python, TypeScript, Spark, Distributed Data, System Architecture",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 720
            },
            {
                "title": "Lithography Precision Control & Embedded Engineer",
                "company": "ASML",
                "company_logo": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=100",
                "location": "Veldhoven, Netherlands / Bengaluru (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "€72,000 - €90,000 / yr",
                "description": "Design extreme ultraviolet (EUV) sub-nanometer wafer positioning algorithms and real-time control software for cutting-edge semiconductor fabrication.",
                "requirements": "C++, MATLAB, Control Systems, Real-Time OS, Nanometer Positioning, Linux",
                "department_affinity": "Mechanical Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 340
            },
            {
                "title": "Merchant Scaled Data Platform Intern",
                "company": "Shopify",
                "company_logo": "https://images.unsplash.com/photo-1556742049-0a67e5572293?w=100",
                "location": "Toronto, Canada (Remote)",
                "work_type": "remote",
                "job_type": "internship",
                "salary_range": "$6,200 - $7,500 / month",
                "description": "Scale real-time Kafka streaming feeds, Trino analytical query engines, and distributed caching clusters handling Black Friday commerce surges.",
                "requirements": "Go, Python, Kafka, Spark, SQL, Distributed Streaming, Docker",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 580
            },
            {
                "title": "Enterprise Cloud Systems SDE",
                "company": "Freshworks",
                "company_logo": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100",
                "location": "Chennai, India (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹16.0 - ₹24.0 LPA",
                "description": "Build high-throughput customer messaging APIs, distributed workflow automation engines, and resilient multi-region database replication architectures.",
                "requirements": "Java, Ruby, AWS, Redis, PostgreSQL, REST APIs, Microservices",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 430
            },
            {
                "title": "Research Engineer — Superalignment & Post-Training",
                "company": "OpenAI",
                "company_logo": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100",
                "location": "San Francisco, CA / London (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "$220,000 - $310,000 / yr",
                "description": "Develop automated alignment evaluators, scalable oversight loops, and reinforcement learning from AI feedback (RLAIF) for frontier reasoning models.",
                "requirements": "Python, PyTorch, RLHF/RLAIF, Transformer Architecture, Distributed Training, Triton",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 990
            },
            {
                "title": "Frontier Model Safety & Interpretability Fellow",
                "company": "Anthropic",
                "company_logo": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100",
                "location": "San Francisco, CA / Remote",
                "work_type": "remote",
                "job_type": "full-time",
                "salary_range": "$210,000 - $290,000 / yr",
                "description": "Map internal dictionary representations in multimodal frontier models using Sparse Autoencoders (SAEs) and causal scrubbing intervention pipelines.",
                "requirements": "Python, PyTorch, Linear Algebra, Sparse Autoencoders, Mechanistic Interpretability, JAX",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 870
            },
            {
                "title": "Distributed MoE Systems & Kernel Architect",
                "company": "DeepSeek AI Lab",
                "company_logo": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100",
                "location": "Singapore / Remote",
                "work_type": "remote",
                "job_type": "full-time",
                "salary_range": "$180,000 - $250,000 / yr (SGD $240,000)",
                "description": "Architect ultra-low latency Multi-head Latent Attention (MLA) and expert routing CUDA kernels for high-throughput Mixture-of-Experts inference clusters.",
                "requirements": "CUDA, C++, Multi-head Latent Attention (MLA), Triton, InfiniBand RDMA, PyTorch",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 940
            },
            {
                "title": "Snapdragon NPU Hexagon Kernel Architect",
                "company": "Qualcomm",
                "company_logo": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
                "location": "Bengaluru, India / San Diego (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹38.0 - ₹52.0 LPA",
                "description": "Design custom microcode compilers and quantized neural network operators targeting Snapdragon Hexagon Vector eXtensions (HVX) for on-device GenAI.",
                "requirements": "C++, Assembly, Hexagon DSP/NPU, INT4/INT8 Quantization, TVM, ONNX Runtime",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 560
            },
            {
                "title": "Neuromorphic & Silicon Photonics Intern",
                "company": "Intel Labs",
                "company_logo": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100",
                "location": "Munich, Germany / Bengaluru (Hybrid)",
                "work_type": "hybrid",
                "job_type": "internship",
                "salary_range": "€4,200 / month (Stipend + Relocation)",
                "description": "6-month research internship modeling spiking neural networks (SNNs) and optical matrix multiplication on Intel Loihi neuromorphic architecture.",
                "requirements": "Python, Spiking Neural Networks (SNN), C++, PyTorch, Computer Architecture, VHDL",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 480
            },
            {
                "title": "Tokyo Connected Fleet Cloud Telemetry Lead",
                "company": "Toyota Motor Corporation",
                "company_logo": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=100",
                "location": "Toyota City / Tokyo, Japan (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "¥10,500,000 - ¥14,000,000 / yr",
                "description": "Build edge-to-cloud telemetry ingest platforms processing high-frequency CAN bus data streams from 10M+ connected hybrid and EV vehicles across Japan.",
                "requirements": "Go, Kafka, AWS IoT, Kubernetes, Time-Series Databases, Automotive CAN, Python",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 670
            },
            {
                "title": "Smart Grid Substation Automation SDE",
                "company": "Hitachi Energy",
                "company_logo": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=100",
                "location": "Chennai, India / Zurich (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹22.0 - ₹32.0 LPA",
                "description": "Engineer IEC 61850 substation automation controllers, synchrophasor PMU telemetry protocols, and real-time power grid protection firmware.",
                "requirements": "C++, Embedded Linux, IEC 61850, SCADA, RTOS, Industrial Protocols",
                "department_affinity": "Electrical & Electronics Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 390
            },
            {
                "title": "Low-Latency Electronic Trading C++ Systems",
                "company": "Goldman Sachs",
                "company_logo": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100",
                "location": "Bengaluru, India / Singapore (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "₹40.0 - ₹55.0 LPA",
                "description": "Develop sub-microsecond algorithmic order routing engines, market data feed handlers (ITCH/FIX), and lock-free concurrency primitives.",
                "requirements": "Modern C++ (C++20), Linux Kernel Bypass (Solarflare/DPDK), Lock-free Queues, Networking (TCP/UDP/Multicast)",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 790
            },
            {
                "title": "Humanoid Robotics & Whole-Body Motion Planning Lead",
                "company": "SoftBank Robotics",
                "company_logo": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100",
                "location": "Tokyo, Japan (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "¥12,000,000 - ¥17,500,000 / yr",
                "description": "Develop whole-body inverse kinematics, model predictive control (MPC), and contact-rich bipedal locomotion for next-generation humanoid service platforms in Tokyo.",
                "requirements": "C++, ROS2, Pinocchio, Model Predictive Control (MPC), Dynamics Simulation, Python, Japanese JLPT N3+",
                "department_affinity": "Mechanical Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 810
            },
            {
                "title": "MN-Core Supercomputing & Custom Silicon Compiler Engineer",
                "company": "Preferred Networks (PFN)",
                "company_logo": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
                "location": "Tokyo, Japan (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "¥11,500,000 - ¥16,000,000 / yr",
                "description": "Optimize custom LLVM/MLIR compiler backends, SIMD vectorization, and memory scheduling for Japan's Green500-winning MN-Core supercomputing accelerators.",
                "requirements": "LLVM, MLIR, C++, Computer Architecture, Compiler Optimization, SIMD, Hardware Emulation",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 730
            },
            {
                "title": "Autonomous Supply Chain & Multi-Agent Optimization Specialist",
                "company": "Fast Retailing / UNIQLO AI",
                "company_logo": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100",
                "location": "Tokyo, Japan (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "¥9,000,000 - ¥13,500,000 / yr",
                "description": "Deploy reinforcement learning and combinatorial optimization algorithms across automated global distribution warehouses and RFID fulfillment centers.",
                "requirements": "Python, Operations Research, Mixed-Integer Linear Programming, Reinforcement Learning, Ray, PyTorch",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 520
            },
            {
                "title": "Edge Vision & Embedded Sensor RTOS Intern",
                "company": "Panasonic Industrial AI",
                "company_logo": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100",
                "location": "Osaka, Japan (Hybrid)",
                "work_type": "hybrid",
                "job_type": "internship",
                "salary_range": "¥4,500,000 - ¥6,200,000 / yr (Stipend + Housing)",
                "description": "6-month research internship developing lightweight quantized CNN models for edge smart camera sensors running on FreeRTOS microcontrollers.",
                "requirements": "C, Embedded C++, FreeRTOS, INT8 Quantization, Microcontrollers, OpenCV, Python",
                "department_affinity": "Electrical & Electronics Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 460
            },
            {
                "title": "Embodied AI & Humanoid Manipulation Research Engineer",
                "company": "Figure AI",
                "company_logo": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100",
                "location": "Sunnyvale, CA / San Francisco (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "$185,000 - $275,000 / yr",
                "description": "Train visuomotor policies, diffusion actor-critic models, and dexterous hand manipulation neural networks for commercial bipedal humanoid robots.",
                "requirements": "Python, PyTorch, Diffusion Policy, Imitation Learning, Mujoco, Isaac Gym, C++",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 920
            },
            {
                "title": "Frontier Model Post-Training & RLHF Systems Lead",
                "company": "Scale AI",
                "company_logo": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100",
                "location": "San Francisco, CA (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "$170,000 - $245,000 / yr",
                "description": "Design distributed Direct Preference Optimization (DPO) and process reward model (PRM) pipelines assessing multi-turn mathematical and coding reasoning.",
                "requirements": "PyTorch, RLHF / DPO, Distributed Training (Deepspeed/FSDP), Python, LLM Evaluation, vLLM",
                "department_affinity": "School of AI & Advanced Computing",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 890
            },
            {
                "title": "Instinct GPU High-Performance Kernel Engineer (ROCm / HIP)",
                "company": "AMD",
                "company_logo": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
                "location": "Austin, TX / San Jose, CA (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "$160,000 - $230,000 / yr",
                "description": "Write fused FlashAttention, grouped gemm, and low-latency all-reduce kernels targeting AMD Instinct MI300X CDNA3 architecture using HIP and Composable Kernel.",
                "requirements": "HIP, C++, ROCm, GPU Architecture, Kernel Tuning, Triton, High-Performance Computing",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 680
            },
            {
                "title": "Lakehouse Distributed Query Engine & Delta Core SDE",
                "company": "Databricks",
                "company_logo": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100",
                "location": "San Francisco, CA / Seattle, WA (Remote)",
                "work_type": "remote",
                "job_type": "full-time",
                "salary_range": "$165,000 - $240,000 / yr",
                "description": "Architect high-performance vectorized query execution (Photon) in C++, Parquet compression, and ACID transaction logs for ultra-scale enterprise lakehouses.",
                "requirements": "Modern C++, Distributed Systems, Vectorized Execution, Apache Spark, Database Internals, Rust",
                "department_affinity": "Information Technology",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 750
            },
            {
                "title": "Neoverse Server CPU & Cortex Microarchitecture Engineer",
                "company": "Arm",
                "company_logo": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100",
                "location": "Cambridge, UK / London (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "£80,000 - £120,000 / yr",
                "description": "Design out-of-order execution pipelines, branch predictors, and cache coherence protocols for next-generation Arm Neoverse V3 server processors.",
                "requirements": "SystemVerilog, Computer Architecture, Out-of-Order Execution, Cache Coherence, UVM, Python, C++",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 610
            },
            {
                "title": "Autonomous Driving Level 4 Sensor Fusion & Telemetry Architect",
                "company": "BMW Group",
                "company_logo": "https://images.unsplash.com/photo-1555353540-64580b51c258?w=100",
                "location": "Munich, Germany (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "€85,000 - €125,000 / yr",
                "description": "Develop high-integrity multi-sensor perception fusion (radar, stereo camera, lidar) and ASIL-D safety telemetry for BMW electric autonomous drive platforms in Munich.",
                "requirements": "C++, Sensor Fusion, Extended Kalman Filters, AUTOSAR, ISO 26262, Linux, ROS2",
                "department_affinity": "Mechanical Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 590
            },
            {
                "title": "Autonomous Satellite Constellation Telemetry & Guidance Lead",
                "company": "Airbus Defence and Space",
                "company_logo": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100",
                "location": "Paris, France / Munich (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "€78,000 - €110,000 / yr",
                "description": "Architect autonomous orbital station-keeping, inter-satellite laser communication telemetry, and fault-detection runtimes for Earth observation constellations.",
                "requirements": "Aerospace Guidance, C++, Orbital Mechanics, Telemetry Protocols, Real-Time Systems, MATLAB",
                "department_affinity": "Mechanical Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 540
            },
            {
                "title": "Petabyte High-Throughput Computing Scientific Data Fellow",
                "company": "CERN",
                "company_logo": "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=100",
                "location": "Geneva, Switzerland / Zurich (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "CHF 88,000 - CHF 115,000 / yr",
                "description": "Build high-throughput exabyte distributed data processing pipelines for the Worldwide LHC Computing Grid (WLCG), processing petabytes per second from particle collisions.",
                "requirements": "C++, Python, High Performance Computing, Distributed Storage (EOS/Ceph), Linux Kernel, Network Optimization",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": alumni_id,
                "is_active": True,
                "views_count": 670
            },
            {
                "title": "Mixed-Signal & Analog Chip Design Verification Engineer",
                "company": "Texas Instruments",
                "company_logo": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100",
                "location": "Bengaluru, India (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "₹26.0 - ₹40.0 LPA",
                "description": "Verify high-precision power management ICs (PMIC) and ADC/DAC converters using Cadence Virtuoso, SystemVerilog Real Number Modeling (RNM), and mixed-signal testbenches.",
                "requirements": "Analog Circuits, Mixed-Signal Verification, SystemVerilog, UVM, Cadence, Python, Circuit Simulation",
                "department_affinity": "Electronics & Communication Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 480
            },
            {
                "title": "Distributed Storage & Hyperconverged Cloud Infrastructure SDE",
                "company": "Nutanix",
                "company_logo": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100",
                "location": "Bengaluru, India (Hybrid)",
                "work_type": "hybrid",
                "job_type": "full-time",
                "salary_range": "₹30.0 - ₹46.0 LPA",
                "description": "Design distributed consensus engines (Paxos/Raft), metadata lookup trees, and deduplicated NVMe storage abstractions for hyperconverged hybrid cloud clusters.",
                "requirements": "Modern C++, Distributed Systems, Linux Storage Stack, Raft/Paxos, Multi-threading, Python",
                "department_affinity": "Computer Science & Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 640
            },
            {
                "title": "Smart City Digital Twin & Edge IoT Infrastructure Lead",
                "company": "L&T Technology Services",
                "company_logo": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100",
                "location": "Chennai, India (Onsite)",
                "work_type": "onsite",
                "job_type": "full-time",
                "salary_range": "₹20.0 - ₹34.0 LPA",
                "description": "Deploy real-time Building Information Modeling (BIM) digital twin platforms with sensor telemetry ingestion for metro transit corridors and smart industrial campuses.",
                "requirements": "IoT Protocols (MQTT/CoAP), BIM, Python, Digital Twins, Edge Computing, Time-Series Databases",
                "department_affinity": "Civil Engineering",
                "recruiter_id": recruiter_id,
                "is_active": True,
                "views_count": 420
            }
        ]

        # Insert or update jobs
        created_jobs = []
        for jdata in all_jobs_data:
            existing = db.query(Job).filter(Job.title == jdata["title"], Job.company == jdata["company"]).first()
            if not existing:
                job_obj = Job(**jdata)
                db.add(job_obj)
                db.flush()
                created_jobs.append(job_obj)
            else:
                for k, v in jdata.items():
                    setattr(existing, k, v)
                created_jobs.append(existing)

        db.commit()
        print(f"Total jobs in DB now: {db.query(Job).count()}")

        # 2. SEED APPLICATIONS FOR STUDENT (Aryan Sen)
        if student_id:
            # Match specific jobs for applications
            sony_job = db.query(Job).filter(Job.company == "Sony AI").first()
            deepmind_job = db.query(Job).filter(Job.company == "Google DeepMind").first()
            nvidia_job = db.query(Job).filter(Job.company == "Nvidia").first()
            apple_job = db.query(Job).filter(Job.company == "Apple").first()
            zoho_job = db.query(Job).filter(Job.company == "Zoho Corporation").first()

            apps_specs = [
                (sony_job, "interview_scheduled", 95, "Passionate about embedded CUDA acceleration and Tokyo physical perception track. Senior Mentor Kenji Sato voucher attached."),
                (deepmind_job, "interview_scheduled", 92, "Focus on multi-agent reinforcement learning and tree-search planning. Authored autonomous systems capstone."),
                (nvidia_job, "assessment", 94, "Extensive CUDA and TensorRT kernel optimization projects with measured 4x speedup on Jetson hardware."),
                (apple_job, "shortlisted", 90, "Deep foundation in operating systems, POSIX concurrency, and low-level C/C++ memory management."),
                (zoho_job, "under_review", 88, "Demonstrated strong mastery in relational database scaling, Java microservices, and compiler design coursework.")
            ]

            saved_apps = {}
            for target_job, status, score, note in apps_specs:
                if not target_job:
                    continue
                app = db.query(Application).filter(
                    Application.job_id == target_job.id,
                    Application.applicant_id == student_id
                ).first()
                if not app:
                    app = Application(
                        job_id=target_job.id,
                        applicant_id=student_id,
                        resume_url="https://storage.msgi.nexus/resumes/aryan_sen.pdf",
                        cover_note=note,
                        status=status,
                        match_score=score,
                        match_reasons=f"Exceptional alignment with {target_job.company} core requirements. Verified student portfolio and Capstone honors.",
                        applied_at=datetime.datetime.utcnow() - datetime.timedelta(days=7)
                    )
                    db.add(app)
                    db.flush()
                else:
                    app.status = status
                    app.match_score = score
                    app.cover_note = note
                saved_apps[target_job.company] = app

            db.commit()
            print(f"Total applications for student: {db.query(Application).filter(Application.applicant_id == student_id).count()}")

            # 3. SEED 4 UPCOMING TECHNICAL INTERVIEWS FOR ARYAN SEN
            # Interview 1: Sony AI
            if "Sony AI" in saved_apps:
                app = saved_apps["Sony AI"]
                existing_int = db.query(Interview).filter(Interview.application_id == app.id).first()
                if not existing_int:
                    int1 = Interview(
                        application_id=app.id,
                        job_id=app.job_id,
                        candidate_id=student_id,
                        recruiter_id=recruiter_id or student_id,
                        title="Sony AI Technical Architecture & Deep Learning Screen",
                        interview_type="technical",
                        scheduled_at=datetime.datetime.utcnow() + datetime.timedelta(days=2, hours=3),
                        timezone="Asia/Tokyo",
                        meeting_link="https://meet.google.com/sony-ai-msec-screen",
                        status="scheduled",
                        feedback="Candidate has verified background in CUDA and PyTorch capstone. Advancing to round 2.",
                        rating=4.9
                    )
                    db.add(int1)

            # Interview 2: Google DeepMind
            if "Google DeepMind" in saved_apps:
                app = saved_apps["Google DeepMind"]
                existing_int = db.query(Interview).filter(Interview.application_id == app.id).first()
                if not existing_int:
                    int2 = Interview(
                        application_id=app.id,
                        job_id=app.job_id,
                        candidate_id=student_id,
                        recruiter_id=recruiter_id or student_id,
                        title="DeepMind Reinforcement Learning & Systems Architecture Round",
                        interview_type="technical",
                        scheduled_at=datetime.datetime.utcnow() + datetime.timedelta(days=5, hours=2),
                        timezone="Europe/London",
                        meeting_link="https://meet.google.com/deepmind-msec-screen",
                        status="scheduled",
                        feedback="High problem-solving aptitude in algorithmic graph search and agentic reasoning.",
                        rating=4.8
                    )
                    db.add(int2)

            # Interview 3: Nvidia
            if "Nvidia" in saved_apps:
                app = saved_apps["Nvidia"]
                existing_int = db.query(Interview).filter(Interview.application_id == app.id).first()
                if not existing_int:
                    int3 = Interview(
                        application_id=app.id,
                        job_id=app.job_id,
                        candidate_id=student_id,
                        recruiter_id=recruiter_id or student_id,
                        title="Nvidia CUDA Architecture & TensorRT Performance Evaluation",
                        interview_type="technical",
                        scheduled_at=datetime.datetime.utcnow() + datetime.timedelta(days=7, hours=4),
                        timezone="America/Los_Angeles",
                        meeting_link="https://meet.google.com/nvidia-msec-cuda",
                        status="scheduled",
                        feedback="Deep dive scheduled on GPU warp scheduling and shared memory bank conflicts.",
                        rating=5.0
                    )
                    db.add(int3)

            # Interview 4: Apple
            if "Apple" in saved_apps:
                app = saved_apps["Apple"]
                existing_int = db.query(Interview).filter(Interview.application_id == app.id).first()
                if not existing_int:
                    int4 = Interview(
                        application_id=app.id,
                        job_id=app.job_id,
                        candidate_id=student_id,
                        recruiter_id=recruiter_id or student_id,
                        title="Apple CoreOS Systems Programming & Concurrency Interview",
                        interview_type="technical",
                        scheduled_at=datetime.datetime.utcnow() + datetime.timedelta(days=10, hours=1),
                        timezone="America/Los_Angeles",
                        meeting_link="https://meet.google.com/apple-msec-coreos",
                        status="scheduled",
                        feedback="Verified expertise in C/C++ memory isolation and low-latency system calls.",
                        rating=4.7
                    )
                    db.add(int4)

            # 4. SEED PLACEMENT ANNOUNCEMENTS
            if faculty_id:
                notices = [
                    (
                        "Sony AI Tokyo Autumn Recruitment Drive 2026 — Phase 1 Registrations Open",
                        "Eligible CSE, IT, and ECE final-year students with CGPA >= 8.5 and verified PyTorch/CUDA coursework are invited to apply for the Tokyo physical intelligence cluster. Direct technical interviews commence next week with sponsored relocation.",
                        "high"
                    ),
                    (
                        "Google Cloud & DeepMind Student Research Fellowships Open",
                        "Dean's briefing on international work permits, London/Tokyo research tracks, and sponsored relocation packages on Friday at 3:00 PM JST in the Autonomous AI Seminar Hall.",
                        "high"
                    ),
                    (
                        "Nvidia Accelerated Computing & CUDA Architecture Screening Drive",
                        "Nvidia University Placement Cell has opened fast-track interview slots for students with demonstrated capstones in GPU kernel development and TensorRT deployment.",
                        "standard"
                    ),
                    (
                        "Zoho Corporation High-Tech Core Engineering Placement Screening",
                        "Zoho Product Engineering hiring committee will conduct on-campus coding rounds for core engineering roles (Creator Engine, ManageEngine, and Catalyst Cloud Platform).",
                        "standard"
                    )
                ]

                for title, content, priority in notices:
                    existing_notice = db.query(PlacementAnnouncement).filter(PlacementAnnouncement.title == title).first()
                    if not existing_notice:
                        ann = PlacementAnnouncement(
                            faculty_id=faculty_id,
                            author_name=faculty.full_name or "Prof. Elena Vance",
                            department="Computer Science & Engineering",
                            title=title,
                            content=content,
                            priority=priority
                        )
                        db.add(ann)

            db.commit()
            print("Successfully committed all interviews and announcements.")

    finally:
        db.close()

if __name__ == "__main__":
    seed_careerbridge()
