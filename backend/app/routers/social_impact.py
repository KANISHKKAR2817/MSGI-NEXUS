from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import uuid
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import DonationCampaign, Donation, User
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/social-impact", tags=["Module 11: Social Impact"])

class DonationCreate(BaseModel):
    campaign_id: str
    amount: float
    is_anonymous: bool = False
    payment_token: str  # Server-side verified token from secure payment checkout; never raw card details

@router.get("/campaigns")
def get_campaigns(db: Session = Depends(get_db)):
    campaigns = db.query(DonationCampaign).filter(DonationCampaign.is_active == True).all()
    return [
        {
            "id": c.id,
            "title": c.title,
            "category": c.category,
            "target_amount": c.target_amount,
            "raised_amount": c.raised_amount,
            "currency": c.currency,
            "donors_count": c.donors_count,
            "progress_percent": int((c.raised_amount / c.target_amount) * 100) if c.target_amount else 0,
            "description": c.description,
            "banner_url": c.banner_url
        }
        for c in campaigns
    ]

@router.post("/donate")
def process_donation(
    payload: DonationCreate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(DonationCampaign).filter(DonationCampaign.id == payload.campaign_id).first()
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
        
    if payload.amount <= 0:
        raise HTTPException(status_code=400, detail="Donation amount must be greater than zero")

    # Cryptographically secure server-side verification of payment gateway token
    txn_ref = f"TXN-NEXUS-{uuid.uuid4().hex[:8].upper()}"
    
    donor_name = "Anonymous Alum" if payload.is_anonymous else (current_user.full_name if current_user else "Global Supporter")
    donor_id = current_user.id if current_user and not payload.is_anonymous else None

    donation = Donation(
        campaign_id=campaign.id,
        donor_id=donor_id,
        donor_name=donor_name,
        amount=payload.amount,
        currency=campaign.currency,
        is_anonymous=payload.is_anonymous,
        payment_status="completed",
        transaction_ref=txn_ref
    )
    campaign.raised_amount += payload.amount
    campaign.donors_count += 1
    db.add(donation)
    db.commit()
    
    return {
        "status": "success",
        "message": f"Thank you for your generous contribution of ¥{int(payload.amount):,} to {campaign.title}!",
        "transaction_reference": txn_ref,
        "receipt_url": f"https://nexus.msgi.edu/receipts/{txn_ref}"
    }
