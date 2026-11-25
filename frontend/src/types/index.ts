export type UserRole = 'student' | 'alumni' | 'faculty';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  department: string;
  headline: string;
  bio: string;
  location: string;
  avatar_url: string;
  phone?: string;
  settings?: Record<string, any>;
  is_verified: boolean;
  student_profile?: {
    student_id: string;
    batch_year: number;
    degree: string;
    cgpa: number;
    skills: string;
    interests: string;
    career_goals: string;
  };
  alumni_profile?: {
    graduation_year: number;
    current_company: string;
    current_designation: string;
    industry: string;
    skills: string;
    willing_to_mentor: boolean;
    willing_to_refer: boolean;
    location_city?: string;
    location_country?: string;
  };
}

export interface AlumniItem {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  avatar_url: string;
  department: string;
  headline: string;
  current_company: string;
  current_designation: string;
  industry: string;
  graduation_year: number;
  degree: string;
  experience_years: number;
  location_city: string;
  location_country: string;
  lat: number;
  lng: number;
  skills: string[];
  achievements: string;
  willing_to_mentor: boolean;
  willing_to_refer: boolean;
  match_reason?: string;
}

export interface GlobalChapter {
  id: string;
  name: string;
  city: string;
  country: string;
  continent: string;
  coordinates: { lat: number; lng: number };
  lead_alumni_name: string;
  member_count: number;
  description: string;
  banner_url: string;
  timezone?: string;
  utc_offset?: string;
  key_companies?: string[];
  upcoming_event?: string;
  lead_email?: string;
  lead_role?: string;
  guide_title?: string;
  hub_status?: string;
  latency_ms?: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  company_logo: string;
  location: string;
  work_type: string;
  job_type: string;
  salary_range: string;
  description: string;
  requirements: string[];
  department_affinity: string;
  created_at: string;
  is_active?: boolean;
  views_count?: number;
  recruiter_id?: string;
  applicant_count?: number;
  is_saved?: boolean;
  has_applied?: boolean;
  application_status?: string;
  match_score?: number;
}

export interface Mentor {
  id: string;
  user_id: string;
  full_name: string;
  avatar_url: string;
  headline?: string;
  role_type?: string;
  company: string;
  designation: string;
  department?: string;
  location: string;
  graduation_year?: number;
  experience_years: number;
  skills: string[];
  categories?: string[];
  rating: number;
  total_mentees: number;
  capacity?: number;
  slots_count?: number;
  availability: string;
  is_verified?: boolean;
}

export interface MentorshipMilestoneItem {
  id: string;
  title: string;
  description?: string;
  due_date?: string;
  is_completed: boolean;
  completed_at?: string;
}

export interface MentorshipGoalItem {
  id: string;
  title: string;
  description?: string;
  category: string;
  deadline?: string;
  status: string;
  progress_pct: number;
  mentor_feedback?: string;
  milestones: MentorshipMilestoneItem[];
}

export interface MentorshipSessionItem {
  id: string;
  match_id: string;
  title: string;
  agenda?: string;
  session_date: string;
  start_time: string;
  end_time: string;
  timezone: string;
  mode: string;
  meeting_link?: string;
  location?: string;
  status: string;
  notes?: string;
  follow_up_tasks?: string;
  is_mentor?: boolean;
  counterpart?: {
    id: string;
    name: string;
    avatar_url: string;
    headline: string;
    role: string;
  };
}

export interface MentorshipWorkspaceData {
  id: string;
  topic: string;
  goals: string;
  category: string;
  status: string;
  expected_duration: string;
  preferred_frequency: string;
  sessions_completed: number;
  mentor_rating: number;
  shared_notes: string;
  private_mentor_notes?: string;
  is_mentor: boolean;
  mentor: {
    id: string;
    full_name: string;
    avatar_url: string;
    headline: string;
    role: string;
  };
  mentee: {
    id: string;
    full_name: string;
    avatar_url: string;
    headline: string;
    role: string;
  };
  learning_goals: MentorshipGoalItem[];
  sessions: MentorshipSessionItem[];
}

