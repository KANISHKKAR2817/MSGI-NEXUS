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
    location_city: string;
    location_country: string;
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
}

export interface ProjectItem {
  id: string;
  title: string;
  abstract: string;
  department: string;
  lead_name: string;
  status: string;
  required_skills: string[];
  collaborators_count: number;
  github_url: string;
}

export interface StartupItem {
  id: string;
  name: string;
  tagline: string;
  founder_name: string;
  industry: string;
  stage: string;
  website: string;
  funding_raised: string;
  hiring_status: string;
  description: string;
  logo_url: string;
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
}

export interface CommunityItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  member_count: number;
  cover_image: string;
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
