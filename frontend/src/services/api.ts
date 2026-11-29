import {
  User, AlumniItem, GlobalChapter, Job, Mentor, EventItem, ProjectItem,
  StartupItem, CourseItem, CommunityItem, CampaignItem, CareerTwinData,
  OpportunityRadarItem, AgentWorkflowState, NotificationItem
} from '../types';

const API_BASE = '/api/v1';

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('nexus_token') || sessionStorage.getItem('nexus_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Auth & Session
  async login(email: string, password: string, remember_me: boolean = false) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, remember_me }),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Login failed');
    return res.json();
  },

  async register(payload: {
    email: string;
    password: string;
    full_name: string;
    role: string;
    department?: string;
    graduation_year?: number;
    student_id?: string;
    current_company?: string;
    designation?: string;
    company_website?: string;
  }) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Registration failed');
    return res.json();
  },

  async forgotPassword(email: string) {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Password recovery request failed');
    return res.json();
  },

  async resetPassword(token: string, new_password: string) {
    const res = await fetch(`${API_BASE}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, new_password }),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Password reset failed');
    return res.json();
  },

  async verifyEmail(token: string) {
    const res = await fetch(`${API_BASE}/auth/verify-email?token=${encodeURIComponent(token)}`);
    if (!res.ok) throw new Error((await res.json()).detail || 'Email verification failed');
    return res.json();
  },

  async resendVerification(email: string) {
    const res = await fetch(`${API_BASE}/auth/resend-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Failed to dispatch verification email');
    return res.json();
  },

  async getGoogleOAuthStatus() {
    const res = await fetch(`${API_BASE}/auth/oauth/google`);
    return res.json();
  },

  async logout() {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
    } catch {
      // Ignore network errors on logout
    }
  },

  async quickSwitch(role: string) {
    const res = await fetch(`${API_BASE}/auth/quick-switch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Switch failed');
    return res.json();
  },

  async getMe(): Promise<User> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to load user profile');
    return res.json();
  },

  async updateProfile(payload: Record<string, any>): Promise<any> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Failed to update profile');
    return res.json();
  },

  async getSettings(): Promise<any> {
    const res = await fetch(`${API_BASE}/auth/settings`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to load user settings');
    return res.json();
  },

  async updateSettings(payload: Record<string, any>): Promise<any> {
    const res = await fetch(`${API_BASE}/auth/settings`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Failed to update settings');
    return res.json();
  },

  // Module 01: Global Alumni Network
  async getAlumniOverview(): Promise<any> {
    const res = await fetch(`${API_BASE}/network/overview`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAlumni(filters?: {
    q?: string;
    department?: string;
    graduation_year?: number;
    country?: string;
    city?: string;
    industry?: string;
    skills?: string;
    willing_to_mentor?: boolean;
    willing_to_refer?: boolean;
    sort_by?: string;
    skip?: number;
    limit?: number;
  }): Promise<{ total: number; items: AlumniItem[]; skip?: number; limit?: number }> {
    const params = new URLSearchParams();
    if (filters?.q) params.append('q', filters.q);
    if (filters?.department) params.append('department', filters.department);
    if (filters?.graduation_year) params.append('graduation_year', String(filters.graduation_year));
    if (filters?.country) params.append('country', filters.country);
    if (filters?.city) params.append('city', filters.city);
    if (filters?.industry) params.append('industry', filters.industry);
    if (filters?.skills) params.append('skills', filters.skills);
    if (filters?.willing_to_mentor !== undefined) params.append('willing_to_mentor', String(filters.willing_to_mentor));
    if (filters?.willing_to_refer !== undefined) params.append('willing_to_refer', String(filters.willing_to_refer));
    if (filters?.sort_by) params.append('sort_by', filters.sort_by);
    if (filters?.skip !== undefined) params.append('skip', String(filters.skip));
    if (filters?.limit !== undefined) params.append('limit', String(filters.limit));
    const res = await fetch(`${API_BASE}/network/alumni?${params.toString()}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAlumniDetail(alumni_id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/network/alumni/${alumni_id}`, { headers: getAuthHeaders() });
    if (!res.ok) throw new Error('Alumni profile not found');
    return res.json();
  },

  async getAlumniRecommendations(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/recommendations`, { headers: getAuthHeaders() });
    return res.json();
  },

  async sendConnection(recipient_id: string, note: string) {
    const res = await fetch(`${API_BASE}/network/connect`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ recipient_id, note }),
    });
    return res.json();
  },

  async getMyConnections(): Promise<any> {
    const res = await fetch(`${API_BASE}/network/connections`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getConnectionRequests(): Promise<{ received: any[]; sent: any[] }> {
    const res = await fetch(`${API_BASE}/network/requests`, { headers: getAuthHeaders() });
    return res.json();
  },

  async respondConnection(connection_id: string, action: 'accept' | 'reject') {
    const res = await fetch(`${API_BASE}/network/respond`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ connection_id, action }),
    });
    return res.json();
  },

  async withdrawConnection(connection_id: string) {
    const res = await fetch(`${API_BASE}/network/withdraw`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ connection_id }),
    });
    return res.json();
  },

  async removeConnection(connection_id: string) {
    const res = await fetch(`${API_BASE}/network/remove/${connection_id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getFollowingList(): Promise<{ following: any[]; followers: any[] }> {
    const res = await fetch(`${API_BASE}/network/following`, { headers: getAuthHeaders() });
    return res.json();
  },

  async toggleFollow(target_user_id: string) {
    const res = await fetch(`${API_BASE}/network/follow/${target_user_id}`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async toggleFollowAlumni(target_user_id: string) {
    return this.toggleFollow(target_user_id);
  },

  async getBatchNetworks(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/batches`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getDepartmentNetworks(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/departments`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getFeaturedAlumni(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/featured`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAlumniStories(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/stories`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAlumniActivities(limit?: number): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/activities${limit ? `?limit=${limit}` : ''}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async createAlumniActivity(payload: { activity_type: string; title: string; content: string; tags?: string }) {
    const res = await fetch(`${API_BASE}/network/activities`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async likeAlumniActivity(activity_id: string) {
    const res = await fetch(`${API_BASE}/network/activities/${activity_id}/like`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async commentAlumniActivity(activity_id: string, comment: string) {
    const res = await fetch(`${API_BASE}/network/activities/${activity_id}/comment`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ comment }),
    });
    return res.json();
  },

  async getMyNetworkProfile(): Promise<any> {
    const res = await fetch(`${API_BASE}/network/my-profile`, { headers: getAuthHeaders() });
    return res.json();
  },

  async updateMyNetworkProfile(payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/network/my-profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async runAIAlumniDiscovery(query: string, model: string = 'gemini-1.5-pro'): Promise<any> {
    const res = await fetch(`${API_BASE}/network/ai-discovery`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ query, model }),
    });
    return res.json();
  },

  async getAlumniCommunities(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/communities`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getResearchConnections(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/research-connections`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getIndustryConnections(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/industry-connections`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCollaborationOpportunities(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/collaboration-opportunities`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCareerInspiration(): Promise<any> {
    const res = await fetch(`${API_BASE}/network/career-inspiration`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAlumniAchievements(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/network/achievements`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Module 02: Global Connect
  async getChapters(): Promise<GlobalChapter[]> {
    const res = await fetch(`${API_BASE}/global-connect/chapters`);
    return res.json();
  },

  async getGlobalStats(): Promise<any> {
    const res = await fetch(`${API_BASE}/global-connect/stats`);
    return res.json();
  },

  async getMapData(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/global-connect/map-data`);
    return res.json();
  },

  async getCountryMembers(country?: string): Promise<any> {
    const url = country
      ? `${API_BASE}/global-connect/country-members?country=${encodeURIComponent(country)}`
      : `${API_BASE}/global-connect/country-members`;
    const res = await fetch(url);
    return res.json();
  },

  async getGlobalPartnerships(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/global-connect/partnerships`);
    return res.json();
  },

  async getGlobalAmbassadors(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/global-connect/ambassadors`);
    return res.json();
  },

  async submitRelocationRequest(payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/global-connect/relocate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async sendChapterLeadMessage(payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/global-connect/contact-lead`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Module 03: CareerBridge
  async getJobs(filters?: {
    q?: string;
    work_type?: string;
    job_type?: string;
    location?: string;
    department?: string;
    status?: string;
  }): Promise<Job[]> {
    const params = new URLSearchParams();
    if (filters?.q) params.append('q', filters.q);
    if (filters?.work_type && filters.work_type !== 'all') params.append('work_type', filters.work_type);
    if (filters?.job_type && filters.job_type !== 'all') params.append('job_type', filters.job_type);
    if (filters?.location && filters.location !== 'all') params.append('location', filters.location);
    if (filters?.department && filters.department !== 'all') params.append('department', filters.department);
    if (filters?.status) params.append('status', filters.status);
    try {
      const res = await fetch(`${API_BASE}/career/jobs?${params.toString()}`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },

  async getJobDetail(job_id: string): Promise<Job> {
    const res = await fetch(`${API_BASE}/career/jobs/${job_id}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async applyToJob(job_id: string, cover_note: string, resume_url?: string) {
    const res = await fetch(`${API_BASE}/career/apply`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ job_id, cover_note, resume_url }),
    });
    return res.json();
  },

  async createJob(payload: any) {
    const res = await fetch(`${API_BASE}/career/jobs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async updateJob(job_id: string, payload: any) {
    const res = await fetch(`${API_BASE}/career/jobs/${job_id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async toggleJobStatus(job_id: string) {
    const res = await fetch(`${API_BASE}/career/jobs/${job_id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async toggleSaveJob(job_id: string) {
    const res = await fetch(`${API_BASE}/career/jobs/${job_id}/save`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getSavedJobs(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/saved-jobs`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getUserApplications(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/applications`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getRecruiterApplicants(job_id?: string, status?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (job_id) params.append('job_id', job_id);
    if (status) params.append('status', status);
    const res = await fetch(`${API_BASE}/career/recruiter/applicants?${params.toString()}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async updateApplicationStatus(app_id: string, status: string, reason?: string) {
    const res = await fetch(`${API_BASE}/career/applications/${app_id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, reason }),
    });
    return res.json();
  },

  async getApplicationNotes(app_id: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/applications/${app_id}/notes`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async addApplicationNote(app_id: string, note_text: string) {
    const res = await fetch(`${API_BASE}/career/applications/${app_id}/notes`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ note_text }),
    });
    return res.json();
  },

  async getReferrals(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/referrals`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async createReferral(job_id: string, candidate_id: string, notes: string) {
    const res = await fetch(`${API_BASE}/career/referrals`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ job_id, candidate_id, notes }),
    });
    return res.json();
  },

  async respondReferral(ref_id: string, status: string) {
    const res = await fetch(`${API_BASE}/career/referrals/${ref_id}/respond`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  async getInterviews(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/interviews`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async scheduleInterview(payload: any) {
    const res = await fetch(`${API_BASE}/career/interviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async updateInterview(int_id: string, payload: any) {
    const res = await fetch(`${API_BASE}/career/interviews/${int_id}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async searchTalent(filters?: { skills?: string; department?: string; min_cgpa?: number; q?: string }): Promise<any[]> {
    const params = new URLSearchParams();
    if (filters?.skills) params.append('skills', filters.skills);
    if (filters?.department) params.append('department', filters.department);
    if (filters?.min_cgpa) params.append('min_cgpa', String(filters.min_cgpa));
    if (filters?.q) params.append('q', filters.q);
    const res = await fetch(`${API_BASE}/career/talent?${params.toString()}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getFacultyPlacementInsights(department?: string): Promise<any> {
    const params = department ? `?department=${encodeURIComponent(department)}` : '';
    const res = await fetch(`${API_BASE}/career/faculty/insights${params}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getPlacementAnnouncements(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/career/faculty/announcements`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async createPlacementAnnouncement(payload: { title: string; content: string; priority?: string; department?: string }) {
    const res = await fetch(`${API_BASE}/career/faculty/announcements`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async getRecruiterAnalytics(): Promise<any> {
    const res = await fetch(`${API_BASE}/career/recruiter/analytics`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async aiAnalyzeResume(resume_text: string, target_role?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/career/ai/resume-analyzer`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ resume_text, target_role }),
    });
    return res.json();
  },

  async aiAnalyzeSkillGap(job_id: string, candidate_skills?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/career/ai/skill-gap`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ job_id, candidate_skills }),
    });
    return res.json();
  },

  async aiInterviewPrep(job_title: string, company: string, job_requirements?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/career/ai/interview-prep`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ job_title, company, job_requirements }),
    });
    return res.json();
  },

  async aiInterviewEval(company: string, role: string, question: string, rubric: string, candidate_answer: string): Promise<any> {
    const res = await fetch(`${API_BASE}/career/ai/interview-eval`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ company, role, question, rubric, candidate_answer }),
    });
    return res.json();
  },

  async aiCareerPath(current_department?: string, target_trajectory?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/career/ai/career-path`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ current_department, target_trajectory }),
    });
    return res.json();
  },

  // Module 04: MentorMatch
  async getMentorshipOverview(): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/overview`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getMentors(params?: Record<string, string>): Promise<any[]> {
    const query = params ? `?${new URLSearchParams(params).toString()}` : '';
    const res = await fetch(`${API_BASE}/mentorship/mentors${query}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async aiMatchMentors(goals: string, department?: string, preferred_category?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/ai/match`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ goals, department, preferred_category }),
    });
    return res.json();
  },

  async invokeMentorshipAI(agent_name: string, context: Record<string, any> = {}): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/ai/orchestrator`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ agent_name, context }),
    });
    return res.json();
  },

  async applyAIRoadmap(payload: { match_id: string; goal_title: string; description: string; category?: string; deadline?: string; milestones: any[] }): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/ai/apply-roadmap`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async requestMentorship(mentor_id: string, topic: string, goals: string, category: string = 'career_guidance', expected_duration: string = '3 months', preferred_frequency: string = 'Bi-weekly') {
    const res = await fetch(`${API_BASE}/mentorship/request`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ mentor_id, topic, goals, category, expected_duration, preferred_frequency }),
    });
    return res.json();
  },

  async getMentorshipRequests(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/mentorship/requests`, { headers: getAuthHeaders() });
    return res.json();
  },

  async updateRequestStatus(match_id: string, status: string, decline_reason?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/requests/${match_id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, decline_reason }),
    });
    return res.json();
  },

  async getMyMentorships(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/mentorship/my-mentorships`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getMentorshipWorkspace(match_id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/workspace/${match_id}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async updateWorkspaceNotes(match_id: string, shared_notes?: string, private_mentor_notes?: string): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/workspace/${match_id}/notes`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ shared_notes, private_mentor_notes }),
    });
    return res.json();
  },

  async createGoal(payload: { match_id: string; title: string; description?: string; category?: string; deadline?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/goals`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async updateGoal(goal_id: string, payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/goals/${goal_id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async addMilestone(goal_id: string, payload: { title: string; description?: string; due_date?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/goals/${goal_id}/milestones`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async toggleMilestone(milestone_id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/milestones/${milestone_id}/toggle`, {
      method: 'PUT',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getMentorshipSessions(status_filter?: string): Promise<any[]> {
    const query = status_filter ? `?status_filter=${encodeURIComponent(status_filter)}` : '';
    const res = await fetch(`${API_BASE}/mentorship/sessions${query}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async scheduleSession(payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/sessions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async updateSession(session_id: string, payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/sessions/${session_id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async getMentorAvailability(mentor_id: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/mentorship/availability/${mentor_id}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async addAvailabilitySlot(payload: any): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/availability`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async submitMentorshipFeedback(payload: { match_id: string; session_id?: string; rating: number; feedback_text: string; areas_of_improvement?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/mentorship/feedback`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Module 06: Events & Reunions
  async getEvents(params?: { event_type?: string; target_batch?: string; mode?: string; search?: string }): Promise<EventItem[]> {
    const query = new URLSearchParams();
    if (params?.event_type && params.event_type !== 'all') query.append('event_type', params.event_type);
    if (params?.target_batch && params.target_batch !== 'all') query.append('target_batch', params.target_batch);
    if (params?.mode && params.mode !== 'all') query.append('mode', params.mode);
    if (params?.search) query.append('search', params.search);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    const res = await fetch(`${API_BASE}/events${queryString}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getEventDetail(event_id: string): Promise<EventItem> {
    const res = await fetch(`${API_BASE}/events/${event_id}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getMyEventTickets(): Promise<EventItem[]> {
    const res = await fetch(`${API_BASE}/events/my-tickets`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async registerEvent(event_id: string, payload?: { batch_year?: string; note?: string }) {
    const res = await fetch(`${API_BASE}/events/${event_id}/register`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload || {}),
    });
    return res.json();
  },

  async cancelEventRegistration(event_id: string) {
    const res = await fetch(`${API_BASE}/events/${event_id}/cancel`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async createEvent(payload: any) {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async postEventMemory(event_id: string, message: string, batch_year?: string) {
    const res = await fetch(`${API_BASE}/events/${event_id}/memories`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ message, batch_year }),
    });
    return res.json();
  },

  async deleteEvent(event_id: string) {
    const res = await fetch(`${API_BASE}/events/${event_id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async updateEvent(event_id: string, payload: any) {
    const res = await fetch(`${API_BASE}/events/${event_id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async getEventAttendees(event_id: string) {
    const res = await fetch(`${API_BASE}/events/${event_id}/attendees`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async toggleAttendeeCheckIn(event_id: string, payload: { registration_id?: string; ticket_code?: string }) {
    const res = await fetch(`${API_BASE}/events/${event_id}/check-in`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Module 07: Innovation Hub & Research Collaboration
  async getProjects(params?: {
    category?: string;
    stage?: string;
    funding?: string;
    department?: string;
    search?: string;
  }): Promise<ProjectItem[]> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.append('category', params.category);
    if (params?.stage && params.stage !== 'all') query.append('stage', params.stage);
    if (params?.funding && params.funding !== 'all') query.append('funding', params.funding);
    if (params?.department && params.department !== 'all') query.append('department', params.department);
    if (params?.search) query.append('search', params.search);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    const res = await fetch(`${API_BASE}/collaboration/projects${queryString}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getProjectDetail(projectId: string): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async createProject(data: any): Promise<{ message: string; project_id: string }> {
    const res = await fetch(`${API_BASE}/collaboration/projects`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateProject(projectId: string, data: any): Promise<{ message: string; project_id: string }> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteProject(projectId: string): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async likeProject(projectId: string): Promise<{ message: string; likes_count: number }> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/like`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async applyToProject(projectId: string, data: { preferred_role: string; pitch_note: string; portfolio_url?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/apply`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async joinProject(projectId: string): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/join`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getProjectApplications(projectId: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/applications`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async updateProjectApplicationStatus(projectId: string, applicationId: string, status: string): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/applications/${applicationId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  async sponsorProject(projectId: string, data: { sponsor_type: string; amount_or_details: string; notes?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/sponsor`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getProjectSponsorships(projectId: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/collaboration/projects/${projectId}/sponsorships`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getInnovationMetrics(): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/metrics`);
    return res.json();
  },

  async getMyInnovationPortfolio(): Promise<any> {
    const res = await fetch(`${API_BASE}/collaboration/my-portfolio`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // Module 08: Startup Ecosystem & Founder Guild
  async getStartups(params?: {
    stage?: string;
    industry?: string;
    hiring?: string;
    search?: string;
  }): Promise<StartupItem[]> {
    const query = new URLSearchParams();
    if (params?.stage && params.stage !== 'all') query.append('stage', params.stage);
    if (params?.industry && params.industry !== 'all') query.append('industry', params.industry);
    if (params?.hiring && params.hiring !== 'all') query.append('hiring', params.hiring);
    if (params?.search) query.append('search', params.search);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    const res = await fetch(`${API_BASE}/startups${queryString}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getStartupDetail(startupId: string): Promise<any> {
    const res = await fetch(`${API_BASE}/startups/${startupId}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async createStartup(data: any): Promise<{ message: string; startup_id: string }> {
    const res = await fetch(`${API_BASE}/startups`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateStartup(startupId: string, data: any): Promise<{ message: string; startup_id: string }> {
    const res = await fetch(`${API_BASE}/startups/${startupId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteStartup(startupId: string): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/startups/${startupId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async upvoteStartup(startupId: string): Promise<{ message: string; upvotes_count: number }> {
    const res = await fetch(`${API_BASE}/startups/${startupId}/upvote`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async inquireStartup(startupId: string, data: { inquiry_type: string; message: string; cheque_size_or_skills?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/startups/${startupId}/inquire`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getStartupInquiries(startupId: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/startups/${startupId}/inquiries`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async updateStartupInquiryStatus(startupId: string, inquiryId: string, status: string): Promise<any> {
    const res = await fetch(`${API_BASE}/startups/${startupId}/inquiries/${inquiryId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  async getStartupMetrics(): Promise<any> {
    const res = await fetch(`${API_BASE}/startups/metrics`);
    return res.json();
  },

  async getMyVentures(): Promise<any> {
    const res = await fetch(`${API_BASE}/startups/my/ventures`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // Module 09: Learning Academy
  async getLearningMetrics(): Promise<any> {
    const res = await fetch(`${API_BASE}/learning/metrics`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCourses(category?: string, level?: string, search?: string): Promise<CourseItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (level && level !== 'all') params.append('level', level);
    if (search && search.trim()) params.append('search', search.trim());
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/learning/courses${query}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCourseDetail(course_id: string): Promise<CourseItem> {
    const res = await fetch(`${API_BASE}/learning/courses/${course_id}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async enrollCourse(course_id: string) {
    const res = await fetch(`${API_BASE}/learning/courses/${course_id}/enroll`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getMyCourses(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/learning/my-courses`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Module 10: Communities
  async getCommunityMetrics(): Promise<any> {
    const res = await fetch(`${API_BASE}/communities/metrics`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCommunities(): Promise<CommunityItem[]> {
    const res = await fetch(`${API_BASE}/communities`, { headers: getAuthHeaders() });
    return res.json();
  },

  async joinCommunity(slug: string) {
    const res = await fetch(`${API_BASE}/communities/${slug}/join`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async leaveCommunity(slug: string) {
    const res = await fetch(`${API_BASE}/communities/${slug}/leave`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getAllFeedPosts(search?: string, tag?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (search && search.trim()) params.append('search', search.trim());
    if (tag && tag !== 'all') params.append('tag', tag);
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/communities/feed/all${query}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCommunityPosts(slug: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/communities/${slug}/posts`, { headers: getAuthHeaders() });
    return res.json();
  },

  async createPost(slug: string, title: string, content: string, tags: string) {
    const res = await fetch(`${API_BASE}/communities/${slug}/posts`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ title, content, tags }),
    });
    return res.json();
  },

  async likeCommunityPost(post_id: string) {
    const res = await fetch(`${API_BASE}/communities/posts/${post_id}/like`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // Module 11: Social Impact
  async getSocialImpactMetrics(): Promise<any> {
    const res = await fetch(`${API_BASE}/social-impact/metrics`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getCampaigns(category?: string, search?: string): Promise<CampaignItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/social-impact/campaigns${query}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getHonorRoll(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/social-impact/honor-roll`, { headers: getAuthHeaders() });
    return res.json();
  },

  async donate(campaign_id: string, amount: number, is_anonymous: boolean = false) {
    const res = await fetch(`${API_BASE}/social-impact/donate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        campaign_id,
        amount,
        is_anonymous,
        payment_token: 'tok_verified_secure_checkout_session',
      }),
    });
    return res.json();
  },

  // Module 12: Institutional Intelligence
  async getInstitutionalAnalytics(): Promise<any> {
    const res = await fetch(`${API_BASE}/institution/analytics`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getDocuments(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/institution/documents`, { headers: getAuthHeaders() });
    return res.json();
  },

  async exportInstitutionalReport(reportType = 'comprehensive', format = 'json'): Promise<any> {
    const res = await fetch(`${API_BASE}/institution/reports/export?report_type=${encodeURIComponent(reportType)}&format=${encodeURIComponent(format)}`, {
      headers: getAuthHeaders(),
    });
    if (format === 'csv') {
      return res.text();
    }
    return res.json();
  },

  // Signature Innovations: Career Twin
  async getCareerTwin(): Promise<CareerTwinData> {
    const res = await fetch(`${API_BASE}/innovations/career-twin`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Signature Innovations: Opportunity Radar
  async getOpportunityRadar(category?: string): Promise<{ total_radar_opportunities: number; target_affinity: string; items: OpportunityRadarItem[] }> {
    const params = category ? `?category=${encodeURIComponent(category)}` : '';
    const res = await fetch(`${API_BASE}/innovations/opportunity-radar${params}`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Signature Innovations: Relationship Graph
  async getRelationshipGraph(): Promise<{ nodes: any[]; links: any[]; insights: string[] }> {
    const res = await fetch(`${API_BASE}/innovations/relationship-graph`);
    return res.json();
  },

  // Signature Innovations: Institutional Memory (RAG)
  async queryRAG(query: string): Promise<{ query: string; grounded_response: string; citations: any[] }> {
    const res = await fetch(`${API_BASE}/innovations/rag/query`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ query }),
    });
    return res.json();
  },

  // Agentic AI Command Centre & Conversational Intelligence (Gemini, Claude, ChatGPT)
  async chatWithIntelligence(payload: {
    message: string;
    model?: string;
    copilot_role?: string;
    history?: Array<{ role: string; content: string }>;
  }): Promise<{
    status: string;
    model_used: string;
    model_badge: string;
    latency_ms: number;
    thinking_process: string[];
    response: string;
    citations: Array<{ title: string; ref: string }>;
    suggested_followups: string[];
  }> {
    const res = await fetch(`${API_BASE}/agents/chat`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async createWorkflow(goal: string): Promise<AgentWorkflowState> {
    const res = await fetch(`${API_BASE}/agents/workflows`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ goal }),
    });
    return res.json();
  },

  async getWorkflow(workflow_id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/workflows/${workflow_id}`);
    return res.json();
  },

  async approveWorkflow(workflow_id: string, approved: boolean): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/workflows/${workflow_id}/approve`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ approved }),
    });
    return res.json();
  },

  async getAgentRoster(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/roster`);
    return res.json();
  },

  // Module 05: MSGI Intelligence — Institutional Agentic AI Platform
  async getIntelligenceTelemetry(): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/telemetry`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAgentDirectory(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/directory`, { headers: getAuthHeaders() });
    return res.json();
  },

  async dispatchAgent(payload: { agent_id: string; task_prompt: string; parameters?: any }): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/dispatch`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async getMissions(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/missions`, { headers: getAuthHeaders() });
    return res.json();
  },

  async createMission(goal: string): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/missions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ goal }),
    });
    return res.json();
  },

  async getMission(id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/missions/${id}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async performMissionAction(id: string, action: string): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/missions/${id}/action`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ action }),
    });
    return res.json();
  },

  async approveMission(id: string, approved: boolean): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/missions/${id}/approve`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ approved }),
    });
    return res.json();
  },

  async getPendingApprovals(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/approvals`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getKnowledgeGraph(): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/knowledge/graph`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getStudioWorkflows(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/studio/workflows`, { headers: getAuthHeaders() });
    return res.json();
  },

  async runStudioWorkflow(workflow_id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/agents/studio/workflows/${workflow_id}/run`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getAiHistory(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/history`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getSavedIntelligence(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/agents/saved`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Notifications
  async getNotifications(): Promise<NotificationItem[]> {
    const res = await fetch(`${API_BASE}/notifications`, { headers: getAuthHeaders() });
    return res.json();
  },

  async markNotificationRead(id: string) {
    const res = await fetch(`${API_BASE}/notifications/${id}/read`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // Faculty & Institutional Management
  async getDepartmentAnalytics(department?: string): Promise<any> {
    const url = department
      ? `${API_BASE}/institution/department?department=${encodeURIComponent(department)}`
      : `${API_BASE}/institution/department`;
    const res = await fetch(url, { headers: getAuthHeaders() });
    return res.json();
  },

  async getInstitutionalManagement(): Promise<any> {
    const res = await fetch(`${API_BASE}/institution/management`, { headers: getAuthHeaders() });
    return res.json();
  },

  async verifyUserManagement(verifyId: string): Promise<any> {
    const res = await fetch(`${API_BASE}/institution/management/verify/${verifyId}`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // Alumni Portal: My Contributions
  async getAlumniContributions(): Promise<any> {
    const res = await fetch(`${API_BASE}/institution/contributions`, { headers: getAuthHeaders() });
    return res.json();
  },
};