export interface EventItem {
  id: string;
  title: string;
  event_type: string;
  organizer_id?: string;
  organizer_name: string;
  department: string;
  date_time: string;
  location: string;
  is_virtual: boolean;
  virtual_link?: string;
  capacity: number;
  registered_count: number;
  banner_url: string;
  description: string;
  qr_code: string;
  target_batch?: string;
  agenda?: Array<{ time: string; title: string; desc?: string; speaker?: string }>;
  tags?: string[];
  reunion_coordinator?: string;
  highlight_quote?: string;
  is_registered?: boolean;
  ticket_code?: string;
  registration_status?: string;
  created_at?: string;
  attendees_preview?: Array<{ id: string; name: string; role: string; department?: string; avatar_url: string; batch_year?: string }>;
  memories?: Array<{ id: string; author_name: string; author_role: string; author_avatar?: string; author_batch?: string; message: string; created_at: string }>;
  attendee_name?: string;
  attendee_role?: string;
  user_batch?: string;
  registered_at?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  abstract: string;
  category?: string;
  department: string;
  stage?: string;
  funding_status?: string;
  funding_amount?: string;
  faculty_advisor?: string;
  co_leads?: string;
  open_roles?: string[];
  publications?: string;
  patent_status?: string;
  lead_name: string;
  lead_user_id?: string;
  status: string;
  required_skills: string[];
  collaborators_count: number;
  likes_count?: number;
  github_url: string;
  demo_url?: string;
  created_at?: string;
  has_applied?: boolean;
  is_lead?: boolean;
  applications_count?: number;
  sponsorships_count?: number;
}

export interface ProjectApplicationItem {
  id: string;
  project_id: string;
  project_title?: string;
  department?: string;
  applicant_name?: string;
  applicant_email?: string;
  applicant_role?: string;
  applicant_department?: string;
  preferred_role: string;
  pitch_note: string;
  portfolio_url?: string;
  status: string;
  created_at?: string;
}

export interface ProjectSponsorshipItem {
  id: string;
  project_id: string;
  project_title?: string;
  sponsor_name?: string;
  sponsor_role?: string;
  sponsor_type: string;
  amount_or_details: string;
  notes?: string;
  status: string;
  created_at?: string;
}

export interface InnovationMetrics {
  total_projects: number;
  total_collaborators: number;
  total_funding_pledged: string;
  total_patents_and_papers: number;
  total_open_roles: number;
  sponsorships_count: number;
  applications_count: number;
  categories_breakdown: Record<string, number>;
}

export interface StartupItem {
  id: string;
  name: string;
  tagline: string;
  founder_name: string;
  founder_id?: string;
  co_founders?: string;
  batch_year?: string;
  industry: string;
  stage: string;
  website: string;
  pitch_deck_url?: string;
  funding_raised: string;
  valuation?: string;
  hiring_status: string;
  open_roles?: string[];
  incubation_status?: string;
  headquarters?: string;
  team_size?: number;
  upvotes_count?: number;
  description: string;
  logo_url: string;
  created_at?: string;
  has_inquired?: boolean;
  is_founder?: boolean;
  inquiries_count?: number;
}

export interface StartupInquiryItem {
  id: string;
  startup_id: string;
  startup_name?: string;
  sender_name?: string;
  sender_email?: string;
  sender_role?: string;
  inquiry_type: string;
  message: string;
  cheque_size_or_skills?: string;
  status: string;
  created_at?: string;
}

export interface StartupMetrics {
  total_startups: number;
  total_capital_raised: string;
  active_founders: number;
  open_startup_jobs: number;
  total_inquiries: number;
  incubated_count: number;
  industries_breakdown: Record<string, number>;
}

export interface CourseItem {
  id: string;
  title: string;
  instructor_name: string;
  category: string;
  level: string;
  duration_hours: number;
  modules_count: number;
  enrolled_count: number;
  rating: number;
  thumbnail_url: string;
  description: string;
  certification_name?: string;
  prerequisites?: string;
  syllabus?: Array<{
    module_number: number;
    title: string;
    hours: number;
    topics: string[];
    lab_project?: string;
  }>;
  is_enrolled?: boolean;
}

