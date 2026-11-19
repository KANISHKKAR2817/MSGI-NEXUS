from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.all_models import Community, CommunityPost, User
from backend.app.core.rbac import get_current_user

router = APIRouter(prefix="/communities", tags=["Module 10: Communities"])

class PostCreate(BaseModel):
    title: str
    content: str
    tags: str = "General"

@router.get("")
def get_communities(db: Session = Depends(get_db)):
    communities = db.query(Community).all()
    return [
        {
            "id": c.id,
            "name": c.name,
            "slug": c.slug,
            "category": c.category,
            "description": c.description,
            "member_count": c.member_count,
            "cover_image": c.cover_image
        }
        for c in communities
    ]

@router.get("/{slug}/posts")
def get_community_posts(slug: str, db: Session = Depends(get_db)):
    community = db.query(Community).filter(Community.slug == slug).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
        
    posts = db.query(CommunityPost).filter(CommunityPost.community_id == community.id).order_by(CommunityPost.created_at.desc()).all()
    return [
        {
            "id": p.id,
            "title": p.title,
            "content": p.content,
            "author_name": p.author_name,
            "tags": [t.strip() for t in p.tags.split(",") if t.strip()],
            "likes_count": p.likes_count,
            "comments_count": p.comments_count,
            "created_at": p.created_at.isoformat()
        }
        for p in posts
    ]

@router.post("/{slug}/posts")
def create_community_post(
    slug: str,
    payload: PostCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    community = db.query(Community).filter(Community.slug == slug).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
        
    post = CommunityPost(
        community_id=community.id,
        author_id=current_user.id,
        author_name=current_user.full_name,
        title=payload.title,
        content=payload.content,
        tags=payload.tags
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return {"message": "Post published", "post_id": post.id}
