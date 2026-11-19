from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Event, EventRegistration, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/events", tags=["Module 06: Events & Reunions"])

class EventCreate(BaseModel):
    title: str
    event_type: str = "conference"
    date_time: str
    location: str
    is_virtual: bool = True
    virtual_link: Optional[str] = "https://nexus.msgi.edu/live"
    capacity: int = 200
    description: str
    banner_url: Optional[str] = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"

@router.get("")
def get_events(
    event_type: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Event)
    if event_type:
        query = query.filter(Event.event_type == event_type)
        
    events = query.order_by(Event.created_at.desc()).all()
    return [
        {
            "id": e.id,
            "title": e.title,
            "event_type": e.event_type,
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
            "qr_code": e.qr_code
        }
        for e in events
    ]

@router.post("")
def create_event(
    payload: EventCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    event = Event(
        title=payload.title,
        event_type=payload.event_type,
        organizer_id=current_user.id,
        organizer_name=current_user.full_name,
        department=current_user.department or "General",
        date_time=payload.date_time,
        location=payload.location,
        is_virtual=payload.is_virtual,
        virtual_link=payload.virtual_link or "",
        capacity=payload.capacity,
        description=payload.description,
        banner_url=payload.banner_url or "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        qr_code=f"MSGI-EVT-{payload.title[:6].upper()}"
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return {"message": "Event published successfully", "event_id": event.id}

@router.post("/{event_id}/register")
def register_for_event(
    event_id: str,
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
        return {"message": "You are already registered for this event", "status": existing.status}

    reg = EventRegistration(
        event_id=event.id,
        user_id=current_user.id,
        status="confirmed"
    )
    event.registered_count += 1
    db.add(reg)
    db.commit()
    return {
        "message": f"Successfully registered for {event.title}!",
        "status": "confirmed",
        "qr_checkin_code": event.qr_code,
        "virtual_link": event.virtual_link if event.is_virtual else None
    }
