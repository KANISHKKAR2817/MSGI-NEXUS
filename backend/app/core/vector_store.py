import math
import re
from typing import List, Dict, Any, Tuple

def tokenize(text: str) -> List[str]:
    """Tokenize and normalize text into lowercase tokens."""
    return re.findall(r'\b[a-zA-Z0-9_\-\.\#\+\$]{2,}\b', text.lower())

def compute_sparse_embedding(text: str, vocab_size: int = 128) -> List[float]:
    """
    Deterministic semantic hash embedding vector for fast cosine similarity
    without requiring external model weights download.
    """
    tokens = tokenize(text)
    vector = [0.0] * vocab_size
    if not tokens:
        return vector
        
    for token in tokens:
        idx = hash(token) % vocab_size
        vector[idx] += 1.0
        
    # L2 normalize
    norm = math.sqrt(sum(x * x for x in vector))
    if norm > 0:
        vector = [x / norm for x in vector]
    return vector

def cosine_similarity(v1: List[float], v2: List[float]) -> float:
    if not v1 or not v2 or len(v1) != len(v2):
        return 0.0
    dot = sum(a * b for a, b in zip(v1, v2))
    return max(0.0, min(1.0, dot))

def chunk_text(text: str, chunk_size: int = 400, overlap: int = 50) -> List[str]:
    """Chunk document text into overlapping segments."""
    paragraphs = text.split("\n\n")
    chunks = []
    current_chunk = []
    current_length = 0
    
    for p in paragraphs:
        p_clean = p.strip()
        if not p_clean:
            continue
        words = p_clean.split()
        if current_length + len(words) > chunk_size and current_chunk:
            chunks.append(" ".join(current_chunk))
            # overlap
            overlap_words = current_chunk[-overlap:] if len(current_chunk) > overlap else current_chunk
            current_chunk = list(overlap_words)
            current_length = len(current_chunk)
            
        current_chunk.extend(words)
        current_length += len(words)
        
    if current_chunk:
        chunks.append(" ".join(current_chunk))
    return chunks

class VectorStoreEngine:
    """Institutional Vector & Permission-Aware Semantic Engine."""
    
    @staticmethod
    def search_documents(
        query: str,
        chunks: List[Dict[str, Any]],
        user_role: str = "student",
        top_k: int = 4
    ) -> List[Dict[str, Any]]:
        """
        Retrieval augmented semantic search with permission filtering enforced BEFORE scoring.
        Combines cosine similarity with keyword BM25/term-frequency boosting.
        """
        query_vec = compute_sparse_embedding(query)
        query_tokens = set(tokenize(query))
        results = []
        
        for c in chunks:
            access_level = c.get("access_level", "public")
            # Enforce access permission
            if access_level == "restricted" and user_role not in ["admin", "faculty"]:
                continue
            if access_level == "internal" and user_role not in ["student", "alumni", "faculty", "admin"]:
                continue
                
            chunk_text_raw = c.get("text", "")
            title_raw = c.get("title", "")
            full_context = f"{title_raw} {chunk_text_raw}"
            doc_tokens = set(tokenize(full_context))
            
            # Semantic cosine similarity
            chunk_vec = c.get("embedding", [])
            if not chunk_vec:
                chunk_vec = compute_sparse_embedding(chunk_text_raw)
            cos_sim = cosine_similarity(query_vec, chunk_vec)
            
            # Exact token match boost (e.g. "internships", "tokyo", "policy")
            overlap = query_tokens.intersection(doc_tokens)
            keyword_score = len(overlap) / max(1, len(query_tokens))
            
            # Title match boost
            title_tokens = set(tokenize(title_raw))
            title_boost = len(query_tokens.intersection(title_tokens)) * 0.25
            
            final_score = (cos_sim * 0.4) + (keyword_score * 0.4) + title_boost
            
            if final_score > 0.1:
                results.append({
                    "document_id": c.get("document_id"),
                    "title": title_raw,
                    "category": c.get("category"),
                    "access_level": access_level,
                    "chunk_index": c.get("chunk_index", 0),
                    "text": chunk_text_raw,
                    "score": round(final_score, 4),
                    "citation": f"[{title_raw}, Sec {c.get('chunk_index', 1)}]"
                })
                
        results.sort(key=lambda x: x["score"], reverse=True)
        return results[:top_k]
