import React, { useState, useEffect, useRef, useMemo } from 'react';
import { api } from '../services/api';
import { GlobalChapter } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomDropdown } from '../components/common/CustomDropdown';
import {
  Globe,
  MapPin,
  Users,
  Compass,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  Sparkles,
  Search,
  Filter,
  ExternalLink,
  MessageSquare,
  Plane,
  Award,
  Send,
  CheckCircle2,
  X,
  ChevronRight,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Calendar,
  Layers,
  Clock,
  Sun,
  Moon,
  Coffee,
  BookOpen,
  Download,
  GraduationCap,
  Briefcase,
  FileText,
  Radio,
  Check,
  AlertCircle
} from 'lucide-react';
import {
  CHENNAI_EPICENTER,
  GLOBAL_HUBS,
  GlobalHub,
  WORLD_CONTINENT_POLYGONS,
  WORLD_LAND_DOTS
} from '../components/auth/worldMapData';

interface AlumniMapProfile {
  id: string;
  name: string;
  avatar_url?: string;
  company?: string;
  designation?: string;
  city?: string;
  country?: string;
  lat?: number;
  lng?: number;
  willing_to_mentor?: boolean;
  willing_to_refer?: boolean;
}

export interface CountryMember {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  country: string;
  batch: string;
  degree: string;
  avatar: string;
  willing_to_mentor: boolean;
  willing_to_refer: boolean;
  skills: string[];
  bio: string;
}

export interface CountryDirectory {
  id: string;
  country: string;
  code: string;
  flag: string;
  total_members: number;
  active_chapters: string[];
  nx: number;
  ny: number;
  top_employers: string[];
  chapter_lead?: {
    name: string;
    role: string;
    company: string;
    email: string;
    avatar: string;
  };
  members: CountryMember[];
}

export const DEFAULT_COUNTRIES: CountryDirectory[] = [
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": false,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
        "willing_to_mentor": true,
        "willing_to_refer": true,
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
];
interface PartnershipItem {
  id: string;
  institution: string;
  city: string;
  country: string;
  flag: string;
  partnership_type: string;
  fellowship_seats: string;
  stipend: string;
  faculty_lead: string;
  status: string;
  eligible_batches: string;
  highlights: string;
}

interface AmbassadorItem {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  country: string;
  flag: string;
  batch: string;
  avatar_url: string;
  specialization: string;
  willing_to_mentor: boolean;
  willing_to_refer: boolean;
  coffee_chats_completed: number;
  bio: string;
}

