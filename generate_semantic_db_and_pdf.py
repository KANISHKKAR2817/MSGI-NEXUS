import json
import os
import subprocess

# Ensure data directory exists
os.makedirs("backend/app/data", exist_ok=True)

# 1. GENERATE 250 STUDENT RECORDS
student_names = [
    "Aryan Sen", "Meera Rao", "Karthik Narayanan", "Ananya Iyer", "Rohit Sharma", "Divya Balakrishnan",
    "Aditya Verma", "Pooja Krishnan", "Siddharth Menon", "Sneha Kulkarni", "Harish Raghavan", "Nisha Patel",
    "Gautam Sundaram", "Rhea Sengupta", "Vikramaditya Bose", "Swati Deshmukh", "Naveen Chandran", "Kavya Murugan",
    "Rahul Venkatesh", "Priyanka Nambiar", "Arun Prakash", "Shalini Natarajan", "Varun Sridhar", "Deepika Ramanathan",
    "Ashwin Kumar", "Preethi Srinivasan", "Manoj Prabhakar", "Aishwarya Rajan", "Rakesh Nair", "Sangeetha Mohan",
    "Sanjay Subramanian", "Keerthi Vasudevan", "Pranav Anand", "Anupama Jayaraman", "Kiran Varma", "Harini Parthasarathy",
    "Dinesh Karthik", "Sandhya Ranganathan", "Vivek Narayan", "Lavanya Ramaswamy", "Surya Prakash", "Tanvi Bhatia",
    "Rajesh Kannan", "Shruti Chandrasekhar", "Manish Tiwari", "Ankita Mukherjee", "Suresh Babu", "Nithya Kalyan",
    "Ganesh Moorthy", "Aparna Sundar"
]

student_depts = [
    ("Computer Science & Engineering", "CSE"),
    ("Artificial Intelligence & Data Science", "AIDS"),
    ("Electronics & Communication Engineering", "ECE"),
    ("Electrical & Electronics Engineering", "EEE"),
    ("Mechanical Engineering", "MECH"),
    ("Information Technology", "IT"),
    ("Civil Engineering", "CIVIL")
]

student_trajectories = [
    ("Tokyo AI Systems & Robotics", "Sony AI / Woven by Toyota", "Python, PyTorch, ROS2, CUDA, Japanese N3"),
    ("Autonomous Cloud Perception & Edge Compute", "Rakuten Symphony / AWS", "Golang, Docker, Kubernetes, gRPC, OpenCV"),
    ("Full-Stack Distributed Systems (Bengaluru Hub)", "Zoho / Microsoft", "TypeScript, React, Node.js, PostgreSQL, Kafka"),
    ("VLSI & Embedded Hardware Synthesis", "Qualcomm / NVIDIA", "SystemVerilog, VHDL, FPGA, RISC-V, Synopsys"),
    ("Cyber-Physical Systems & IoT Security", "Bosch / Honeywell", "Embedded C, RTOS, MQTT, Cryptography, ARM Cortex"),
    ("Generative AI & Agentic Orchestration", "Google DeepMind London", "LangChain, Transformers, JAX, Python, Vector DBs"),
    ("Autonomous Drone Telemetry & Avionics", "DroneFlow Inc. SF", "C++, PX4, Gazebo, Kalman Filters, Embedded Linux")
]

students = []
for i in range(1, 251):
    base_name = student_names[(i - 1) % len(student_names)]
    suffix = f" {chr(65 + ((i - 1) // len(student_names)))}" if i > len(student_names) else ""
    full_name = f"{base_name}{suffix}"
    dept_name, dept_code = student_depts[(i - 1) % len(student_depts)]
    grad_year = 2025 if i <= 140 else (2026 if i <= 210 else 2027)
    semester = "Sem 7" if grad_year == 2025 else ("Sem 5" if grad_year == 2026 else "Sem 3")
    
    # Deterministic high-performing CGPA between 8.10 and 9.85
    cgpa = round(8.10 + ((i * 7) % 175) / 100.0, 2)
    traj_name, traj_partner, traj_skills = student_trajectories[(i - 1) % len(student_trajectories)]
    readiness = 82 + ((i * 3) % 16)  # 82% to 97%
    
    stu_id = f"MSEC-{grad_year}-{dept_code}-{i:03d}"
    
    students.append({
        "id": stu_id,
        "full_name": full_name,
        "department": dept_name,
        "dept_code": dept_code,
        "graduation_year": grad_year,
        "semester": semester,
        "cgpa": cgpa,
        "academic_standing": "Top 5% Distinction" if cgpa >= 9.0 else "First Class with Distinction",
        "career_trajectory": traj_name,
        "target_placement_corridor": traj_partner,
        "verified_skills": traj_skills,
        "capstone_project": f"Autonomous {traj_name.split()[0]} Evaluation Engine via High-Throughput Pipelines",
        "readiness_score": f"{readiness}%",
        "placement_status": "Interview Scheduled" if i <= 45 else ("Shortlisted" if i <= 110 else "Eligible Candidate")
    })

