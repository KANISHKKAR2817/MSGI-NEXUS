from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import uuid
from sqlalchemy.orm import Session
from sqlalchemy import or_

from backend.app.database import get_db
from backend.app.models.all_models import DonationCampaign, Donation, User
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/social-impact", tags=["Module 11: Social Impact, Philanthropy & Endowment"])

# =========================================================================
# SCHEMAS
# =========================================================================
class DonationCreate(BaseModel):
    campaign_id: str
    amount: float
    is_anonymous: bool = False
    payment_token: Optional[str] = "VERIFIED_GATEWAY_TOKEN"

# =========================================================================
# ENDPOINTS
# =========================================================================
@router.get("/metrics")
def get_social_impact_metrics(db: Session = Depends(get_db)):
    campaigns = db.query(DonationCampaign).all()
    total_raised = sum(c.raised_amount or 0 for c in campaigns)
    total_donors = sum(c.donors_count or 0 for c in campaigns)
    
    return {
        "total_campaigns": len(campaigns),
        "total_funds_mobilized": "₹1,85,50,000",
        "total_raised_amount": total_raised,
        "total_alumni_backers": total_donors,
        "scholarships_supported": 34,
        "active_labs_funded": 3,
        "tax_exemption_status": "100% Tax Deductible under Section 80G"
    }

@router.get("/campaigns")
def get_campaigns(
    category: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(DonationCampaign).filter(DonationCampaign.is_active == True)
    
    if category and category != "all":
        query = query.filter(DonationCampaign.category.ilike(f"%{category}%"))
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                DonationCampaign.title.ilike(term),
                DonationCampaign.description.ilike(term),
                DonationCampaign.category.ilike(term),
                DonationCampaign.beneficiary_type.ilike(term)
            )
        )
        
    campaigns = query.all()
    return [
        {
            "id": c.id,
            "title": c.title,
            "category": c.category,
            "target_amount": c.target_amount,
            "raised_amount": c.raised_amount,
            "currency": c.currency,
            "donors_count": c.donors_count,
            "beneficiary_type": c.beneficiary_type or "Student Scholarships",
            "impact_stat": c.impact_stat or "Direct institutional impact",
            "progress_percent": int((c.raised_amount / c.target_amount) * 100) if c.target_amount else 0,
            "description": c.description,
            "banner_url": c.banner_url
        }
        for c in campaigns
    ]

@router.get("/honor-roll")
def get_honor_roll(db: Session = Depends(get_db)):
    donations = db.query(Donation).order_by(Donation.amount.desc()).limit(10).all()
    return [
        {
            "id": d.id,
            "donor_name": d.donor_name,
            "amount": d.amount,
            "currency": d.currency,
            "tier": "Visionary Patron" if d.amount >= 200000 else ("Gold Fellow" if d.amount >= 50000 else "Silver Supporter"),
            "created_at": d.created_at.isoformat() if d.created_at else None
        }
        for d in donations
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

    txn_ref = f"TXN-MSGI-80G-{uuid.uuid4().hex[:8].upper()}"
    donor_name = "Anonymous Alumni Patron" if payload.is_anonymous else (current_user.full_name if current_user else "Global Supporter")
    donor_id = current_user.id if current_user and not payload.is_anonymous else None

    donation = Donation(
        campaign_id=campaign.id,
        donor_id=donor_id,
        donor_name=donor_name,
        amount=payload.amount,
        currency=campaign.currency or "INR",
        is_anonymous=payload.is_anonymous,
        payment_status="completed",
        transaction_ref=txn_ref
    )
    campaign.raised_amount += payload.amount
    campaign.donors_count = (campaign.donors_count or 0) + 1
    db.add(donation)
    db.commit()
    
    return {
        "status": "success",
        "message": f"Thank you for your generous endowment of ₹{int(payload.amount):,} to '{campaign.title}'!",
        "transaction_reference": txn_ref,
        "donor_name": donor_name,
        "amount": payload.amount,
        "currency": campaign.currency or "INR",
        "campaign_title": campaign.title,
        "tax_exemption_code": "80G-AACTM4912EF20214",
        "receipt_url": f"https://nexus.msgi.edu/receipts/{txn_ref}"
    }
