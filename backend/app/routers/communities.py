from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import or_

from backend.app.database import get_db
from backend.app.models.all_models import (
    Community, CommunityMembership, CommunityPost, PostComment, PostLike, User
)
from backend.app.core.rbac import get_current_user, get_optional_user

router = APIRouter(prefix="/communities", tags=["Module 10: Communities & Peer Circles"])

# =========================================================================
# SCHEMAS
# =========================================================================
class PostCreate(BaseModel):
    title: str
    content: str
    tags: str = "General"

class CommentCreate(BaseModel):
    content: str

# =========================================================================
# ENDPOINTS
# =========================================================================
@router.get("/metrics")
def get_community_metrics(db: Session = Depends(get_db)):
    communities = db.query(Community).all()
    posts = db.query(CommunityPost).all()
    total_members = sum(c.member_count or 0 for c in communities)
    
    return {
        "total_communities": len(communities),
        "total_members": total_members,
        "total_discussions": len(posts),
        "active_circles": len(communities)
    }

@router.get("")
def get_communities(
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    communities = db.query(Community).all()
    
    joined_ids = set()
    if current_user:
        memberships = db.query(CommunityMembership.community_id).filter(
            CommunityMembership.user_id == current_user.id
        ).all()
        joined_ids = {m[0] for m in memberships}

    return [
        {
            "id": c.id,
            "name": c.name,
            "slug": c.slug,
            "category": c.category,
            "description": c.description,
            "member_count": c.member_count,
            "cover_image": c.cover_image,
            "rules": c.rules,
            "is_member": c.id in joined_ids
        }
        for c in communities
    ]

@router.post("/{slug}/join")
def join_community(
    slug: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    community = db.query(Community).filter(Community.slug == slug).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
        
    existing = db.query(CommunityMembership).filter(
        CommunityMembership.community_id == community.id,
        CommunityMembership.user_id == current_user.id
    ).first()
    if existing:
        return {"message": f"Already a member of {community.name}"}
        
    m = CommunityMembership(
        community_id=community.id,
        user_id=current_user.id,
        role="member"
    )
    community.member_count = (community.member_count or 0) + 1
    db.add(m)
    db.commit()
    return {"message": f"Successfully joined {community.name}!"}

@router.post("/{slug}/leave")
def leave_community(
    slug: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    community = db.query(Community).filter(Community.slug == slug).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
        
    existing = db.query(CommunityMembership).filter(
        CommunityMembership.community_id == community.id,
        CommunityMembership.user_id == current_user.id
    ).first()
    if existing:
        db.delete(existing)
        community.member_count = max(0, (community.member_count or 1) - 1)
        db.commit()
    return {"message": f"Left {community.name}"}

@router.get("/feed/all")
def get_all_feed_posts(
    search: Optional[str] = Query(None),
    tag: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(CommunityPost)
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(or_(CommunityPost.title.ilike(term), CommunityPost.content.ilike(term)))
    if tag and tag != "all":
        query = query.filter(CommunityPost.tags.ilike(f"%{tag}%"))
        
    posts = query.order_by(CommunityPost.created_at.desc()).all()
    results = []
    for p in posts:
        comm = db.query(Community).filter(Community.id == p.community_id).first()
        results.append({
            "id": p.id,
            "community_id": p.community_id,
            "community_name": comm.name if comm else "General Circle",
            "community_slug": comm.slug if comm else "",
            "title": p.title,
            "content": p.content,
            "author_name": p.author_name,
            "tags": [t.strip() for t in (p.tags or "").split(",") if t.strip()],
            "likes_count": p.likes_count or 0,
            "comments_count": p.comments_count or 0,
            "created_at": p.created_at.isoformat() if p.created_at else None
        })
    return results

@router.get("/{slug}/posts")
def get_community_posts(slug: str, db: Session = Depends(get_db)):
    community = db.query(Community).filter(Community.slug == slug).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
        
    posts = db.query(CommunityPost).filter(CommunityPost.community_id == community.id).order_by(CommunityPost.created_at.desc()).all()
    return [
        {
            "id": p.id,
            "community_name": community.name,
            "community_slug": community.slug,
            "title": p.title,
            "content": p.content,
            "author_name": p.author_name,
            "tags": [t.strip() for t in (p.tags or "").split(",") if t.strip()],
            "likes_count": p.likes_count or 0,
            "comments_count": p.comments_count or 0,
            "created_at": p.created_at.isoformat() if p.created_at else None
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
        author_name=f"{current_user.full_name} ({current_user.role.capitalize()})",
        title=payload.title,
        content=payload.content,
        tags=payload.tags,
        likes_count=1,
        comments_count=0
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return {"message": "Discussion published to circle", "post_id": post.id}

@router.post("/posts/{post_id}/like")
def like_post(
    post_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    post = db.query(CommunityPost).filter(CommunityPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
        
    post.likes_count = (post.likes_count or 0) + 1
    db.commit()
    return {"message": "Post liked", "likes_count": post.likes_count}