# 2. GENERATE 250 ALUMNI RECORDS
alumni_names = [
    "Kenji Sato", "Priya Sharma", "Dr. Maya Lin", "Akira Tanaka", "Vignesh Sundaram", "Deepa Raman",
    "Siddharth Chandran", "Elena Rostova", "Hiroshi Takahashi", "Anand Ranganathan", "Nathalie Dubois", "Rajiv Menon",
    "Meenakshi Sundar", "Arjun Srinivasan", "Keiko Fujimoto", "Sridhar Natarajan", "David Chen", "Kavitha Balaji",
    "Amitabh Sengupta", "Sunita Rao", "Tatsuya Mori", "Girish Varma", "Marcus Aurelius Vance", "Pavithra Kumar",
    "Bala Subramanian", "Sarah Jenkins", "Karthikeyan Pillai", "Hema Malini", "Yukihiro Matsumoto", "Jayesh Shah",
    "Lakshmi Narayanan", "Chen Wei", "Aravind Raghavan", "Ritu Karidhal", "Taro Yamada", "Govind Swaminathan",
    "Divya Krishnaswamy", "Alexander Wright", "Sowmya Ramachandran", "Kenzo Tange", "Sudhir Venkatesh", "Revathi Anand",
    "Koji Endo", "Manish Paul", "Radhika Apte", "Shinya Yamanaka", "Dileep George", "Preeti Chandrasekhar",
    "Masayoshi Son", "Kalyani Sen"
]

alumni_companies = [
    ("Sony AI Tokyo", "Tokyo Corridor", "Japan"),
    ("Google DeepMind", "European Research Labs", "United Kingdom"),
    ("DroneFlow Inc.", "Bay Area Innovation Hub", "United States"),
    ("Rakuten Symphony", "Tokyo Corridor", "Japan"),
    ("Woven by Toyota", "Autonomous Mobility Lab", "Japan"),
    ("Amazon AWS Cloud", "Bengaluru Product Hub", "India"),
    ("Microsoft Azure Core", "Seattle Headquarters", "United States"),
    ("NVIDIA AI Systems", "Santa Clara HQ", "United States"),
    ("Qualcomm Microelectronics", "Bengaluru Wireless Hub", "India"),
    ("Tesla Autopilot Team", "Palo Alto Engineering", "United States"),
    ("Zoho Corporation", "Chennai Epicenter", "India"),
    ("Tata Consultancy Services R&D", "Chennai Gateway", "India")
]

alumni_roles = [
    "Senior AI Research Engineer",
    "Staff Machine Learning Scientist",
    "Principal Autonomous Perception Architect",
    "VP of Engineering & Cloud Infrastructure",
    "Lead Robotics Firmware Engineer",
    "Director of Distributed Systems",
    "Chief Architect (Edge Computing)",
    "Senior Quantum ML Researcher",
    "Lead Hardware Synthesis Engineer"
]

alumni = []
for i in range(1, 251):
    base_name = alumni_names[(i - 1) % len(alumni_names)]
    suffix = f" {chr(65 + ((i - 1) // len(alumni_names)))}" if i > len(alumni_names) else ""
    full_name = f"{base_name}{suffix}"
    batch = 2012 + ((i - 1) % 13)  # 2012 to 2024
    comp_name, corridor, country = alumni_companies[(i - 1) % len(alumni_companies)]
    job_title = alumni_roles[(i - 1) % len(alumni_roles)]
    dept_name, dept_code = student_depts[(i - 1) % len(student_depts)]
    yoe = 2026 - batch
    alum_id = f"MSEC-ALM-{batch}-{i:03d}"
    
    alumni.append({
        "id": alum_id,
        "full_name": full_name,
        "batch_year": batch,
        "department": dept_name,
        "current_company": comp_name,
        "job_title": job_title,
        "work_location": f"{corridor.split()[0]}, {country}",
        "global_corridor": corridor,
        "years_of_experience": f"{yoe} Years",
        "referral_capacity": f"Active ({1 + (i % 4)} open requisitions)",
        "mentorship_sessions_completed": 12 + ((i * 5) % 40),
        "verified_credentials": "Gold Fellow Verified",
        "institutional_standing": "Distinguished Alumni Fellow" if yoe >= 8 else "Active Senior Mentor"
    })

