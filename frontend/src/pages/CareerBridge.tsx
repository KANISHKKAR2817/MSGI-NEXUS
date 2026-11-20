import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Job } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  Search,
  MapPin,
  Building,
  CheckCircle2,
  Send,
  Plus,
  FileText,
  X,
  ChevronRight
} from 'lucide-react';

export const CareerBridge: React.FC = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [workType, setWorkType] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [coverNote, setConnectNote] = useState('');
  const [applyResult, setApplyResult] = useState<any | null>(null);
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: 'Tokyo, Japan',
    work_type: 'hybrid',
    job_type: 'full-time',
    salary_range: '¥8.0M - ¥12.0M / yr',
    description: '',
    requirements: 'Python, PyTorch, FastAPI',
    department_affinity: 'Computer Science & Engineering'
  });

  const fetchJobs = () => {
    setIsLoading(true);
    api.getJobs({
      q: search || undefined,
      work_type: workType || undefined
    }).then(res => {
      setJobs(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleApply = async () => {
    if (!selectedJob) return;
    try {
      const res = await api.applyToJob(selectedJob.id, coverNote);
      setApplyResult(res);
      setTimeout(() => {
        setApplyResult(null);
        setSelectedJob(null);
        setConnectNote('');
      }, 2500);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateJobSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createJob(newJob);
      setShowCreateJob(false);
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/25">
              Module 03
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              CareerBridge: Institutional Talent & Recruitment
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Curated corporate opportunities, internships, and verified alumni employee referrals.
          </p>
        </div>

        {['alumni', 'faculty'].includes(user?.role || '') && (
          <button
            onClick={() => setShowCreateJob(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold text-xs hover:brightness-110 transition-all flex items-center gap-2 self-start sm:self-auto shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> {user?.role === 'alumni' ? 'Share Referral Requisition' : 'Publish Placement Drive'}
          </button>
        )}
      </div>

      {/* Role-Specific Purpose Banner */}
      <div className={`p-4 rounded-2xl border text-xs leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
        user?.role === 'faculty'
          ? 'bg-[#F5C542]/10 border-[#F5C542]/30 text-[#F4E9CF]'
          : user?.role === 'alumni'
            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#F4E9CF]'
            : 'bg-sky-500/10 border-sky-500/30 text-[#F4E9CF]'
      }`}>
        <div className="flex items-center gap-2.5">
          <Briefcase className={`w-4 h-4 shrink-0 ${
            user?.role === 'faculty' ? 'text-[#F5C542]' : user?.role === 'alumni' ? 'text-emerald-400' : 'text-sky-400'
          }`} />
          <span>
            {user?.role === 'faculty' ? (
              <>
                <strong className="text-[#F5C542]">Faculty Placement Monitoring:</strong> Tracking placement activities across 5 departments. Current verified placement rate: <span className="font-mono font-bold text-emerald-400">96.4%</span> (Highest: ¥24.0M at Sony AI Tokyo).
              </>
            ) : user?.role === 'alumni' ? (
              <>
                <strong className="text-emerald-400">Alumni Referral Desk:</strong> Post open roles and internal employee referral vouchers from your company to fast-track MSEC students directly to technical interviews.
              </>
            ) : (
              <>
                <strong className="text-sky-400">Student Opportunity Search:</strong> Explore vetted corporate opportunities, apply with 1-click verified credentials, and request direct employee referrals from alumni mentors.
              </>
            )}
          </span>
        </div>
        {user?.role === 'alumni' && (
          <button
            onClick={() => setShowCreateJob(true)}
            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold shrink-0 hover:bg-emerald-500/30 transition-all cursor-pointer"
          >
            Post Referral
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchJobs()}
            placeholder="Search roles (e.g. AI Engineer, Systems, Robotics)..."
            className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={workType}
            onChange={(e) => setWorkType(e.target.value)}
            className="bg-[#0D1730] border border-white/[0.10] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400/50"
          >
            <option value="">All Formats</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
            <option value="remote">Remote</option>
          </select>

          <button
            onClick={fetchJobs}
            className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] rounded-xl text-xs font-bold hover:brightness-110 transition-all shrink-0 shadow-sm"
          >
            Filter Jobs
          </button>
        </div>
      </div>

      {/* Job Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading career opportunities...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 space-y-3.5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">{job.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-semibold text-amber-300">{job.company}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" /> {job.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20">
                    {job.work_type}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{job.description}</p>

                {/* Requirements Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {job.requirements.map((req, idx) => (
                    <span key={idx} className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-slate-300 border border-white/[0.06]">
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              {/* Compensation & Apply Action */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <div className="text-xs font-bold text-amber-300">{job.salary_range}</div>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="px-4 py-1.5 rounded-xl bg-white/[0.08] text-amber-300 font-bold text-xs hover:bg-white/[0.14] border border-white/[0.10] hover:border-amber-400/40 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3 h-3" /> Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-[#060B18]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card-elevated rounded-3xl max-w-lg w-full p-6 space-y-4 border border-white/[0.14] specular-highlight shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div>
                <h3 className="text-sm font-bold text-white">Apply for {selectedJob.title}</h3>
                <p className="text-xs text-slate-400">{selectedJob.company} • {selectedJob.location}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {applyResult ? (
              <div className="p-4 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-emerald-300">{applyResult.message}</div>
                <div className="text-xs text-slate-300">Candidate Match Score: <strong>{applyResult.match_score}%</strong></div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 glass-inner rounded-xl border border-white/[0.08] text-xs space-y-1">
                  <div className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-400" />
                    Verified Institutional Profile Resume
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Applicant: <strong>{user?.full_name}</strong> ({user?.department})
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Candidate Statement / Cover Note
                  </label>
                  <textarea
                    value={coverNote}
                    onChange={(e) => setConnectNote(e.target.value)}
                    placeholder="Briefly highlight relevant project experience and why you are interested in this position..."
                    rows={4}
                    className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-3 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/[0.08]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApply}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit to Recruiter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recruiter Publish Requisition Modal */}
      {showCreateJob && (
        <div className="fixed inset-0 z-50 bg-[#060B18]/70 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateJobSubmit} className="glass-card-elevated rounded-3xl max-w-lg w-full p-6 space-y-4 border border-white/[0.14] specular-highlight shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h3 className="text-sm font-bold text-white">Publish New Career Requisition</h3>
              <button
                type="button"
                onClick={() => setShowCreateJob(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-300 block mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  placeholder="e.g. AI Research Engineer"
                  className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">Company / Organization</label>
                <input
                  type="text"
                  required
                  value={newJob.company}
                  onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                  placeholder="e.g. Sony AI, Rakuten Symphony"
                  className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Location</label>
                  <input
                    type="text"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Salary Range</label>
                  <input
                    type="text"
                    value={newJob.salary_range}
                    onChange={(e) => setNewJob({ ...newJob, salary_range: e.target.value })}
                    className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">Job Description</label>
                <textarea
                  required
                  rows={3}
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  placeholder="Responsibilities, scope, and technical vision..."
                  className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">Required Skills (Comma-separated)</label>
                <input
                  type="text"
                  value={newJob.requirements}
                  onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                  className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateJob(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/[0.08]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold text-xs hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
              >
                Publish Requisition
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
