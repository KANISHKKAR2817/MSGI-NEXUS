from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field
import datetime

class AgentMessage(BaseModel):
    sender: str
    recipient: str = "orchestrator"
    content: str
    tool_calls: List[Dict[str, Any]] = []
    timestamp: str = Field(default_factory=lambda: datetime.datetime.utcnow().isoformat())

class WorkflowStep(BaseModel):
    step_id: str
    agent_name: str
    description: str
    status: str = "pending"  # pending, in_progress, awaiting_approval, completed, failed
    tool: Optional[str] = None
    input_data: Dict[str, Any] = {}
    output_data: Dict[str, Any] = {}
    requires_approval: bool = False
    approval_given: Optional[bool] = None

class OrchestratorState(BaseModel):
    workflow_id: str
    user_id: str
    user_role: str
    goal: str
    intent: str = ""
    status: str = "planning"  # planning, running, awaiting_approval, completed, failed
    plan: List[WorkflowStep] = []
    current_step_index: int = 0
    context: Dict[str, Any] = {}
    messages: List[AgentMessage] = []
    final_summary: str = ""
    created_at: str = Field(default_factory=lambda: datetime.datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.datetime.utcnow().isoformat())