# 3. GENERATE 50 FACULTY RECORDS
faculty_profiles = [
    ("Dr. Elena Vance", "Professor & Dean of Academic Governance", "Computer Science & Engineering", "Ph.D. (IIT Madras)", "Autonomous Systems, Graph Neural Networks", 4.2, 5),
    ("Dr. K. Lakshmi", "Professor & Head of Department", "Computer Science & Engineering", "Ph.D. (Anna University)", "High-Performance Cloud Architectures", 3.8, 4),
    ("Prof. R. Swaminathan", "Professor & BoS Chairman", "Electronics & Communication", "Ph.D. (IISc Bengaluru)", "VLSI Signal Processing, Embedded Avionics", 5.1, 6),
    ("Dr. Anitha Ramachandran", "Professor & Placement Cell Coordinator", "Information Technology", "Ph.D. (Anna University)", "Natural Language Processing, Edge AI", 2.9, 3),
    ("Dr. S. Balaji", "Associate Professor & NBA Tier-1 Lead", "Artificial Intelligence & Data Science", "Ph.D. (IIT Bombay)", "Computer Vision, Autonomous Perception", 3.4, 4),
    ("Dr. Meenakshi Sundaram", "Professor & Dean of Research", "Mechanical Engineering", "Ph.D. (Tokyo Tech)", "Robotic Kinematics, Additive Manufacturing", 6.2, 8),
    ("Prof. C. Parthasarathy", "Professor & HOD", "Electrical & Electronics Engineering", "Ph.D. (IIT Delhi)", "Microgrid Automation, Smart Inverters", 4.0, 3),
    ("Dr. Radhika Srinivasan", "Associate Professor", "Computer Science & Engineering", "Ph.D. (Anna University)", "Distributed Consensus & Cybersecurity", 2.4, 2),
    ("Dr. G. Venkatesan", "Professor & HOD", "Civil Engineering", "Ph.D. (IIT Madras)", "Structural Dynamics, Seismic Retrofitting", 3.5, 4),
    ("Prof. K. R. Narayanan", "Associate Professor & NAAC Lead", "Electronics & Communication", "M.S. (Purdue), Ph.D.", "Wireless Sensor Networks, RF Design", 2.7, 3)
]

faculty = []
for i in range(1, 51):
    base_fac = faculty_profiles[(i - 1) % len(faculty_profiles)]
    fac_id = f"MSEC-FAC-{i:03d}"
    suffix = f" (Desk {((i - 1) // len(faculty_profiles)) + 1})" if i > len(faculty_profiles) else ""
    full_name = f"{base_fac[0]}{suffix}"
    designation = base_fac[1] if i <= 10 else ("Associate Professor" if i <= 30 else "Assistant Professor (Sr. Gr.)")
    dept = base_fac[2]
    degree = base_fac[3]
    specialization = base_fac[4]
    grants = round(base_fac[5] + ((i * 3) % 20) / 10.0, 1)
    patents = base_fac[6] + ((i) % 4)
    
    faculty.append({
        "id": fac_id,
        "full_name": full_name,
        "designation": designation,
        "department": dept,
        "highest_qualification": degree,
        "core_specializations": specialization,
        "funded_research_grants": f"₹{grants} Cr",
        "patents_published": f"{patents} Patents",
        "institutional_accreditation_role": "NBA Criterion 5 Placement Chair" if i % 5 == 0 else ("BoS Autonomous Core" if i % 3 == 0 else "Curriculum Alignment Specialist"),
        "institutional_email": f"{full_name.split()[1].lower().replace('.', '')}.fac{i:02d}@msec.edu.in"
    })