export interface CommunityItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  member_count: number;
  cover_image: string;
  rules?: string;
  is_member?: boolean;
}

export interface CampaignItem {
  id: string;
  title: string;
  category: string;
  target_amount: number;
  raised_amount: number;
  currency: string;
  donors_count: number;
  progress_percent: number;
  description: string;
  banner_url: string;
  beneficiary_type?: string;
  impact_stat?: string;
}

export interface CareerTwinData {
  id: string;
  user_id: string;
  target_role: string;
  target_country: string;
  readiness_score: number;
  skills_possessed: string[];
  skills_missing: string[];
  roadmap: Array<{
    phase: string;
    title: string;
    status: string;
    progress: number;
  }>;
  last_sync: string;
}

export interface OpportunityRadarItem {
  id: string;
  category: string;
  title: string;
  provider: string;
  location: string;
  match_score: number;
  freshness: string;
  explanation: string;
  action_link: string;
}

export interface AgentWorkflowState {
  workflow_id: string;
  status: string;
  requires_approval: boolean;
  approval_details?: string;
  plan: Array<{
    step_id: string;
    agent_name: string;
    description: string;
    status: string;
    tool?: string;
    input_data: any;
    output_data: any;
    requires_approval?: boolean;
    approval_given?: boolean;
  }>;
  results: Record<string, any>;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  link: string;
  is_read: boolean;
  created_at: string;
}

export interface AgentDirectoryItem {
  id: string;
  name: string;
  category: string;
  purpose: string;
  specialisation?: string;
  supported_tasks: string[];
  data_sources: string[];
  tools: string[];
  status: 'idle' | 'running' | 'planning' | 'awaiting_approval' | 'completed' | 'failed';
  latency_ms: number;
  success_rate: number;
  permission_level: string;
  recent_executions?: number;
}

export interface MissionItem {
  id: string;
  title: string;
  status: 'planning' | 'running' | 'awaiting_approval' | 'completed' | 'failed' | 'paused' | 'cancelled_by_user';
  progress_pct: number;
  total_steps: number;
  completed_steps: number;
  requires_approval: boolean;
  approval_details?: string;
  agents_assigned: string[];
  created_at?: string;
  updated_at?: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  type: 'institution' | 'department' | 'alumni' | 'faculty' | 'student' | 'company' | 'startup' | 'chapter' | 'skill' | 'opportunity' | 'research';
  val: number;
}

export interface KnowledgeGraphLink {
  source: string;
  target: string;
  relationship: string;
}

export interface KnowledgeGraphData {
  nodes: KnowledgeGraphNode[];
  links: KnowledgeGraphLink[];
}

export interface StudioWorkflowItem {
  id: string;
  name: string;
  description: string;
  trigger: string;
  condition: string;
  agent: string;
  action: string;
  requires_approval: boolean;
  status: 'active' | 'disabled';
  last_run: string;
  runs_count: number;
}

export interface SavedInsightItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  timestamp: string;
}

export interface ApprovalItem {
  id: string;
  mission_id: string;
  mission_title: string;
  requested_operation: string;
  requesting_agent: string;
  reason: string;
  expected_impact: string;
  required_permission: string;
  status: 'awaiting_approval' | 'approved' | 'rejected';
  created_at?: string;
}

export interface AgentTelemetry {
  status: string;
  system_identity: string;
  tagline: string;
  active_orchestrator: string;
  agents_online: number;
  agents_total: number;
  active_models: Array<{
    id: string;
    name: string;
    latency_ms: number;
    status: string;
  }>;
  latency_avg_ms: number;
  token_throughput_per_sec: number;
  vector_nodes_indexed: number;
  total_missions_executed: number;
  mission_success_rate: number;
  safety_verification_pass_rate: number;
  human_approval_gates_enforced: boolean;
  role_context: string;
  authorized_clearance: string;
}
