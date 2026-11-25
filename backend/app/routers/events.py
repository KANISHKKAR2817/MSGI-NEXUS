import json
import uuid
import datetime
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Event, EventRegistration, EventMemory, User
from backend.app.core.rbac import get_current_user, oauth2_scheme
from backend.app.core.security import decode_access_token

def get_optional_user(
    db: Session = Depends(get_db),
    token: Optional[str] = Depends(oauth2_scheme)
) -> Optional[User]:
    if not token:
        return None
    payload = decode_access_token(token)
    if not payload:
        return None
    user_id = payload.get("sub")
    if not user_id:
        return None
    return db.query(User).filter(User.id == user_id).first()

router = APIRouter(prefix="/events", tags=["Module 06: Events & Reunions"])

class EventCreate(BaseModel):
    title: str
    event_type: str = "reunion"  # reunion, conference, workshop, networking, hackathon
    target_batch: str = "All Batches"
    department: Optional[str] = "Institution-Wide"
    date_time: str
    location: str
    is_virtual: bool = False
    virtual_link: Optional[str] = ""
    capacity: int = 200
    description: str
    banner_url: Optional[str] = "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800"
    reunion_coordinator: Optional[str] = None
    highlight_quote: Optional[str] = None
    tags: Optional[str] = "Reunion, Alumni, Campus"
    agenda: Optional[List[dict]] = None

class RegisterPayload(BaseModel):
    batch_year: Optional[str] = None
    note: Optional[str] = None

class MemoryPayload(BaseModel):
    message: str
    batch_year: Optional[str] = None

def serialize_event(e: Event, current_user_id: Optional[str] = None, db: Optional[Session] = None):
    # Check registration
    is_registered = False
    ticket_code = None
    reg_status = None
    if current_user_id and db:
        reg = db.query(EventRegistration).filter(
            EventRegistration.event_id == e.id,
            EventRegistration.user_id == current_user_id
        ).first()
        if reg:
            is_registered = True
            ticket_code = reg.ticket_code
            reg_status = reg.status

    parsed_agenda = []
    if e.agenda:
        try:
            parsed_agenda = json.loads(e.agenda)
        except Exception:
            parsed_agenda = []

    tags_list = [t.strip() for t in (e.tags or "").split(",") if t.strip()]

    return {
        "id": e.id,
        "title": e.title,
        "event_type": e.event_type,
        "organizer_id": e.organizer_id,
        "organizer_name": e.organizer_name,
        "department": e.department,
        "date_time": e.date_time,
        "location": e.location,
        "is_virtual": e.is_virtual,
        "virtual_link": e.virtual_link,
        "capacity": e.capacity,
        "registered_count": e.registered_count,
        "banner_url": e.banner_url,
        "description": e.description,
        "qr_code": e.qr_code,
        "target_batch": e.target_batch or "All Batches",
        "agenda": parsed_agenda,
        "tags": tags_list,
        "reunion_coordinator": e.reunion_coordinator,
        "highlight_quote": e.highlight_quote,
        "is_registered": is_registered,
        "ticket_code": ticket_code,
        "registration_status": reg_status,
        "created_at": e.created_at.isoformat() if e.created_at else None
    }

@router.get("")
def get_events(
    event_type: Optional[str] = Query(None),
    target_batch: Optional[str] = Query(None),
    mode: Optional[str] = Query(None),  # 'virtual' or 'in_person'
    search: Optional[str] = Query(None),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    query = db.query(Event)

    if event_type and event_type.lower() != 'all':
        query = query.filter(Event.event_type == event_type.lower())

    if target_batch and target_batch.lower() != 'all':
        query = query.filter(Event.target_batch.ilike(f"%{target_batch}%"))

    if mode == 'virtual':
        query = query.filter(Event.is_virtual == True)
    elif mode == 'in_person':
        query = query.filter(Event.is_virtual == False)

    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Event.title.ilike(search_term)) |
            (Event.description.ilike(search_term)) |
            (Event.location.ilike(search_term)) |
            (Event.tags.ilike(search_term)) |
            (Event.organizer_name.ilike(search_term))
        )

    events = query.order_by(Event.created_at.desc()).all()
    user_id = current_user.id if current_user else None

    return [serialize_event(e, user_id, db) for e in events]