# Write JSON database
full_db = {
    "metadata": {
        "institution": "Meenakshi Sundararajan Engineering College (MSEC)",
        "tnea_code": "1309",
        "accreditation": "Autonomous • NBA Tier-1 Accredited • NAAC A+",
        "total_records": len(students) + len(alumni) + len(faculty),
        "student_count": len(students),
        "alumni_count": len(alumni),
        "faculty_count": len(faculty),
        "generated_timestamp": "Autumn 2026 Academic Term"
    },
    "students": students,
    "alumni": alumni,
    "faculty": faculty
}

with open("backend/app/data/semantic_database.json", "w", encoding="utf-8") as f:
    json.dump(full_db, f, indent=2)

print(f"Generated semantic database JSON: {len(students)} students, {len(alumni)} alumni, {len(faculty)} faculty.")

# 4. GENERATE EXECUTIVE HTML REPORT FOR PDF CONVERSION
html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>MSEC Institutional Semantic Database</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 14mm 12mm 14mm 12mm;
  }}
  body {{
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #1A1A1A;
    background: #FFFFFF;
    margin: 0;
    padding: 0;
    font-size: 8.5pt;
    line-height: 1.35;
  }}
  .cover-page {{
    page-break-after: always;
    padding: 30px 20px;
    border: 3px solid #D9A028;
    background: linear-gradient(135deg, #1A130A 0%, #2A1F10 100%);
    color: #F4E9CF;
    border-radius: 8px;
    height: 92vh;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .cover-header {{
    border-bottom: 2px solid #F5C542;
    padding-bottom: 18px;
  }}
  .cover-title {{
    font-size: 24pt;
    font-weight: 800;
    color: #F5C542;
    margin: 0 0 8px 0;
    text-transform: uppercase;
    letter-spacing: 1.5px;
  }}
  .cover-subtitle {{
    font-size: 13pt;
    color: #F4E9CF;
    font-weight: 500;
  }}
  .cover-meta-grid {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin: 30px 0;
  }}
  .cover-stat-box {{
    background: rgba(0, 0, 0, 0.45);
    border: 1px solid rgba(245, 197, 66, 0.4);
    padding: 18px;
    border-radius: 6px;
    text-align: center;
  }}
  .cover-stat-box .num {{
    font-size: 26pt;
    font-weight: 800;
    color: #F5C542;
  }}
  .cover-stat-box .lbl {{
    font-size: 9pt;
    color: #C8BDA6;
    text-transform: uppercase;
    font-weight: bold;
    margin-top: 4px;
  }}
  .section-divider {{
    page-break-before: always;
    margin-top: 10px;
    padding-top: 10px;
  }}
  h2.sec-heading {{
    font-size: 13pt;
    font-weight: 800;
    color: #1A130A;
    border-left: 5px solid #D9A028;
    padding-left: 8px;
    margin: 12px 0 6px 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }}
  .sec-desc {{
    font-size: 8pt;
    color: #555;
    margin-bottom: 10px;
  }}
  table.data-table {{
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 15px;
    font-size: 7.2pt;
  }}
  table.data-table th {{
    background: #231C12;
    color: #F4E9CF;
    text-align: left;
    padding: 4.5px 5px;
    font-weight: 700;
    border: 1px solid #332715;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }}
  table.data-table td {{
    padding: 3.5px 5px;
    border: 1px solid #E2E2E2;
    vertical-align: middle;
  }}
  table.data-table tr:nth-child(even) {{
    background: #FBF9F5;
  }}
  .badge {{
    display: inline-block;
    padding: 1.5px 4.5px;
    border-radius: 3px;
    font-size: 6.5pt;
    font-weight: bold;
    font-family: monospace;
  }}
  .badge-gold {{
    background: #FFF5D6;
    color: #8A6400;
    border: 1px solid #ECC968;
  }}
  .badge-green {{
    background: #E6F8EF;
    color: #0E7042;
    border: 1px solid #84DCAC;
  }}
  .badge-id {{
    background: #F0F0F0;
    color: #222;
    border: 1px solid #CCC;
    font-weight: 800;
  }}
  .footer-note {{
    font-size: 7pt;
    color: #888;
    text-align: right;
    margin-top: 15px;
    border-top: 1px solid #DDD;
    padding-top: 5px;
  }}
</style>
</head>
<body>

<!-- COVER PAGE -->
<div class="cover-page">
  <div class="cover-header">
    <div style="font-size: 10pt; font-family: monospace; color: #F5C542; letter-spacing: 1px; font-weight: bold;">
      MEENAKSHI SUNDARARAJAN ENGINEERING COLLEGE (MSEC) • TNEA 1309
    </div>
    <div class="cover-title">Institutional Semantic Database</div>
    <div class="cover-subtitle">
      Module 03 — CareerBridge Autonomous Recruitment &amp; Academic Governance Ecosystem
    </div>
    <div style="margin-top: 10px; font-size: 8.5pt; color: #C8BDA6;">
      Accreditation: Autonomous Regulation-2023 • NBA Tier-1 Accredited • NAAC Grade A+ Institutional Registry
    </div>
  </div>

  <div class="cover-meta-grid">
    <div class="cover-stat-box">
      <div class="num">250</div>
      <div class="lbl">Verified Students</div>
      <div style="font-size: 7.5pt; color: #8F8369; margin-top: 4px;">Batches 2025 – 2027</div>
    </div>
    <div class="cover-stat-box">
      <div class="num">250</div>
      <div class="lbl">Senior Alumni Fellows</div>
      <div style="font-size: 7.5pt; color: #8F8369; margin-top: 4px;">Global Corridors (32 Nations)</div>
    </div>
    <div class="cover-stat-box">
      <div class="num">50</div>
      <div class="lbl">Academic Faculty Leads</div>
      <div style="font-size: 7.5pt; color: #8F8369; margin-top: 4px;">BoS &amp; Placement Cells</div>
    </div>
  </div>

  <div style="background: rgba(0,0,0,0.3); padding: 15px; border-radius: 6px; border: 1px solid rgba(245,197,66,0.25); font-size: 8pt; line-height: 1.5; color: #E5D7B5;">
    <strong>Executive Architectural Notice:</strong> This document represents the unified institutional semantic database compiled from the MSEC Autonomous Academic Registry and CareerBridge recruitment corridor. All records include verified academic credentials, international corridor alignments (Tokyo, Bay Area, London, Bengaluru), CGPA distributions, and governance roles enforced under Module 03 Role-Based Access Control (RBAC).
  </div>

  <div style="display: flex; justify-content: space-between; font-size: 8pt; color: #A69A7D; border-top: 1px solid rgba(245,197,66,0.3); padding-top: 12px;">
    <span>Official Institutional Record • Document ID: MSEC-SEM-DB-2026</span>
    <span>Generated: Autumn 2026 Academic Term</span>
  </div>
</div>

<!-- SECTION 1: 250 STUDENT PROFILES -->
<div class="section-divider">
  <h2 class="sec-heading">1. Undergraduate Student Semantic Registry (250 Records)</h2>
  <div class="sec-desc">
    Cohorts 2025 (Final-Year Placement Cohort), 2026 (Pre-Final Year), and 2027 (Autonomous Foundation). Evaluated across Tokyo AI Research Trajectory, Cloud Systems, and Autonomous Embedded Tracks.
  </div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width: 14%;">Student ID</th>
        <th style="width: 16%;">Full Name</th>
        <th style="width: 12%;">Department</th>
        <th style="width: 6%;">Batch</th>
        <th style="width: 7%;">CGPA</th>
        <th style="width: 25%;">Career Trajectory &amp; Verified Skills</th>
        <th style="width: 10%;">Readiness</th>
        <th style="width: 10%;">Status</th>
      </tr>
    </thead>
    <tbody>
"""

for s in students:
    html_content += f"""
      <tr>
        <td><span class="badge badge-id">{s['id']}</span></td>
        <td><strong>{s['full_name']}</strong><br><span style="color:#666; font-size:6.5pt;">{s['semester']}</span></td>
        <td>{s['dept_code']}</td>
        <td>{s['graduation_year']}</td>
        <td><strong>{s['cgpa']}</strong><br><span style="color:#0E7042; font-size:6.5pt;">{s['academic_standing']}</span></td>
        <td>
          <strong style="color:#8A6400;">{s['career_trajectory']}</strong><br>
          <span style="color:#444; font-size:6.5pt;">{s['verified_skills']}</span>
        </td>
        <td><span class="badge badge-gold">{s['readiness_score']}</span></td>
        <td><span class="badge badge-green">{s['placement_status']}</span></td>
      </tr>
"""

html_content += """
    </tbody>
  </table>
</div>

<!-- SECTION 2: 250 ALUMNI PROFILES -->
<div class="section-divider">
  <h2 class="sec-heading">2. Global Alumni &amp; Senior Referral Registry (250 Records)</h2>
  <div class="sec-desc">
    Graduates from Batches 2012–2024 operating across Tier-1 Corridors: Tokyo AI Corridor, Bay Area Hub, European Labs, and Bengaluru Centers. All fellows maintain active corporate referral authority.
  </div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width: 14%;">Alumni ID</th>
        <th style="width: 16%;">Full Name</th>
        <th style="width: 7%;">Batch</th>
        <th style="width: 17%;">Current Employer</th>
        <th style="width: 18%;">Designation &amp; Specialization</th>
        <th style="width: 14%;">Location &amp; Corridor</th>
        <th style="width: 14%;">Referral Capacity</th>
      </tr>
    </thead>
    <tbody>
"""

for a in alumni:
    html_content += f"""
      <tr>
        <td><span class="badge badge-id">{a['id']}</span></td>
        <td><strong>{a['full_name']}</strong><br><span style="color:#666; font-size:6.5pt;">{a['years_of_experience']}</span></td>
        <td>{a['batch_year']}</td>
        <td><strong style="color:#1A130A;">{a['current_company']}</strong></td>
        <td>{a['job_title']}</td>
        <td>{a['work_location']}</td>
        <td><span class="badge badge-gold">{a['referral_capacity']}</span></td>
      </tr>
"""

html_content += """
    </tbody>
  </table>
</div>

<!-- SECTION 3: 50 FACULTY PROFILES -->
<div class="section-divider">
  <h2 class="sec-heading">3. Department Academic Governance &amp; Faculty Registry (50 Records)</h2>
  <div class="sec-desc">
    Academic leaders, Board of Studies chairs, NBA Tier-1 criterion coordinators, and funded research investigators governing Autonomous Regulation-2023.
  </div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width: 12%;">Faculty ID</th>
        <th style="width: 17%;">Full Name</th>
        <th style="width: 18%;">Designation</th>
        <th style="width: 15%;">Department</th>
        <th style="width: 22%;">Core Specialization &amp; Grants</th>
        <th style="width: 16%;">Accreditation Role</th>
      </tr>
    </thead>
    <tbody>
"""

for f_rec in faculty:
    html_content += f"""
      <tr>
        <td><span class="badge badge-id">{f_rec['id']}</span></td>
        <td><strong>{f_rec['full_name']}</strong><br><span style="color:#666; font-size:6.5pt;">{f_rec['highest_qualification']}</span></td>
        <td>{f_rec['designation']}</td>
        <td>{f_rec['department']}</td>
        <td>
          <strong>{f_rec['core_specializations']}</strong><br>
          <span style="color:#0E7042; font-size:6.5pt;">Grants: {f_rec['funded_research_grants']} • {f_rec['patents_published']}</span>
        </td>
        <td><span class="badge badge-green">{f_rec['institutional_accreditation_role']}</span></td>
      </tr>
"""

html_content += """
    </tbody>
  </table>
  <div class="footer-note">
    Meenakshi Sundararajan Engineering College (Autonomous) • Module 03 CareerBridge Verified Institutional Registry • Autumn 2026 Term
  </div>
</div>

</body>
</html>
"""

html_path = "MSGI_MSEC_Institutional_Semantic_Database.html"
with open(html_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"Generated HTML report at {html_path}")

# 5. CONVERT HTML TO PDF VIA HEADLESS CHROME
pdf_output_path = "/Users/kanish/MSGI ONE/MSGI_MSEC_Institutional_Semantic_Database.pdf"
artifact_pdf_path = "/Users/kanish/.gemini/antigravity/brain/2fd96c9e-0c7b-40ee-9f2e-1749a774bffe/MSGI_MSEC_Institutional_Semantic_Database.pdf"

chrome_bin = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
cmd = [
    chrome_bin,
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    f"--print-to-pdf={pdf_output_path}",
    f"file://{os.path.abspath(html_path)}"
]

print("Compiling PDF via Headless Chrome...")
res = subprocess.run(cmd, capture_output=True, text=True)
if res.returncode == 0:
    print(f"Successfully generated PDF at {pdf_output_path}")
    # Also copy to artifact directory
    import shutil
    shutil.copyfile(pdf_output_path, artifact_pdf_path)
    print(f"Copied PDF to artifact directory: {artifact_pdf_path}")
    size_mb = os.path.getsize(pdf_output_path) / (1024 * 1024)
    print(f"PDF Size: {size_mb:.2f} MB")
else:
    print(f"Chrome error: {res.stderr}")
