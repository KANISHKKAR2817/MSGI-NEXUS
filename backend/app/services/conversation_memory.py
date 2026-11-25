import time
from typing import Dict, List, Optional
from threading import Lock

class ConversationMemoryManager:
    """
    Thread-safe, multi-tenant conversational memory manager.
    Maintains isolated multi-turn conversation contexts per user and session.
    Enforces TTL (Time To Live) and maximum turn capacity to prevent context bloat.
    """
    _instance = None
    _lock = Lock()

    def __init__(self, max_turns_per_session: int = 12, ttl_seconds: int = 3600):
        # Key: (user_id, session_id) -> List of message dicts {"role": str, "content": str, "timestamp": float}
        self._storage: Dict[str, List[Dict[str, any]]] = {}
        self._max_turns = max_turns_per_session
        self._ttl_seconds = ttl_seconds

    @classmethod
    def get_instance(cls) -> "ConversationMemoryManager":
        with cls._lock:
            if cls._instance is None:
                cls._instance = cls()
            return cls._instance

    def _get_key(self, user_id: str, session_id: Optional[str] = None) -> str:
        s_id = session_id or "default_session"
        return f"{user_id}::{s_id}"

    def get_history(self, user_id: str, session_id: Optional[str] = None) -> List[Dict[str, str]]:
        """
        Retrieves the conversation history for a specific user, filtering expired turns.
        Guarantees strict isolation between different users.
        """
        key = self._get_key(user_id, session_id)
        now = time.time()
        with self._lock:
            messages = self._storage.get(key, [])
            # Filter expired messages
            valid_messages = [
                m for m in messages
                if (now - m.get("timestamp", now)) < self._ttl_seconds
            ]
            self._storage[key] = valid_messages
            return [{"role": m["role"], "content": m["content"]} for m in valid_messages]

    def append_message(self, user_id: str, role: str, content: str, session_id: Optional[str] = None):
        """
        Appends a user or assistant message to the user's isolated session history.
        """
        if not user_id or not content.strip():
            return

        key = self._get_key(user_id, session_id)
        now = time.time()
        with self._lock:
            if key not in self._storage:
                self._storage[key] = []

            self._storage[key].append({
                "role": role,
                "content": content.strip(),
                "timestamp": now
            })

            # Enforce max turns limit (keep recent messages)
            if len(self._storage[key]) > self._max_turns * 2:
                self._storage[key] = self._storage[key][-(self._max_turns * 2):]

    def clear_history(self, user_id: str, session_id: Optional[str] = None):
        """Clears the session history for a specific user."""
        key = self._get_key(user_id, session_id)
        with self._lock:
            if key in self._storage:
                del self._storage[key]

# Global singleton accessor
conversation_memory = ConversationMemoryManager.get_instance()