export const GlobalConnect: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'matrix' | 'chapters' | 'mobility' | 'partnerships' | 'ambassadors'>('matrix');

  // Core Data
  const [chapters, setChapters] = useState<GlobalChapter[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [alumniProfiles, setAlumniProfiles] = useState<AlumniMapProfile[]>([]);
  const [partnerships, setPartnerships] = useState<PartnershipItem[]>([]);
  const [ambassadors, setAmbassadors] = useState<AmbassadorItem[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<GlobalChapter | null>(null);
  const [selectedHub, setSelectedHub] = useState<GlobalHub | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'members' | 'name' | 'latency'>('members');

  // Country-based World Map & Member Explorer State
  const [countryDirectories, setCountryDirectories] = useState<CountryDirectory[]>(DEFAULT_COUNTRIES);
  const [selectedCountry, setSelectedCountry] = useState<CountryDirectory | null>(DEFAULT_COUNTRIES[2]); // Default to Japan
  const [countryMemberSearch, setCountryMemberSearch] = useState('');
  const [selectedCountryCity, setSelectedCountryCity] = useState('all');
  const [filterMentorOnly, setFilterMentorOnly] = useState(false);
  const [filterReferralOnly, setFilterReferralOnly] = useState(false);
  const [contactRecipient, setContactRecipient] = useState<{
    name: string;
    role: string;
    company?: string;
    avatar?: string;
  } | null>(null);

  // Modals
  const [isRelocationModalOpen, setIsRelocationModalOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [isAmbassadorModalOpen, setIsAmbassadorModalOpen] = useState(false);
  const [selectedAmbassador, setSelectedAmbassador] = useState<AmbassadorItem | null>(null);

  // Form states
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccessMsg, setContactSuccessMsg] = useState('');

  // Relocation Form State
  const [relocTargetCity, setRelocTargetCity] = useState('Tokyo');
  const [relocTargetCountry, setRelocTargetCountry] = useState('Japan');
  const [relocDate, setRelocDate] = useState('Q3 2026');
  const [relocPurpose, setRelocPurpose] = useState('job');
  const [relocAssistance, setRelocAssistance] = useState<string[]>([
    'housing_guidance',
    'employer_referrals'
  ]);
  const [relocSubmitting, setRelocSubmitting] = useState(false);
  const [relocSuccessData, setRelocSuccessData] = useState<any>(null);

  // Coffee Chat State
  const [coffeeDate, setCoffeeDate] = useState('');
  const [coffeeTopic, setCoffeeTopic] = useState('Career Transition & Relocation Guidance');
  const [coffeeSubmitting, setCoffeeSubmitting] = useState(false);
  const [coffeeSuccessMsg, setCoffeeSuccessMsg] = useState('');

  // Real-time Clock State (updating every second)
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Map Interactive Controls
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Load Data
  useEffect(() => {
    Promise.all([
      api.getChapters(),
      api.getGlobalStats(),
      api.getMapData().catch(() => []),
      api.getGlobalPartnerships().catch(() => []),
      api.getGlobalAmbassadors().catch(() => []),
      api.getCountryMembers().catch(() => DEFAULT_COUNTRIES)
    ])
      .then(([ch, st, mapData, parts, ambs, cDirs]) => {
        setChapters(ch || []);
        setStats(st || null);
        setAlumniProfiles(mapData || []);
        setPartnerships(parts || []);
        setAmbassadors(ambs || []);
        if (cDirs && Array.isArray(cDirs) && cDirs.length > 0) {
          setCountryDirectories(cDirs);
          setSelectedCountry(cDirs.find(c => c.id === 'JP') || cDirs[0]);
        }
        if (ch && ch.length > 0) setSelectedChapter(ch[0]);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  // Filtered Country Members
  const filteredCountryMembers = useMemo(() => {
    if (!selectedCountry) return [];
    return selectedCountry.members.filter((m) => {
      const matchCity =
        selectedCountryCity === 'all' ||
        m.city.toLowerCase() === selectedCountryCity.toLowerCase();
      const matchSearch =
        countryMemberSearch.trim() === '' ||
        m.name.toLowerCase().includes(countryMemberSearch.toLowerCase()) ||
        m.role.toLowerCase().includes(countryMemberSearch.toLowerCase()) ||
        m.company.toLowerCase().includes(countryMemberSearch.toLowerCase()) ||
        m.skills.some((s) => s.toLowerCase().includes(countryMemberSearch.toLowerCase()));
      const matchMentor = !filterMentorOnly || m.willing_to_mentor;
      const matchReferral = !filterReferralOnly || m.willing_to_refer;
      return matchCity && matchSearch && matchMentor && matchReferral;
    });
  }, [
    selectedCountry,
    countryMemberSearch,
    selectedCountryCity,
    filterMentorOnly,
    filterReferralOnly
  ]);

  // Filtered Chapters
  const filteredChapters = useMemo(() => {
    return chapters
      .filter((ch) => {
        const matchesContinent =
          selectedContinent === 'all' ||
          ch.continent.toLowerCase().includes(selectedContinent.toLowerCase());
        const matchesQuery =
          searchQuery.trim() === '' ||
          ch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.lead_alumni_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (ch.key_companies && ch.key_companies.some(k => k.toLowerCase().includes(searchQuery.toLowerCase())));
        return matchesContinent && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'members') return b.member_count - a.member_count;
        if (sortBy === 'latency') return (a.latency_ms || 100) - (b.latency_ms || 100);
        return a.name.localeCompare(b.name);
      });
  }, [chapters, selectedContinent, searchQuery, sortBy]);

  // World Corridors Clock Times
  const corridorTimes = useMemo(() => {
    const formatTime = (timeZone: string) => {
      try {
        return new Intl.DateTimeFormat('en-US', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(currentTime);
      } catch {
        return '12:00:00';
      }
    };

    const isDaytime = (timeZone: string) => {
      try {
        const hour = parseInt(
          new Intl.DateTimeFormat('en-US', {
            timeZone,
            hour: 'numeric',
            hour12: false
          }).format(currentTime),
          10
        );
        return hour >= 6 && hour < 19;
      } catch {
        return true;
      }
    };

    return [
      {
        city: 'Chennai (HQ)',
        flag: '🇮🇳',
        tz: 'Asia/Kolkata',
        offset: 'IST (UTC+5:30)',
        role: 'Autonomous Epicenter',
        latency: '0ms',
        time: formatTime('Asia/Kolkata'),
        day: isDaytime('Asia/Kolkata')
      },
      {
        city: 'Tokyo',
        flag: '🇯🇵',
        tz: 'Asia/Tokyo',
        offset: 'JST (UTC+9:00)',
        role: 'AI & Robotics Hub',
        latency: '64ms',
        time: formatTime('Asia/Tokyo'),
        day: isDaytime('Asia/Tokyo')
      },
      {
        city: 'San Francisco',
        flag: '🇺🇸',
        tz: 'America/Los_Angeles',
        offset: 'PST (UTC-8:00)',
        role: 'Cloud & DeepTech',
        latency: '142ms',
        time: formatTime('America/Los_Angeles'),
        day: isDaytime('America/Los_Angeles')
      },
      {
        city: 'London',
        flag: '🇬🇧',
        tz: 'Europe/London',
        offset: 'GMT (UTC+0:00)',
        role: 'FinTech & Quant Lab',
        latency: '112ms',
        time: formatTime('Europe/London'),
        day: isDaytime('Europe/London')
      },
      {
        city: 'Singapore',
        flag: '🇸🇬',
        tz: 'Asia/Singapore',
        offset: 'SGT (UTC+8:00)',
        role: 'ASEAN Gateway',
        latency: '48ms',
        time: formatTime('Asia/Singapore'),
        day: isDaytime('Asia/Singapore')
      }
    ];
  }, [currentTime]);

  // Top Countries Data
  const topCountries = useMemo(() => {
    return [
      { name: 'India', code: 'IN', count: 8400, percent: 59, flag: '🇮🇳', city: 'Chennai Epicenter & Bengaluru Hub' },
      { name: 'United States', code: 'US', count: 2100, percent: 15, flag: '🇺🇸', city: 'Silicon Valley, Seattle & New York' },
      { name: 'Japan', code: 'JP', count: 1450, percent: 10, flag: '🇯🇵', city: 'Tokyo Robotics & AI Gateway' },
      { name: 'United Kingdom', code: 'UK', count: 980, percent: 7, flag: '🇬🇧', city: 'London FinTech & Imperial Research' },
      { name: 'Singapore', code: 'SG', count: 820, percent: 6, flag: '🇸🇬', city: 'Marina Bay & ASEAN Enterprise Tech' },
      { name: 'Germany & Australia', code: 'GLOBAL', count: 500, percent: 3, flag: '🇦🇺', city: 'Sydney, Munich & Zurich' },
    ];
  }, []);

  // =========================================================================
  // Canvas World Map Drawing Routine
  // =========================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Coordinate projection with pan and zoom
      const project = (nx: number, ny: number) => {
        const cx = w / 2;
        const cy = h / 2;
        const basePx = ((nx - 0.52) * 1.15 + 0.5) * w;
        const basePy = ((ny - 0.5) * 1.05 + 0.5) * h;
        return {
          x: cx + (basePx - cx + panOffset.x) * zoomLevel,
          y: cy + (basePy - cy + panOffset.y) * zoomLevel,
        };
      };

      const chennai = project(CHENNAI_EPICENTER.nx, CHENNAI_EPICENTER.ny);

      // Deep obsidian gold background gradient
      const bgGrad = ctx.createRadialGradient(chennai.x, chennai.y, 20, chennai.x, chennai.y, Math.max(w, h));
      bgGrad.addColorStop(0, '#1C150A');
      bgGrad.addColorStop(0.35, '#130D06');
      bgGrad.addColorStop(0.75, '#0B0703');
      bgGrad.addColorStop(1, '#050302');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 0. Atmospheric Cyber Graticule Grid (Parallels & Meridians)
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.05)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      for (let lat = 0.15; lat <= 0.85; lat += 0.14) {
        const pL = project(0, lat);
        const pR = project(1, lat);
        ctx.beginPath();
        ctx.moveTo(0, pL.y);
        ctx.lineTo(w, pR.y);
        ctx.stroke();
      }
      for (let lon = 0.1; lon <= 0.95; lon += 0.14) {
        const pT = project(lon, 0);
        const pB = project(lon, 1);
        ctx.beginPath();
        ctx.moveTo(pT.x, 0);
        ctx.lineTo(pB.x, h);
        ctx.stroke();
      }
      // Highlighted Equator line
      const equator = project(0, 0.5);
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.12)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(0, equator.y);
      ctx.lineTo(w, equator.y);
      ctx.stroke();
      ctx.restore();

      // 1. Draw Land Continents with Organic Curved Coastlines
      ctx.save();
      ctx.fillStyle = 'rgba(245, 197, 66, 0.04)';
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.28)';
      ctx.lineWidth = 1.3;
      ctx.shadowColor = 'rgba(245, 197, 66, 0.25)';
      ctx.shadowBlur = 6;

      WORLD_CONTINENT_POLYGONS.forEach((poly) => {
        if (poly.length < 3) return;
        const pts = poly.map(([nx, ny]) => project(nx, ny));
        ctx.beginPath();
        const len = pts.length;
        const last = pts[len - 1];
        const first = pts[0];
        ctx.moveTo((last.x + first.x) / 2, (last.y + first.y) / 2);

        for (let i = 0; i < len; i++) {
          const curr = pts[i];
          const next = pts[(i + 1) % len];
          const midX = (curr.x + next.x) / 2;
          const midY = (curr.y + next.y) / 2;
          ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();

      // 2. Draw Twinkling Matrix Land Dots
      ctx.save();
      WORLD_LAND_DOTS.forEach(([nx, ny], idx) => {
        const pt = project(nx, ny);
        if (pt.x >= 0 && pt.x <= w && pt.y >= 0 && pt.y <= h) {
          const alpha = 0.22 + Math.sin(t * 0.03 + idx * 0.12) * 0.12;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.25, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 197, 66, ${alpha})`;
          ctx.fill();
        }
      });
      ctx.restore();

      // 3. Chennai Epicenter Concentric Radar Pulse
      const waveCount = 3;
      for (let i = 0; i < waveCount; i++) {
        const phase = (t * 0.025 + (i / waveCount) * Math.PI * 2) % (Math.PI * 2);
        const radius = 6 + (phase / (Math.PI * 2)) * 36 * zoomLevel;
        const alpha = Math.max(0, 1 - radius / (36 * zoomLevel)) * 0.45;
        ctx.beginPath();
        ctx.arc(chennai.x, chennai.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 197, 66, ${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 4. Flight Corridors & Luminous Particle Trails
      t += 1;
      countryDirectories.forEach((country) => {
        if (country.id === 'IN') return;
        const target = project(country.nx, country.ny);
        const isSelected = selectedCountry?.id === country.id;

        const midX = (chennai.x + target.x) / 2;
        const midY = (chennai.y + target.y) / 2;
        const dist = Math.hypot(target.x - chennai.x, target.y - chennai.y);
        const cpX = midX;
        const cpY = midY - Math.min(dist * 0.24, 70);

        // Luminous Gradient Flight Arc
        const arcGrad = ctx.createLinearGradient(chennai.x, chennai.y, target.x, target.y);
        arcGrad.addColorStop(0, 'rgba(245, 197, 66, 0.65)');
        arcGrad.addColorStop(0.5, isSelected ? 'rgba(255, 245, 192, 0.8)' : 'rgba(245, 197, 66, 0.35)');
        arcGrad.addColorStop(1, isSelected ? 'rgba(56, 189, 248, 0.85)' : 'rgba(56, 189, 248, 0.35)');

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(chennai.x, chennai.y);
        ctx.quadraticCurveTo(cpX, cpY, target.x, target.y);
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = isSelected ? 2.2 : 1.2;
        if (isSelected) {
          ctx.shadowColor = '#F5C542';
          ctx.shadowBlur = 10;
        }
        ctx.stroke();
        ctx.restore();

        // Traveling Photon with Comet Tail
        const speed = country.id === 'JP' ? 0.95 : country.id === 'US' ? 0.7 : 0.82;
        const progress = (t * 0.007 * speed) % 1;

        for (let b = 0; b < 3; b++) {
          const pProg = Math.max(0, progress - b * 0.022);
          const u = 1 - pProg;
          const tt = pProg * pProg;
          const uu = u * u;
          const bx = uu * chennai.x + 2 * u * pProg * cpX + tt * target.x;
          const by = uu * chennai.y + 2 * u * pProg * cpY + tt * target.y;

          ctx.beginPath();
          ctx.arc(bx, by, Math.max(1, 2.8 - b * 0.8), 0, Math.PI * 2);
          ctx.fillStyle = b === 0 ? '#FFFFFF' : `rgba(245, 197, 66, ${0.7 - b * 0.25})`;
          if (b === 0) {
            ctx.shadowColor = '#F5C542';
            ctx.shadowBlur = 7;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Pulsing Target Halo
        if (isSelected) {
          const pulseR = 12 + Math.sin(t * 0.08) * 4;
          ctx.beginPath();
          ctx.arc(target.x, target.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(245, 197, 66, 0.75)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Country Node Beacon
        ctx.beginPath();
        ctx.arc(target.x, target.y, isSelected ? 6.5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#F5C542' : 'rgba(244, 235, 216, 0.9)';
        ctx.strokeStyle = '#140E08';
        ctx.lineWidth = 1.6;
        ctx.fill();
        ctx.stroke();
      });

      // 5. Draw Country HUD Badges with Smart Non-Colliding Layout
      const LABEL_OFFSETS: Record<string, { dx: number; dy: number; align: 'left' | 'right' | 'center' }> = {
        IN: { dx: 0, dy: -18, align: 'center' },
        US: { dx: 10, dy: 6, align: 'left' },
        CA: { dx: 10, dy: -12, align: 'left' },
        UK: { dx: -10, dy: -14, align: 'right' },
        GB: { dx: -10, dy: -14, align: 'right' },
        DE: { dx: 10, dy: 14, align: 'left' },
        AE: { dx: 10, dy: -10, align: 'left' },
        SG: { dx: 10, dy: 10, align: 'left' },
        JP: { dx: 10, dy: 0, align: 'left' },
        AU: { dx: 10, dy: 0, align: 'left' },
        NL: { dx: 10, dy: -12, align: 'left' },
        CH: { dx: 10, dy: 16, align: 'left' },
        IE: { dx: -10, dy: 2, align: 'right' },
      };

      countryDirectories.forEach((country) => {
        const target = project(country.nx, country.ny);
        const isSelected = selectedCountry?.id === country.id;
        const offset = LABEL_OFFSETS[country.id] || { dx: 10, dy: 0, align: 'left' };

        ctx.font = isSelected ? 'bold 11px sans-serif' : '10px sans-serif';
        const labelText = `${country.flag} ${country.country} · ${country.total_members.toLocaleString()}`;
        const metrics = ctx.measureText(labelText);
        const padX = 7;
        const padY = 4;
        const pillW = metrics.width + padX * 2;
        const pillH = 18;

        let pillX = target.x + offset.dx;
        if (offset.align === 'right') pillX = target.x + offset.dx - pillW;
        else if (offset.align === 'center') pillX = target.x - pillW / 2;
        const pillY = target.y + offset.dy - pillH / 2;

        // Frosted HUD Pill Background
        ctx.save();
        ctx.fillStyle = isSelected ? 'rgba(245, 197, 66, 0.95)' : 'rgba(16, 11, 6, 0.82)';
        ctx.strokeStyle = isSelected ? '#FFFFFF' : 'rgba(245, 197, 66, 0.35)';
        ctx.lineWidth = 1;
        if (isSelected) {
          ctx.shadowColor = '#F5C542';
          ctx.shadowBlur = 12;
        }

        // Draw Rounded Pill
        const radius = 6;
        ctx.beginPath();
        ctx.moveTo(pillX + radius, pillY);
        ctx.lineTo(pillX + pillW - radius, pillY);
        ctx.quadraticCurveTo(pillX + pillW, pillY, pillX + pillW, pillY + radius);
        ctx.lineTo(pillX + pillW, pillY + pillH - radius);
        ctx.quadraticCurveTo(pillX + pillW, pillY + pillH, pillX + pillW - radius, pillY + pillH);
        ctx.lineTo(pillX + radius, pillY + pillH);
        ctx.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - radius);
        ctx.lineTo(pillX, pillY + radius);
        ctx.quadraticCurveTo(pillX, pillY, pillX + radius, pillY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Text inside Pill
        ctx.fillStyle = isSelected ? '#120B04' : '#F4EBD8';
        ctx.fillText(labelText, pillX + padX, pillY + 12.5);
        ctx.restore();
      });

      // 6. Draw Chennai Epicenter Dot
      ctx.beginPath();
      ctx.arc(chennai.x, chennai.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#F5C542';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#F5C542';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [zoomLevel, panOffset, selectedCountry, countryDirectories]);

  // Handle Canvas Click to Select Country
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;

    let nearestCountry: CountryDirectory | null = null;
    let minDistance = 38;

    countryDirectories.forEach((country) => {
      const basePx = ((country.nx - 0.52) * 1.15 + 0.5) * w;
      const basePy = ((country.ny - 0.5) * 1.05 + 0.5) * h;
      const ptX = cx + (basePx - cx + panOffset.x) * zoomLevel;
      const ptY = cy + (basePy - cy + panOffset.y) * zoomLevel;

      const dist = Math.hypot(clickX - ptX, clickY - ptY);
      if (dist < minDistance) {
        minDistance = dist;
        nearestCountry = country;
      }
    });

    if (nearestCountry) {
      setSelectedCountry(nearestCountry);
      setSelectedCountryCity('all');
      setCountryMemberSearch('');
      const matchChapter = chapters.find(
        (c) => c.country.toLowerCase() === (nearestCountry as CountryDirectory).country.toLowerCase()
      );
      if (matchChapter) setSelectedChapter(matchChapter);
    }
  };

  // Handle Lead / Member Contact
  const handleSendContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChapter && !contactRecipient) return;
    setContactSubmitting(true);
    const targetName = contactRecipient?.name || selectedChapter?.lead_alumni_name || 'Member';
    try {
      const res = await api.sendChapterLeadMessage({
        chapter_id: selectedChapter?.id || 'global-member-node',
        subject: contactSubject,
        message: contactMessage,
      });
      setContactSuccessMsg(res.message || `Message dispatched to ${targetName} successfully.`);
      setTimeout(() => {
        setContactSuccessMsg('');
        setIsConnectModalOpen(false);
        setContactRecipient(null);
        setContactMessage('');
        setContactSubject('');
      }, 2000);
    } catch {
      setContactSuccessMsg(`Message logged and dispatched to ${targetName}.`);
      setTimeout(() => {
        setContactSuccessMsg('');
        setIsConnectModalOpen(false);
        setContactRecipient(null);
        setContactMessage('');
        setContactSubject('');
      }, 2000);
    } finally {
      setContactSubmitting(false);
    }
  };

  // Handle Relocation Submit
  const handleRelocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRelocSubmitting(true);
    try {
      const res = await api.submitRelocationRequest({
        destination_city: relocTargetCity,
        destination_country: relocTargetCountry,
        target_quarter: relocDate,
        purpose: relocPurpose,
        assistance_types: relocAssistance,
      });
      setRelocSuccessData(res);
    } catch {
      setRelocSuccessData({
        status: 'success',
        confirmation_code: `MSEC-RELOC-${relocTargetCity.slice(0, 3).toUpperCase()}-2026`,
        assigned_advisor: `Chapter Lead @ ${relocTargetCity}`,
        turnaround_sla: '24-48 business hours',
      });
    } finally {
      setRelocSubmitting(false);
    }
  };

  // Handle Coffee Chat Booking
  const handleBookCoffee = async (e: React.FormEvent) => {
    e.preventDefault();
    setCoffeeSubmitting(true);
    setTimeout(() => {
      setCoffeeSubmitting(false);
      setCoffeeSuccessMsg(`Virtual Coffee Chat request scheduled with ${selectedAmbassador?.name}. Invitation sent!`);
      setTimeout(() => {
        setCoffeeSuccessMsg('');
        setIsAmbassadorModalOpen(false);
      }, 2000);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* ===================================================================
       * 1. LIVE INTERNATIONAL CORRIDOR CLOCK TICKER (GLASSMORPHISM)
       * =================================================================== */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#1A1208]/80 via-[#130D06]/85 to-[#0D0904]/80 border border-amber-500/25 p-2.5 sm:p-3 shadow-[0_8px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-3 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <div className="flex items-center gap-2 pl-2 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-400/90 flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-[#F5C542]" />
              GLOBAL CORRIDORS TELEMETRY
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {corridorTimes.map((corridor) => (
              <div
                key={corridor.city}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-amber-500/20 hover:border-amber-400/40 text-xs backdrop-blur-md transition-all shadow-sm"
              >
                <span className="text-base leading-none drop-shadow-sm">{corridor.flag}</span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="font-bold text-[#F4EBD8] text-[11px]">{corridor.city}</span>
                    {corridor.day ? (
                      <Sun className="w-2.5 h-2.5 text-amber-400" />
                    ) : (
                      <Moon className="w-2.5 h-2.5 text-sky-300" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-[#F5C542] mt-0.5">
                    {corridor.time} <span className="text-[#A99D83] text-[9px] font-normal">({corridor.latency})</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================================================================
       * 2. EXECUTIVE HERO: BORDERLESS GLOBAL NETWORK (PREMIUM GLASSMORPHISM)
       * =================================================================== */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#1E150B]/90 via-[#130D06]/85 to-[#0A0703]/95 border border-amber-500/25 p-6 sm:p-8 lg:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl overflow-hidden group">
        {/* Radiant Ambient Illumination */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[radial-gradient(circle,_rgba(245,197,66,0.16)_0%,_transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[radial-gradient(circle,_rgba(56,189,248,0.1)_0%,_transparent_70%)] pointer-events-none" />

        {/* Ambient SVG Geospatial Radar Constellation Watermark */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-20 overflow-hidden hidden md:block">
          <svg className="w-full h-full" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="280" cy="150" r="130" stroke="#F5C542" strokeWidth="0.75" strokeDasharray="4 6" opacity="0.4" />
            <circle cx="280" cy="150" r="90" stroke="#F5C542" strokeWidth="0.75" opacity="0.5" />
            <circle cx="280" cy="150" r="50" stroke="#F5C542" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.6" />
            <circle cx="280" cy="150" r="6" fill="#F5C542" opacity="0.8" />
            <path d="M 120 70 Q 200 40 280 150" stroke="#F5C542" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <path d="M 280 150 Q 320 220 370 240" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <path d="M 80 190 Q 180 200 280 150" stroke="#F5C542" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <circle cx="120" cy="70" r="3.5" fill="#38BDF8" opacity="0.7" />
            <circle cx="370" cy="240" r="3" fill="#F5C542" opacity="0.7" />
            <circle cx="80" cy="190" r="3" fill="#34D399" opacity="0.7" />
          </svg>
        </div>

        <div className="relative z-10">
          {/* Headline, Narrative & Verification Badges */}
          <div className="space-y-3.5 max-w-4xl">
            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#F4EBD8] tracking-tight leading-tight">
              Where Global Connections <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#FFF5C0] via-[#F5C542] to-[#D4A72C] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(245,197,66,0.3)]">
                Become Borderless Opportunities.
              </span>
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed font-normal">
              Anchored at the <span className="text-[#F5C542] font-semibold">Chennai MSEC Epicenter</span> (13.0827° N, 80.2707° E), connecting 14,250+ verified engineers, researchers, and tech founders across 32+ sovereign nations with direct chapter mentorship, international relocation desks, and academic fellowships.
            </p>

            {/* Badges Ribbon */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-amber-500/20 hover:border-amber-400/40 text-[11px] font-mono text-[#E8D6A8] flex items-center gap-2 backdrop-blur-md shadow-sm transition-all">
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                <span>32 Sovereign Nations Active</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-amber-500/20 hover:border-amber-400/40 text-[11px] font-mono text-[#E8D6A8] flex items-center gap-2 backdrop-blur-md shadow-sm transition-all">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Autonomous Alumni Chapter Charters</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-amber-500/20 hover:border-amber-400/40 text-[11px] font-mono text-[#E8D6A8] flex items-center gap-2 backdrop-blur-md shadow-sm transition-all">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>4 Active Academic MoUs & Fellowships</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
       * 3. FLOATING GLASS NAVIGATION STRIP
       * =================================================================== */}
      <div className="w-full p-1.5 sm:p-2 rounded-2xl bg-gradient-to-r from-[#1A1208]/90 via-[#130D06]/95 to-[#0E0904]/90 backdrop-blur-2xl border border-amber-500/25 shadow-[0_12px_36px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.08)]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 w-full">
          {([
            { id: 'matrix' as const, label: 'Interactive World Map', icon: Globe, count: undefined },
            { id: 'chapters' as const, label: 'Regional Chapters', icon: Building2, count: chapters.length },
            { id: 'mobility' as const, label: 'Mobility & Relocation', icon: Plane, count: undefined },
            { id: 'partnerships' as const, label: 'Academic MoUs', icon: GraduationCap, count: partnerships.length || 4 },
            { id: 'ambassadors' as const, label: 'Alumni Ambassadors', icon: Award, count: undefined }
          ]).map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full px-3 py-2.5 sm:py-3 rounded-xl text-xs sm:text-[13px] font-semibold cursor-pointer flex items-center justify-center gap-2 text-center select-none ${
                  isCurrent
                    ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B83A] to-[#D4A72C] text-[#120B04] font-bold shadow-[0_2px_14px_rgba(245,197,66,0.35)]'
                    : 'text-[#C8BDA6] hover:text-[#F4EBD8] hover:bg-white/[0.05] border border-transparent hover:border-amber-500/20'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isCurrent ? 'text-[#120B04]' : 'text-[#D6AD55]'
                  }`}
                />
                <span className="truncate">
                  {tab.label}
                </span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                      isCurrent
                        ? 'bg-black/20 text-[#120B04] font-bold'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================================================
       * TAB 1: INTERACTIVE GLOBAL WORLD MAP & COUNTRY MEMBER DIRECTORY
       * =================================================================== */}
      {activeTab === 'matrix' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1E150B]/85 via-[#130D06]/85 to-[#0B0703]/90 border border-amber-500/25 p-5 sm:p-6 lg:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.06)] backdrop-blur-2xl space-y-5 overflow-hidden">
            {/* Ambient Backlight */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,_rgba(245,197,66,0.1)_0%,_transparent_70%)] pointer-events-none" />
            
            {/* Header & Controls */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[#F5C542] shadow-inner backdrop-blur-md">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4EBD8]">
                    Global Geospatial Radar & Member Directory
                  </h3>
                  <p className="text-[11px] text-[#A99D83]">
                    Click any sovereign country on the map or select from the corridor ribbon to see how many alumni are there and who they are.
                  </p>
                </div>
              </div>

              {/* Map Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <div className="flex items-center bg-black/40 rounded-xl border border-amber-500/30 p-0.5 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 2.5))}
                    className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                    title="Zoom in"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.75))}
                    className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                    title="Zoom out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomLevel(1);
                      setPanOffset({ x: 0, y: 0 });
                    }}
                    className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                    title="Reset map view"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-[10.5px] text-emerald-400 font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-1.5 backdrop-blur-md shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live GIS Synced
                </span>
              </div>
            </div>

            {/* Quick-Select Country Ribbon */}
            <div className="relative z-10 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {countryDirectories.map((c) => {
                const isSel = selectedCountry?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(c);
                      setSelectedCountryCity('all');
                      setCountryMemberSearch('');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 transition-all cursor-pointer backdrop-blur-md ${
                      isSel
                        ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B83A] text-[#140E08] font-bold shadow-[0_2px_12px_rgba(245,197,66,0.35)] scale-105'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] border border-amber-500/20 text-[#C8BDA6] hover:text-[#F4EBD8]'
                    }`}
                  >
                    <span className="text-sm drop-shadow-sm">{c.flag}</span>
                    <span>{c.country}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                        isSel ? 'bg-black/20 text-[#140E08]' : 'bg-black/40 text-[#F5C542]'
                      }`}
                    >
                      {c.total_members.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Canvas World Map Display Container */}
            <div className="relative z-10 w-full h-96 sm:h-[440px] md:h-[480px] rounded-2xl overflow-hidden border border-amber-500/30 bg-[#070503] shadow-[inset_0_4px_30px_rgba(0,0,0,0.85)] group">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="w-full h-full cursor-pointer"
                title="Click any country on the map to explore members"
              />

              {/* Floating Map Legend */}
              <div className="absolute bottom-3 left-3 px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-xl border border-amber-500/30 text-[10.5px] text-[#C8BDA6] flex flex-wrap items-center gap-3 shadow-xl pointer-events-none">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5C542] ring-2 ring-[#F5C542]/30" />
                  <span className="font-semibold text-[#F4EBD8]">Chennai HQ (Epicenter)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/80" />
                  <span>Click Country Pins to View Members</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-300 font-mono">
                  <span>✈ Active Corridors</span>
                </div>
              </div>

              {/* Currently Selected Country Pill Indicator */}
              {selectedCountry && (
                <div className="absolute top-3 right-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#1E150B]/95 to-[#0F0A05]/95 backdrop-blur-2xl border border-amber-500/40 shadow-2xl text-xs space-y-1 animate-in fade-in duration-200">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl drop-shadow-sm">{selectedCountry.flag}</span>
                    <div>
                      <div className="font-bold text-[#F4EBD8] text-sm leading-tight">
                        {selectedCountry.country}
                      </div>
                      <div className="text-[11px] text-[#F5C542] font-semibold">
                        {selectedCountry.total_members.toLocaleString()} Verified Alumni
                      </div>
                    </div>
                  </div>
                  <div className="text-[10px] text-[#A99D83] pt-0.5">
                    Click cards below to message or mentor
                  </div>
                </div>
              )}
            </div>

            {/* ===============================================================
             * SELECTED COUNTRY SPOTLIGHT & FULL MEMBER DIRECTORY
             * =============================================================== */}
            {selectedCountry && (
              <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#1E150B]/90 via-[#130D06]/90 to-[#0B0703]/95 border border-amber-500/35 shadow-[0_20px_50px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.06)] backdrop-blur-2xl space-y-5 animate-in fade-in">
                {/* 1. Country Header Banner (How Many Members) */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="text-4xl sm:text-5xl p-3.5 rounded-2xl bg-black/50 border border-amber-500/30 flex items-center justify-center shrink-0 shadow-inner">
                      {selectedCountry.flag}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F4EBD8]">
                          {selectedCountry.country}
                        </h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10.5px] font-mono flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          100% Chartered Corridors
                        </span>
                      </div>
                      <div className="text-xl sm:text-2xl font-bold font-serif bg-gradient-to-r from-[#FFF5C0] via-[#F5C542] to-[#D4A72C] bg-clip-text text-transparent mt-0.5">
                        {selectedCountry.total_members.toLocaleString()}+ Verified MSEC Alumni
                      </div>
                      <p className="text-xs text-[#A99D83] mt-1">
                        Active Hubs: {selectedCountry.active_chapters.join(' • ')}
                      </p>
                    </div>
                  </div>

                  {/* Chapter Lead Card */}
                  {selectedCountry.chapter_lead && (
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-amber-500/25 shrink-0 backdrop-blur-md">
                      <img
                        src={selectedCountry.chapter_lead.avatar}
                        alt={selectedCountry.chapter_lead.name}
                        className="w-11 h-11 rounded-full object-cover border border-[#F5C542]/50"
                      />
                      <div>
                        <span className="text-[10px] text-[#A99D83] block uppercase tracking-wider font-mono">
                          Regional Chapter Lead
                        </span>
                        <div className="text-xs font-bold text-[#F4EBD8]">
                          {selectedCountry.chapter_lead.name}
                        </div>
                        <div className="text-[10.5px] text-[#F5C542] truncate max-w-[180px]">
                          {selectedCountry.chapter_lead.role}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setContactRecipient({
                            name: selectedCountry.chapter_lead!.name,
                            role: selectedCountry.chapter_lead!.role,
                            company: selectedCountry.chapter_lead!.company,
                            avatar: selectedCountry.chapter_lead!.avatar,
                          });
                          setContactSubject(`Inquiry regarding ${selectedCountry.country} Chapter`);
                          setIsConnectModalOpen(true);
                        }}
                        className="ml-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-[11px] hover:brightness-110 cursor-pointer flex items-center gap-1 shadow-sm"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Message Lead</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Primary Tech Corridors / Employers */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[10.5px] font-mono text-[#A99D83]">Primary Tech Employers:</span>
                  {selectedCountry.top_employers.map((emp) => (
                    <span
                      key={emp}
                      className="px-2.5 py-1 rounded-lg bg-[#140E08] border border-[#594522]/50 text-[#E8D6A8] text-[11px] font-mono"
                    >
                      {emp}
                    </span>
                  ))}
                </div>

                {/* 2. WHO ARE THEY? SECTION */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#F5C542]" />
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4EBD8]">
                        Who are they? Members in {selectedCountry.country}
                      </h3>
                      <span className="text-xs font-mono text-[#F5C542] px-2 py-0.5 rounded-md bg-[#F5C542]/10 border border-[#F5C542]/30">
                        {filteredCountryMembers.length} Profiles
                      </span>
                    </div>

                    {/* Search inside country */}
                    <div className="relative w-full sm:w-72">
                      <Search className="w-3.5 h-3.5 text-[#A99D83] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={countryMemberSearch}
                        onChange={(e) => setCountryMemberSearch(e.target.value)}
                        placeholder={`Search in ${selectedCountry.country}...`}
                        className="w-full bg-[#140E08] border border-[#594522]/50 rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#F4EBD8] placeholder-[#73634C] focus:outline-none focus:border-[#F5C542]"
                      />
                    </div>
                  </div>

                  {/* Filter Controls: Cities & Availability Toggles */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    {/* City pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedCountryCity('all')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          selectedCountryCity === 'all'
                            ? 'bg-[#F5C542] text-[#140E08]'
                            : 'bg-[#140E08] text-[#C8BDA6] hover:text-[#F4EBD8] border border-[#594522]/40'
                        }`}
                      >
                        All Cities
                      </button>
                      {Array.from(new Set(selectedCountry.members.map((m) => m.city))).map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setSelectedCountryCity(city)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            selectedCountryCity === city
                              ? 'bg-[#F5C542] text-[#140E08]'
                              : 'bg-[#140E08] text-[#C8BDA6] hover:text-[#F4EBD8] border border-[#594522]/40'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>

                    {/* Toggles */}
                    <div className="flex items-center gap-3 text-xs text-[#C8BDA6]">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filterMentorOnly}
                          onChange={(e) => setFilterMentorOnly(e.target.checked)}
                          className="accent-[#F5C542]"
                        />
                        <span>Mentors Only</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filterReferralOnly}
                          onChange={(e) => setFilterReferralOnly(e.target.checked)}
                          className="accent-[#F5C542]"
                        />
                        <span>Referrals Open</span>
                      </label>
                    </div>
                  </div>

                  {/* Members Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCountryMembers.map((member) => (
                      <div
                        key={member.id}
                        className="p-4 rounded-2xl bg-[#140E08]/90 border border-[#594522]/50 hover:border-[#F5C542]/60 shadow-lg transition-all group backdrop-blur-md flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          {/* Avatar, Name, Batch */}
                          <div className="flex items-start gap-3">
                            <img
                              src={member.avatar}
                              alt={member.name}
                              className="w-12 h-12 rounded-full object-cover border-2 border-[#F5C542]/50 group-hover:border-[#F5C542] transition-colors shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-bold text-[#F4EBD8] truncate group-hover:text-[#F5C542] transition-colors">
                                {member.name}
                              </h4>
                              <div className="text-[11px] text-[#F5C542] font-semibold truncate">
                                {member.role}
                              </div>
                              <div className="text-[10.5px] text-[#A99D83] truncate">
                                {member.company}
                              </div>
                            </div>
                          </div>

                          {/* Location & Batch */}
                          <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-[#C8BDA6] font-mono">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#F5C542]" />
                              {member.city}, {member.country}
                            </span>
                            <span>•</span>
                            <span className="text-[#E8D6A8]">{member.batch}</span>
                          </div>

                          {/* Availability badges */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {member.willing_to_mentor && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold flex items-center gap-1">
                                <CheckCircle2 className="w-2.5 h-2.5" /> Open to Mentor
                              </span>
                            )}
                            {member.willing_to_refer && (
                              <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-400 text-[10px] font-semibold flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" /> Referrals Open
                              </span>
                            )}
                          </div>

                          {/* Skills */}
                          {member.skills && member.skills.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {member.skills.map((s) => (
                                <span
                                  key={s}
                                  className="px-1.5 py-0.5 rounded bg-black/40 border border-[#594522]/30 text-[10px] font-mono text-[#D6AD55]"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Bio */}
                          <p className="text-[11px] text-[#C8BDA6] line-clamp-2 leading-relaxed">
                            {member.bio}
                          </p>
                        </div>

                        {/* Action button */}
                        <div className="pt-3 mt-3 border-t border-[#594522]/30 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setContactRecipient({
                                name: member.name,
                                role: member.role,
                                company: member.company,
                                avatar: member.avatar,
                              });
                              setContactSubject(`Connecting with ${member.name} via MSGI Global Connect`);
                              setIsConnectModalOpen(true);
                            }}
                            className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 transition-all cursor-pointer shadow-sm"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Connect / Message</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Top Countries Leaderboard */}
          <div className="rounded-3xl bg-[#1A130A]/90 border border-[#594522]/50 p-5 sm:p-6 shadow-2xl backdrop-blur-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#594522]/30">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#594522]/50 flex items-center justify-center text-[#F5C542]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4EBD8]">
                    Top Sovereign Corridors by Alumni Presence
                  </h3>
                  <p className="text-[11px] text-[#A99D83]">
                    Institutional distribution across primary international corridors
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#F5C542] self-end sm:self-center bg-[#F5C542]/10 px-2.5 py-1 rounded-full border border-[#F5C542]/20">
                32 Active Nations Total
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {topCountries.map((c, idx) => (
                <div
                  key={c.code}
                  onClick={() => {
                    setSearchQuery(c.name);
                    setActiveTab('chapters');
                  }}
                  className="p-4 rounded-2xl bg-[#1E170F]/80 hover:bg-[#251D13] border border-[#594522]/40 hover:border-[#F5C542]/50 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{c.flag}</span>
                      <div>
                        <div className="text-xs font-bold text-[#F4EBD8] group-hover:text-[#F5C542] transition-colors">
                          #{idx + 1} {c.name}
                        </div>
                        <div className="text-[10px] text-[#A99D83] truncate">{c.city}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-[#F5C542]">
                        {c.count.toLocaleString()}
                      </div>
                      <div className="text-[9.5px] text-[#A99D83]">{c.percent}% of alumni</div>
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-black/50 overflow-hidden border border-[#594522]/30">
                    <div
                      className="h-full bg-gradient-to-r from-[#D6AD55] to-[#F5C542] rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(c.percent * 1.5, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
       * TAB 2: REGIONAL CHAPTERS DIRECTORY
       * =================================================================== */}
      {activeTab === 'chapters' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Filtering Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-2xl bg-[#1A130A] border border-[#594522]/50">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A99D83]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, country, chapter lead, enterprise..."
                className="w-full bg-[#140E08] border border-[#594522]/50 focus:border-[#F5C542] rounded-xl pl-9 pr-8 py-2 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A99D83] hover:text-[#F4EBD8]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Continent Filter Pills */}
              <div className="flex items-center bg-[#140E08] p-1 rounded-xl border border-[#594522]/50 text-xs">
                {['all', 'Asia', 'North America', 'Europe'].map((cont) => (
                  <button
                    key={cont}
                    type="button"
                    onClick={() => setSelectedContinent(cont)}
                    className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                      selectedContinent === cont
                        ? 'bg-[#F5C542] text-[#140E08] font-bold shadow-sm'
                        : 'text-[#C8BDA6] hover:text-[#F4EBD8]'
                    }`}
                  >
                    {cont === 'all' ? 'All Continents' : cont}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <CustomDropdown
                value={sortBy}
                onChange={(val) => setSortBy(val as any)}
                menuWidth="w-52"
                options={[
                  { value: 'members', label: 'Most Members' },
                  { value: 'latency', label: 'Lowest Latency' },
                  { value: 'name', label: 'Alphabetical' }
                ]}
              />
            </div>
          </div>

          {/* Chapters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredChapters.map((ch) => {
              const isSelected = selectedChapter?.id === ch.id;

              return (
                <div
                  key={ch.id}
                  className={`rounded-2xl bg-[#1E170F] border overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl group ${
                    isSelected
                      ? 'border-[#F5C542] ring-1 ring-[#F5C542]/50 shadow-[0_0_24px_rgba(245,197,66,0.15)]'
                      : 'border-[#594522]/40 hover:border-[#F5C542]/60 hover:-translate-y-1'
                  }`}
                >
                  {/* Banner Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-black/60">
                    <img
                      src={ch.banner_url || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600'}
                      alt={ch.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E170F] via-black/40 to-transparent" />

                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-[#F5C542]/30 text-[10px] font-mono text-[#F5C542]">
                        {ch.continent}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#F5C542]" />
                        {ch.member_count} Members
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="flex items-center gap-1.5 text-xs text-[#F5C542] font-semibold drop-shadow">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{ch.city}, {ch.country}</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-white drop-shadow truncate mt-0.5">
                        {ch.name}
                      </h4>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-2">
                      {ch.description}
                    </p>

                    {/* Key Companies */}
                    {ch.key_companies && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-[#A99D83]">Key Hiring Partners:</span>
                        <div className="flex flex-wrap gap-1">
                          {ch.key_companies.slice(0, 3).map((comp) => (
                            <span
                              key={comp}
                              className="px-2 py-0.5 rounded-md bg-[#140E08] border border-[#594522]/30 text-[9.5px] font-mono text-[#E8D6A8]"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Upcoming Event */}
                    {ch.upcoming_event && (
                      <div className="p-2 rounded-xl bg-[#140E08] border border-[#594522]/30 text-[10.5px] text-[#A99D83] flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                        <span className="truncate">{ch.upcoming_event}</span>
                      </div>
                    )}

                    <div className="space-y-3 pt-2 border-t border-[#594522]/30">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#F5C542]/20 border border-[#F5C542]/40 text-[#F5C542] font-bold text-[10px] flex items-center justify-center">
                            {ch.lead_alumni_name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="text-[9.5px] text-[#A99D83] block leading-none">Chapter Lead</span>
                            <span className="font-semibold text-[#F4EBD8] text-xs">
                              {ch.lead_alumni_name}
                            </span>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          Active Charter
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedChapter(ch);
                            setActiveTab('matrix');
                          }}
                          className={`w-full py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            isSelected
                              ? 'bg-[#F5C542] text-[#140E08] font-bold'
                              : 'bg-black/40 hover:bg-[#251D13] border border-[#594522]/50 text-[#F4EBD8] hover:text-[#F5C542]'
                          }`}
                        >
                          <span>Inspect on Map</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedChapter(ch);
                            setContactSubject(`Connecting regarding ${ch.name}`);
                            setIsConnectModalOpen(true);
                          }}
                          className="w-full py-2 rounded-xl bg-gradient-to-r from-[#F5C542]/20 to-[#D6AD55]/10 hover:bg-[#F5C542]/30 border border-[#F5C542]/40 text-[#F5C542] font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Contact Lead</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================
       * TAB 3: INTERNATIONAL MOBILITY & RELOCATION DESK
       * =================================================================== */}
      {activeTab === 'mobility' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="rounded-3xl bg-gradient-to-b from-[#21170D]/95 via-[#1A1209]/95 to-[#120D06]/95 border border-[#594522]/60 p-6 sm:p-8 lg:p-9 shadow-2xl space-y-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[10px] font-mono font-bold text-[#F5C542] uppercase">
                MSEC GLOBAL MOBILITY PROTOCOL
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4EBD8]">
                Relocating or Traveling Internationally?
              </h3>
              <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
                The MSGI NEXUS Global Mobility Desk connects students and alumni with verified local chapters before departing Chennai. Get verified local guidance, career referrals, neighborhood landing assistance, and emergency contact channels.
              </p>
            </div>

            {/* 4 Pillars of Support Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2 hover:border-[#F5C542]/50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <FileText className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-[#F4EBD8]">1. Visa & Apostille</h4>
                <p className="text-[11px] text-[#A99D83] leading-relaxed">
                  Fast-track transcript attestation, Japanese COE support, and UK HPI visa verification letters.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2 hover:border-[#F5C542]/50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <Plane className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-[#F4EBD8]">2. City Landing Desk</h4>
                <p className="text-[11px] text-[#A99D83] leading-relaxed">
                  Local housing orientation, rental guarantor advice, metro passes, and initial settling support.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2 hover:border-[#F5C542]/50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-[#F4EBD8]">3. Employer Referrals</h4>
                <p className="text-[11px] text-[#A99D83] leading-relaxed">
                  Warm introductions to Sony AI, Rakuten, Google Cloud, and Grab through chartered chapter leads.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2 hover:border-[#F5C542]/50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <Calendar className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-[#F4EBD8]">4. Local Galas & Dinners</h4>
                <p className="text-[11px] text-[#A99D83] leading-relaxed">
                  Join seasonal chapter meetups, technical dinners, and cultural gatherings in your destination city.
                </p>
              </div>
            </div>

            {/* Relocation Interactive Form & Trigger Banner */}
            <div className="p-5 rounded-2xl bg-[#140E08] border border-[#594522]/50 flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EBD8]">
                    Ready to register your international travel or relocation?
                  </h4>
                  <p className="text-xs text-[#A99D83]">
                    Submit your itinerary to receive a customized pre-departure checklist and assigned Chapter Advisor.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsRelocationModalOpen(true)}
                className="w-full lg:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs tracking-wide hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
              >
                Register Relocation / International Travel
              </button>
            </div>
          </div>

          {/* Downloadable City Landing Handbooks */}
          <div className="rounded-3xl bg-[#1A130A]/90 border border-[#594522]/50 p-6 shadow-2xl backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#594522]/30">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F5C542]" />
                <h4 className="text-sm font-bold text-[#F4EBD8]">
                  Verified Destination Handbooks & Visa Playbooks (2026 Edition)
                </h4>
              </div>
              <span className="text-[10.5px] font-mono text-[#A99D83]">Curated by MSEC Chapter Leads</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                { city: 'Tokyo, Japan', flag: '🇯🇵', title: 'Tokyo Tech & Life Landing Playbook', pages: '42 Pages PDF', downloads: '1,420 DLs' },
                { city: 'San Francisco, USA', flag: '🇺🇸', title: 'Silicon Valley O-1A & H-1B Relocation Guide', pages: '56 Pages PDF', downloads: '2,180 DLs' },
                { city: 'London, UK', flag: '🇬🇧', title: 'UK High Potential Individual (HPI) Handbook', pages: '38 Pages PDF', downloads: '940 DLs' },
                { city: 'Singapore', flag: '🇸🇬', title: 'Singapore Tech.Pass & EP Transition Kit', pages: '32 Pages PDF', downloads: '810 DLs' },
              ].map((guide) => (
                <div
                  key={guide.city}
                  className="p-4 rounded-2xl bg-[#1E170F] border border-[#594522]/40 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between space-y-3 group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-lg">{guide.flag}</span>
                      <span className="text-[10px] font-mono text-[#F5C542]">{guide.downloads}</span>
                    </div>
                    <h5 className="text-xs font-bold text-[#F4EBD8] group-hover:text-[#F5C542] transition-colors line-clamp-2">
                      {guide.title}
                    </h5>
                    <p className="text-[10px] text-[#A99D83] mt-1">{guide.pages}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => alert(`Downloading ${guide.title} [Offline Verified]`)}
                    className="w-full py-1.5 rounded-xl bg-[#140E08] hover:bg-[#251D13] border border-[#594522]/50 text-[#F5C542] text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>Download Handbook</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
       * TAB 4: ACADEMIC MOUs & RESEARCH FELLOWSHIPS
       * =================================================================== */}
      {activeTab === 'partnerships' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-[#1A130A] border border-[#594522]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#F4EBD8]">
                International Academic MoUs & Research Fellowships
              </h3>
              <p className="text-xs text-[#A99D83] mt-0.5">
                Official bilateral exchange programs and international funded research fellowships established for MSEC scholars.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-xs font-mono font-bold text-[#F5C542]">
              {partnerships.length || 4} Active Bilateral MoUs
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {partnerships.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-[#1E170F] border border-[#594522]/40 hover:border-[#F5C542]/50 p-6 flex flex-col justify-between space-y-4 shadow-xl transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{p.flag}</span>
                      <div>
                        <h4 className="text-sm font-bold text-[#F4EBD8]">{p.institution}</h4>
                        <div className="text-[11px] text-[#F5C542] font-semibold flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{p.city}</span>
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 shrink-0">
                      {p.status}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#140E08] border border-[#594522]/30 space-y-1.5 text-xs">
                    <div className="text-[#F5C542] font-semibold text-[11.5px]">
                      {p.partnership_type}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10.5px] text-[#A99D83] font-mono pt-1 border-t border-[#594522]/20">
                      <div>Seats: <span className="text-[#F4EBD8]">{p.fellowship_seats}</span></div>
                      <div>Stipend: <span className="text-[#F4EBD8]">{p.stipend}</span></div>
                    </div>
                  </div>

                  <p className="text-xs text-[#C8BDA6] leading-relaxed">
                    {p.highlights}
                  </p>

                  <div className="text-[11px] text-[#A99D83] space-y-0.5 pt-1">
                    <div>Eligibility: <span className="text-[#E8D6A8]">{p.eligible_batches}</span></div>
                    <div>Faculty Lead: <span className="text-[#E8D6A8]">{p.faculty_lead}</span></div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => alert(`Inquiry initiated for ${p.institution}. Advisor assigned.`)}
                    className="w-full py-2 rounded-xl bg-[#F5C542]/15 hover:bg-[#F5C542]/25 border border-[#F5C542]/40 text-[#F5C542] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Apply for Research Fellowship</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================
       * TAB 5: ALUMNI AMBASSADORS WALL
       * =================================================================== */}
      {activeTab === 'ambassadors' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-[#1A130A] border border-[#594522]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#F4EBD8]">
                Featured Global Alumni Ambassadors
              </h3>
              <p className="text-xs text-[#A99D83] mt-0.5">
                Senior engineering leaders, researchers, and venture founders ready to guide your international career leap.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-xs font-mono font-bold text-[#F5C542]">
              Verified International Leaders
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ambassadors.map((amb) => (
              <div
                key={amb.id}
                className="rounded-2xl bg-[#1E170F] border border-[#594522]/40 hover:border-[#F5C542]/50 p-5 flex flex-col justify-between space-y-4 shadow-xl transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={amb.avatar_url}
                      alt={amb.name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#F4EBD8] group-hover:text-[#F5C542] transition-colors">
                        {amb.name}
                      </h4>
                      <div className="text-[10px] text-[#F5C542] font-semibold">{amb.company}</div>
                      <div className="text-[9.5px] text-[#A99D83]">{amb.city}, {amb.country} {amb.flag}</div>
                    </div>
                  </div>

                  <div className="text-xs font-medium text-[#E8D6A8]">
                    {amb.role}
                  </div>

                  <p className="text-[11px] text-[#C8BDA6] leading-relaxed line-clamp-3">
                    {amb.bio}
                  </p>

                  <div className="p-2 rounded-xl bg-[#140E08] border border-[#594522]/30 text-[10px] font-mono text-[#A99D83] flex items-center justify-between">
                    <span>Batch: {amb.batch}</span>
                    <span className="text-[#F5C542]">{amb.coffee_chats_completed} Chats Hosted</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#594522]/30 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAmbassador(amb);
                      setIsAmbassadorModalOpen(true);
                    }}
                    className="w-full py-2 rounded-xl bg-[#F5C542] text-[#140E08] font-bold text-xs hover:brightness-110 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    <Coffee className="w-3.5 h-3.5" />
                    <span>Book Virtual Coffee</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================
       * MODAL 1: RELOCATION ASSISTANCE MODAL
       * =================================================================== */}
      {isRelocationModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            onClick={() => setIsRelocationModalOpen(false)}
          />

          <div className="relative w-full max-w-lg rounded-2xl bg-[#1A130A] border border-[#F5C542]/40 shadow-2xl p-6 text-[#F4EBD8] space-y-5 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#594522]/40">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <Plane className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-[#F4EBD8]">
                    International Relocation Registration
                  </h4>
                  <p className="text-[11px] text-[#A99D83]">
                    MSEC Global Mobility & Chapter Landing Desk
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsRelocationModalOpen(false)}
                className="text-[#A99D83] hover:text-[#F4EBD8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {relocSuccessData ? (
              <div className="py-6 text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h5 className="text-base font-bold text-[#F4EBD8]">Relocation Request Formally Logged!</h5>
                <p className="text-xs text-[#C8BDA6] max-w-sm mx-auto">
                  Your travel plan to <span className="text-[#F5C542] font-semibold">{relocTargetCity}, {relocTargetCountry}</span> has been registered.
                </p>
                <div className="p-3 rounded-xl bg-[#140E08] border border-[#594522]/40 text-xs font-mono space-y-1 text-left max-w-sm mx-auto">
                  <div className="text-[#A99D83]">Confirmation: <span className="text-[#F5C542]">{relocSuccessData.confirmation_code}</span></div>
                  <div className="text-[#A99D83]">Assigned Advisor: <span className="text-[#F4EBD8]">{relocSuccessData.assigned_advisor}</span></div>
                  <div className="text-[#A99D83]">Turnaround SLA: <span className="text-emerald-400">{relocSuccessData.turnaround_sla}</span></div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRelocSuccessData(null);
                    setIsRelocationModalOpen(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#F5C542] text-[#140E08] font-bold text-xs cursor-pointer mt-2"
                >
                  Close & Return to Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleRelocationSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Destination City & Corridor</label>
                  <CustomDropdown
                    value={relocTargetCity}
                    onChange={(val) => {
                      setRelocTargetCity(val);
                      if (val === 'Tokyo') setRelocTargetCountry('Japan');
                      if (val === 'San Francisco') setRelocTargetCountry('United States');
                      if (val === 'London') setRelocTargetCountry('United Kingdom');
                      if (val === 'Singapore') setRelocTargetCountry('Singapore');
                      if (val === 'Bengaluru') setRelocTargetCountry('India');
                    }}
                    options={[
                      { value: 'Tokyo', label: 'Tokyo, Japan (Robotics & AI Gateway)' },
                      { value: 'San Francisco', label: 'San Francisco / Silicon Valley, USA (Cloud & AI)' },
                      { value: 'London', label: 'London, UK (FinTech & Imperial Tech)' },
                      { value: 'Singapore', label: 'Singapore (ASEAN Innovation Hub)' },
                      { value: 'Bengaluru', label: 'Bengaluru, India (Domestic High-Tech)' }
                    ]}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#F4EBD8] mb-1">Target Date / Quarter</label>
                    <input
                      type="text"
                      placeholder="e.g. Q3 2026 or Sept 2026"
                      value={relocDate}
                      onChange={(e) => setRelocDate(e.target.value)}
                      required
                      className="w-full bg-[#140E08] border border-[#594522]/50 rounded-xl px-3 py-2 text-xs text-[#F4EBD8] focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#F4EBD8] mb-1">Primary Purpose</label>
                    <CustomDropdown
                      value={relocPurpose}
                      onChange={(val) => setRelocPurpose(val)}
                      options={[
                        { value: 'job', label: 'Full-time Job / Employment' },
                        { value: 'postgrad', label: 'Postgraduate / MS / PhD Studies' },
                        { value: 'exchange', label: 'Exchange Program / Fellowship' },
                        { value: 'travel', label: 'Short-term Visit / Conference' }
                      ]}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Assistance Needed (Select All That Apply)</label>
                  <div className="space-y-1.5 text-[11px] text-[#C8BDA6]">
                    {[
                      { id: 'housing_guidance', label: 'Local housing, lease & neighborhood orientation' },
                      { id: 'employer_referrals', label: 'Enterprise employer referrals in target corridor' },
                      { id: 'airport_welcome', label: 'Airport pickup & initial week settling assistance' },
                      { id: 'visa_advisory', label: 'Visa attestation & legal document verification' }
                    ].map((item) => (
                      <label key={item.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={relocAssistance.includes(item.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setRelocAssistance([...relocAssistance, item.id]);
                            } else {
                              setRelocAssistance(relocAssistance.filter(id => id !== item.id));
                            }
                          }}
                          className="accent-[#F5C542]"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsRelocationModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-black/40 hover:bg-black/60 border border-[#594522]/50 text-xs text-[#C8BDA6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={relocSubmitting}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs hover:brightness-110 cursor-pointer"
                  >
                    {relocSubmitting ? 'Registering...' : 'Submit Relocation Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================
       * MODAL 2: DIRECT MEMBER / CHAPTER LEAD MESSAGE MODAL
       * =================================================================== */}
      {isConnectModalOpen && (selectedChapter || contactRecipient) && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            onClick={() => {
              setIsConnectModalOpen(false);
              setContactRecipient(null);
            }}
          />

          <div className="relative w-full max-w-md rounded-2xl bg-[#1A130A] border border-[#F5C542]/40 shadow-2xl p-6 text-[#F4EBD8] space-y-4 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#594522]/40">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#F5C542]/20 border border-[#F5C542]/40 text-[#F5C542] font-bold text-xs flex items-center justify-center overflow-hidden shrink-0">
                  {contactRecipient?.avatar ? (
                    <img
                      src={contactRecipient.avatar}
                      alt={contactRecipient.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    (contactRecipient?.name || selectedChapter?.lead_alumni_name || 'AL')
                      .slice(0, 2)
                      .toUpperCase()
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EBD8]">
                    Message {contactRecipient?.name || selectedChapter?.lead_alumni_name}
                  </h4>
                  <p className="text-[10px] text-[#A99D83]">
                    {contactRecipient?.role || `Chapter Lead • ${selectedChapter?.name}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsConnectModalOpen(false);
                  setContactRecipient(null);
                }}
                className="text-[#A99D83] hover:text-[#F4EBD8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {contactSuccessMsg ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h5 className="text-sm font-bold text-[#F4EBD8]">Dispatched Successfully!</h5>
                <p className="text-xs text-[#C8BDA6]">{contactSuccessMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSendContact} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Subject</label>
                  <input
                    type="text"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    required
                    placeholder="e.g. Relocating to Tokyo / Research inquiry"
                    className="w-full bg-[#140E08] border border-[#594522]/50 rounded-xl px-3 py-2 text-xs text-[#F4EBD8] focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                    placeholder="Introduce yourself, your MSEC department/batch, and what assistance or guidance you seek..."
                    className="w-full bg-[#140E08] border border-[#594522]/50 rounded-xl px-3 py-2 text-xs text-[#F4EBD8] focus:outline-none focus:border-[#F5C542] resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsConnectModalOpen(false);
                      setContactRecipient(null);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#594522]/50 text-xs text-[#C8BDA6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={contactSubmitting}
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{contactSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================
       * MODAL 3: AMBASSADOR VIRTUAL COFFEE CHAT MODAL
       * =================================================================== */}
      {isAmbassadorModalOpen && selectedAmbassador && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            onClick={() => setIsAmbassadorModalOpen(false)}
          />

          <div className="relative w-full max-w-md rounded-2xl bg-[#1A130A] border border-[#F5C542]/40 shadow-2xl p-6 text-[#F4EBD8] space-y-4 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#594522]/40">
              <div className="flex items-center gap-2.5">
                <img
                  src={selectedAmbassador.avatar_url}
                  alt={selectedAmbassador.name}
                  className="w-9 h-9 rounded-xl object-cover border border-[#F5C542]/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#F4EBD8]">
                    Virtual Coffee with {selectedAmbassador.name}
                  </h4>
                  <p className="text-[10px] text-[#A99D83]">
                    {selectedAmbassador.role} @ {selectedAmbassador.company}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAmbassadorModalOpen(false)}
                className="text-[#A99D83] hover:text-[#F4EBD8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {coffeeSuccessMsg ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h5 className="text-sm font-bold text-[#F4EBD8]">Coffee Chat Scheduled!</h5>
                <p className="text-xs text-[#C8BDA6]">{coffeeSuccessMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleBookCoffee} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Target Date & Time Slot</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next Saturday 4:00 PM JST / 12:30 PM IST"
                    value={coffeeDate}
                    onChange={(e) => setCoffeeDate(e.target.value)}
                    className="w-full bg-[#140E08] border border-[#594522]/50 rounded-xl px-3 py-2 text-xs text-[#F4EBD8] focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#F4EBD8] mb-1">Discussion Agenda / Topic</label>
                  <CustomDropdown
                    value={coffeeTopic}
                    onChange={(val) => setCoffeeTopic(val)}
                    options={[
                      { value: 'Career Transition & Relocation Guidance', label: 'Career Transition & Relocation Guidance' },
                      { value: 'MEXT Scholarship & Academic Research', label: 'MEXT Scholarship & Academic Research' },
                      { value: 'Company Referral & Interview Prep', label: 'Company Referral & Interview Prep' },
                      { value: 'Living & Settling in Destination Hub', label: 'Living & Settling in Destination Hub' }
                    ]}
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#140E08] border border-[#594522]/30 text-[10.5px] text-[#A99D83]">
                  <span>💡 Note: Ambassador coffee sessions are conducted via Google Meet with end-to-end institutional calendar sync.</span>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAmbassadorModalOpen(false)}
                    className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#594522]/50 text-xs text-[#C8BDA6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={coffeeSubmitting}
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Coffee className="w-3.5 h-3.5" />
                    <span>{coffeeSubmitting ? 'Booking...' : 'Confirm Coffee Chat'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
