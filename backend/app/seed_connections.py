import sys
import os
import uuid
import datetime
from sqlalchemy.orm import Session

# Add project root to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from backend.app.database import SessionLocal
from backend.app.models.all_models import User, Connection

def seed_connections():
    db: Session = SessionLocal()
    
    users = {u.email: u for u in db.query(User).all()}
    print(f"Loaded {len(users)} users from database.")

    def create_or_update_conn(req_email, rec_email, status, note="", days_ago=3):
        req = users.get(req_email)
        rec = users.get(rec_email)
        if not req or not rec:
            print(f"User missing: req={req_email} ({bool(req)}), rec={rec_email} ({bool(rec)})")
            return

        existing = db.query(Connection).filter(
            ((Connection.requester_id == req.id) & (Connection.recipient_id == rec.id)) |
            ((Connection.requester_id == rec.id) & (Connection.recipient_id == req.id))
        ).first()

        if existing:
            existing.status = status
            existing.note = note
        else:
            conn = Connection(
                id=str(uuid.uuid4()),
                requester_id=req.id,
                recipient_id=rec.id,
                status=status,
                note=note,
                created_at=datetime.datetime.utcnow() - datetime.timedelta(days=days_ago)
            )
            db.add(conn)

    # 1. Connections for student@msgi.nexus (Aryan Sen)
    # Accepted Connections (Active Network)
    create_or_update_conn("alumni@msgi.nexus", "student@msgi.nexus", "accepted", "Connected via Tokyo Chapter Mentorship Program", days_ago=14)
    create_or_update_conn("alumni2@msgi.nexus", "student@msgi.nexus", "accepted", "Glad to guide your RL research exploration", days_ago=10)
    create_or_update_conn("priya.ramanathan@msgi.nexus", "student@msgi.nexus", "accepted", "Happy to help with distributed systems preparation", days_ago=8)
    create_or_update_conn("rahul.balaji@msgi.nexus", "student@msgi.nexus", "accepted", "Welcome to the MSEC engineering network!", days_ago=7)
    create_or_update_conn("vikram.nair@msgi.nexus", "student@msgi.nexus", "accepted", "Let's connect regarding cloud certifications and AWS architecture", days_ago=5)
    create_or_update_conn("sneha.ramaswamy@msgi.nexus", "student@msgi.nexus", "accepted", "Great to connect, feel free to reach out for mock interview practice", days_ago=4)
    create_or_update_conn("meera.krishnakumar@msgi.nexus", "student@msgi.nexus", "accepted", "Delighted to mentor MSEC frontend developers", days_ago=2)
    create_or_update_conn("aarohi.sen@msgi.nexus", "student@msgi.nexus", "accepted", "Connected through MSEC VLSI & Silicon Alumni Network", days_ago=6)
    create_or_update_conn("hiroshi.takahashi@msgi.nexus", "student@msgi.nexus", "accepted", "Happy to share notes on Tokyo MN-Core supercomputing clusters", days_ago=5)
    create_or_update_conn("ren.tanaka@msgi.nexus", "student@msgi.nexus", "accepted", "Let's sync regarding autonomous robotics perception at Woven by Toyota", days_ago=3)
    create_or_update_conn("devika.pillai@msgi.nexus", "student@msgi.nexus", "accepted", "Welcome! Feel free to reach out for Munich autonomous drive insights", days_ago=3)
    create_or_update_conn("kavya.nambiar@msgi.nexus", "student@msgi.nexus", "accepted", "Great connecting with you, Aryan! Excited to mentor your AI alignment research", days_ago=1)

    # Received Requests (Pending approval by student)
    create_or_update_conn("ananya.deshmukh@msgi.nexus", "student@msgi.nexus", "pending", "Hi Aryan, saw your recent open-source AI projects. Impressive work on agentic workflows! Let's connect.", days_ago=1)
    create_or_update_conn("keerthana.natarajan@msgi.nexus", "student@msgi.nexus", "pending", "Hey Aryan, love your work on real-time systems. Would be happy to share notes on Kafka and distributed data.", days_ago=1)
    create_or_update_conn("vignesh.sridharan@msgi.nexus", "student@msgi.nexus", "pending", "Greetings from Canva Sydney! Always glad to connect with fellow MSEC engineers working on modern stacks.", days_ago=2)
    create_or_update_conn("lucas.moreau@msgi.nexus", "student@msgi.nexus", "pending", "Bonjour Aryan, noticed your autonomous perception portfolio. Let's exchange perspectives on aerospace sensor telemetry.", days_ago=1)

    # Sent Requests (Pending approval by recipient)
    create_or_update_conn("student@msgi.nexus", "karthik.sundaram@msgi.nexus", "pending", "Hello Karthik sir, seeking your guidance on Azure AI architecture and enterprise LLMOps interview prep.", days_ago=1)
    create_or_update_conn("student@msgi.nexus", "gautam.rajagopal@msgi.nexus", "pending", "Hi Gautam, really inspired by your PyTorch compiler contributions. Would love to stay connected.", days_ago=2)
    create_or_update_conn("student@msgi.nexus", "sunita.subramanian@msgi.nexus", "pending", "Respected Ma'am, hoping to seek your mentorship on large-scale financial cloud architectures.", days_ago=1)

    # 2. Connections for alumni@msgi.nexus (Kenji Sato)
    create_or_update_conn("alumni@msgi.nexus", "alumni2@msgi.nexus", "accepted", "Class of 2018-2021 collaboration network", days_ago=30)
    create_or_update_conn("alumni@msgi.nexus", "alumni3@msgi.nexus", "accepted", "Tokyo - Bay Area robotics corridor", days_ago=25)
    create_or_update_conn("alumni@msgi.nexus", "priya.ramanathan@msgi.nexus", "accepted", "Distributed AI and system design sync", days_ago=20)
    create_or_update_conn("alumni@msgi.nexus", "karthik.sundaram@msgi.nexus", "accepted", "Enterprise AI & Cloud Architectures", days_ago=15)
    create_or_update_conn("alumni@msgi.nexus", "gautam.rajagopal@msgi.nexus", "accepted", "PyTorch & Sony Sensory Agent integration", days_ago=12)
    create_or_update_conn("swathi.muralidharan@msgi.nexus", "alumni@msgi.nexus", "pending", "Hi Kenji, following your robotic perception work at Sony AI. Let's catch up on autonomous agent frameworks!", days_ago=1)
    create_or_update_conn("balaji.ramamurthy@msgi.nexus", "alumni@msgi.nexus", "pending", "Kenji, wonderful work with the Tokyo alumni chapter. Let's discuss joint AI initiatives.", days_ago=2)
    create_or_update_conn("alumni@msgi.nexus", "harini.subramanian@msgi.nexus", "pending", "Harini, great keynote at NeurIPS! Hope we can collaborate on multi-agent robotic simulations.", days_ago=1)

    # 3. Inter-Alumni Connections
    create_or_update_conn("rahul.balaji@msgi.nexus", "balaji.ramamurthy@msgi.nexus", "accepted", "MSEC Chennai Senior Alumni Chapter", days_ago=40)
    create_or_update_conn("priya.ramanathan@msgi.nexus", "karthik.sundaram@msgi.nexus", "accepted", "Cloud Infra Alumni Working Group", days_ago=35)
    create_or_update_conn("arjun.venkatesh@msgi.nexus", "ananya.deshmukh@msgi.nexus", "accepted", "Bay Area Autonomous Systems & Hardware Meetup", days_ago=18)
    create_or_update_conn("siddharth.menon@msgi.nexus", "gautam.rajagopal@msgi.nexus", "accepted", "Cupertino - Menlo Park systems engineering group", days_ago=14)
    create_or_update_conn("ashwin.swaminathan@msgi.nexus", "vikram.nair@msgi.nexus", "accepted", "Enterprise Cloud Security & Infrastructure", days_ago=22)

    db.commit()

    total_conns = db.query(Connection).count()
    accepted_conns = db.query(Connection).filter(Connection.status == "accepted").count()
    pending_conns = db.query(Connection).filter(Connection.status == "pending").count()

    print(f"Connections seeded successfully! Total: {total_conns} (Accepted: {accepted_conns}, Pending: {pending_conns})")
    db.close()

if __name__ == "__main__":
    seed_connections()