@router.get("/my-tickets")
def get_my_tickets(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    registrations = db.query(EventRegistration).filter(
        EventRegistration.user_id == current_user.id
    ).order_by(EventRegistration.registered_at.desc()).all()

    tickets = []
    for reg in registrations:
        evt = db.query(Event).filter(Event.id == reg.event_id).first()
        if evt:
            serialized = serialize_event(evt, current_user.id, db)
            serialized["registered_at"] = reg.registered_at.isoformat() if reg.registered_at else None
            serialized["attendee_name"] = current_user.full_name
            serialized["attendee_role"] = current_user.role
            serialized["attendee_department"] = current_user.department
            serialized["user_batch"] = reg.batch_year or "Class of 2026"
            tickets.append(serialized)

    return tickets

@router.get("/{event_id}")
def get_event_detail(
    event_id: str,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    user_id = current_user.id if current_user else None
    data = serialize_event(event, user_id, db)

    # Fetch confirmed attendees preview
    attendee_regs = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id
    ).limit(20).all()

    attendees = []
    for r in attendee_regs:
        u = db.query(User).filter(User.id == r.user_id).first()
        if u:
            attendees.append({
                "id": u.id,
                "name": u.full_name,
                "role": u.role,
                "department": u.department,
                "avatar_url": u.avatar_url or f"https://ui-avatars.com/api/?name={u.full_name}&background=1C160E&color=F5C542",
                "batch_year": r.batch_year or ("Class of 2018" if u.role == "alumni" else "Class of 2026")
            })
    data["attendees_preview"] = attendees

    # Fetch event memories / wall
    mems = db.query(EventMemory).filter(
        EventMemory.event_id == event_id
    ).order_by(EventMemory.created_at.desc()).all()

    data["memories"] = [
        {
            "id": m.id,
            "author_name": m.author_name,
            "author_role": m.author_role,
            "author_avatar": m.author_avatar,
            "author_batch": m.author_batch,
            "message": m.message,
            "created_at": m.created_at.isoformat() if m.created_at else None
        }
        for m in mems
    ]

    return data

@router.post("")
def create_event(
    payload: EventCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    agenda_str = json.dumps(payload.agenda) if payload.agenda else None
    qr = f"MSGI-{payload.event_type[:3].upper()}-{uuid.uuid4().hex[:6].upper()}"

    event = Event(
        title=payload.title,
        event_type=payload.event_type,
        organizer_id=current_user.id,
        organizer_name=current_user.full_name,
        department=payload.department or current_user.department or "Institution-Wide",
        date_time=payload.date_time,
        location=payload.location,
        is_virtual=payload.is_virtual,
        virtual_link=payload.virtual_link or "",
        capacity=payload.capacity,
        registered_count=1,
        banner_url=payload.banner_url or "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        description=payload.description,
        qr_code=qr,
        target_batch=payload.target_batch,
        agenda=agenda_str,
        tags=payload.tags,
        reunion_coordinator=payload.reunion_coordinator or current_user.full_name,
        highlight_quote=payload.highlight_quote
    )
    db.add(event)
    db.commit()
    db.refresh(event)

    # Auto register creator
    ticket_code = f"VIP-{uuid.uuid4().hex[:8].upper()}"
    reg = EventRegistration(
        event_id=event.id,
        user_id=current_user.id,
        status="confirmed",
        ticket_code=ticket_code,
        batch_year="Host / Organizer"
    )
    db.add(reg)
    db.commit()

    return {
        "message": f"Successfully published {payload.title}!",
        "event_id": event.id,
        "qr_code": qr
    }

@router.post("/{event_id}/register")
def register_for_event(
    event_id: str,
    payload: Optional[RegisterPayload] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    existing = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id,
        EventRegistration.user_id == current_user.id
    ).first()
    
    if existing:
        return {
            "message": f"You already have a confirmed RSVP for {event.title}!",
            "status": existing.status,
            "ticket_code": existing.ticket_code or f"TKT-{existing.id[:8].upper()}",
            "qr_code": event.qr_code,
            "event_title": event.title,
            "date_time": event.date_time,
            "location": event.location,
            "is_virtual": event.is_virtual,
            "virtual_link": event.virtual_link
        }

    ticket_code = f"PASS-{uuid.uuid4().hex[:8].upper()}"
    batch = payload.batch_year if payload and payload.batch_year else (
        "Class of 2018 (Alumni)" if current_user.role == "alumni" else "Class of 2026 (Student)"
    )
    note = payload.note if payload else None

    reg = EventRegistration(
        event_id=event.id,
        user_id=current_user.id,
        status="confirmed",
        ticket_code=ticket_code,
        batch_year=batch,
        note=note
    )
    event.registered_count = (event.registered_count or 0) + 1
    db.add(reg)
    db.commit()

    return {
        "message": f"RSVP Confirmed! Your Digital Pass for {event.title} is ready.",
        "status": "confirmed",
        "ticket_code": ticket_code,
        "qr_code": event.qr_code,
        "event_title": event.title,
        "date_time": event.date_time,
        "location": event.location,
        "is_virtual": event.is_virtual,
        "virtual_link": event.virtual_link
    }

@router.post("/{event_id}/cancel")
def cancel_registration(
    event_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reg = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id,
        EventRegistration.user_id == current_user.id
    ).first()
    if not reg:
        raise HTTPException(status_code=400, detail="No active registration found for this event")

    event = db.query(Event).filter(Event.id == event_id).first()
    if event and event.registered_count > 0:
        event.registered_count -= 1

    db.delete(reg)
    db.commit()
    return {"message": "RSVP registration cancelled successfully"}

@router.post("/{event_id}/memories")
def post_event_memory(
    event_id: str,
    payload: MemoryPayload,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    batch = payload.batch_year or (
        "Class of 2018 (Alumni)" if current_user.role == "alumni" else "Class of 2026 (Student)"
    )

    memory = EventMemory(
        event_id=event.id,
        user_id=current_user.id,
        author_name=current_user.full_name,
        author_role=current_user.role,
        author_avatar=current_user.avatar_url or f"https://ui-avatars.com/api/?name={current_user.full_name}&background=1C160E&color=F5C542",
        author_batch=batch,
        message=payload.message
    )
    db.add(memory)
    db.commit()
    db.refresh(memory)

    return {
        "id": memory.id,
        "author_name": memory.author_name,
        "author_role": memory.author_role,
        "author_avatar": memory.author_avatar,
        "author_batch": memory.author_batch,
        "message": memory.message,
        "created_at": memory.created_at.isoformat()
    }

class EventUpdate(BaseModel):
    title: Optional[str] = None
    event_type: Optional[str] = None
    target_batch: Optional[str] = None
    date_time: Optional[str] = None
    location: Optional[str] = None
    is_virtual: Optional[bool] = None
    virtual_link: Optional[str] = None
    capacity: Optional[int] = None
    description: Optional[str] = None
    reunion_coordinator: Optional[str] = None
    highlight_quote: Optional[str] = None

@router.put("/{event_id}")
def update_event(
    event_id: str,
    payload: EventUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # Authorize: admin, faculty, or event creator
    if current_user.role not in ['admin', 'faculty'] and event.organizer_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this event")

    for field, value in payload.dict(exclude_unset=True).items():
        if value is not None:
            setattr(event, field, value)

    db.commit()
    db.refresh(event)
    return {"message": "Event updated successfully", "event_id": event.id}

@router.delete("/{event_id}")
def delete_event(
    event_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # Authorize: admin, faculty, or creator
    if current_user.role not in ['admin', 'faculty'] and event.organizer_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this event")

    # Delete related registrations and memories
    db.query(EventRegistration).filter(EventRegistration.event_id == event_id).delete()
    db.query(EventMemory).filter(EventMemory.event_id == event_id).delete()
    db.delete(event)
    db.commit()
    return {"message": f"Event '{event.title}' deleted successfully"}

@router.get("/{event_id}/attendees")
def get_event_attendees(
    event_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    registrations = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id
    ).order_by(EventRegistration.registered_at.desc()).all()

    attendees = []
    for reg in registrations:
        u = db.query(User).filter(User.id == reg.user_id).first()
        if u:
            attendees.append({
                "registration_id": reg.id,
                "user_id": u.id,
                "name": u.full_name,
                "email": u.email,
                "role": u.role,
                "department": u.department or "General",
                "batch_year": reg.batch_year or "N/A",
                "ticket_code": reg.ticket_code or f"PASS-{reg.id[:8].upper()}",
                "status": reg.status,
                "checked_in": reg.checked_in or False,
                "registered_at": reg.registered_at.isoformat() if reg.registered_at else None,
                "note": reg.note
            })
    return {
        "event_id": event.id,
        "event_title": event.title,
        "capacity": event.capacity,
        "registered_count": len(attendees),
        "attendees": attendees
    }

@router.post("/{event_id}/check-in")
def toggle_attendee_check_in(
    event_id: str,
    payload: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reg_id = payload.get("registration_id")
    ticket_code = payload.get("ticket_code")

    query = db.query(EventRegistration).filter(EventRegistration.event_id == event_id)
    if reg_id:
        query = query.filter(EventRegistration.id == reg_id)
    elif ticket_code:
        query = query.filter(EventRegistration.ticket_code == ticket_code)
    else:
        raise HTTPException(status_code=400, detail="Must provide registration_id or ticket_code")

    reg = query.first()
    if not reg:
        raise HTTPException(status_code=404, detail="Registration record not found")

    reg.checked_in = not (reg.checked_in or False)
    db.commit()
    return {
        "message": f"Check-in status updated to {'CHECKED IN' if reg.checked_in else 'NOT CHECKED IN'}",
        "registration_id": reg.id,
        "checked_in": reg.checked_in
    }
