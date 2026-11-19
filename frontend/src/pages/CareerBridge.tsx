import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Job } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  Search,
  MapPin,
  Building,
  DollarSign,
  CheckCircle2,
  Send,
  Plus,
  Sparkles,
  FileText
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
              Module 03
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
              CareerBridge: Institutional Talent & Recruitment Portal
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Curated corporate opportunities, internships, and verified alumni employee referrals.
          </p>
        </div>

        {['recruiter', 'admin', 'alumni'].includes(user?.role || '') && (
          <button
            onClick={() => setShowCreateJob(true)}
            className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors flex items-center gap-2 self-start sm:self-auto shadow-sm"
          >
            <Plus className="w-4 h-4" /> Publish New Requisition
          </button>
        )}
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchJobs()}
            placeholder="Search roles (e.g. AI Engineer, Systems, Robotics)..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={workType}
            onChange={(e) => setWorkType(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-navy-700"
          >
            <option value="">All Work Formats</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
            <option value="remote">Remote</option>
          </select>

          <button
            onClick={fetchJobs}
            className="px-4 py-2 bg-navy-950 text-white rounded-lg text-xs font-semibold hover:bg-navy-900 transition-colors shrink-0"
          >
            Filter Jobs
          </button>
        </div>
      </div>

      {/* Job Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading career opportunities...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold text-navy-950">{job.title}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-semibold text-gold-700">{job.company}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {job.location}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-navy-50 text-navy-800 border border-navy-100">
                  {job.work_type}
                </span>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{job.description}</p>

              {/* Requirements Chips */}
              <div className="flex flex-wrap gap-1">
                {job.requirements.map((req, idx) => (
                  <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {req}
                  </span>
                ))}
              </div>

              {/* Compensation & Apply Action */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs font-bold text-navy-950">{job.salary_range}</div>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="px-4 py-1.5 rounded-lg bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors flex items-center gap-1"
                >
                  <Send className="w-3 h-3" /> Submit Application
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-navy-950">Apply for {selectedJob.title}</h3>
              <p className="text-xs text-slate-500">{selectedJob.company} • {selectedJob.location}</p>
            </div>

            {applyResult ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="text-sm font-bold text-emerald-800">{applyResult.message}</div>
                <div className="text-xs text-slate-600">Candidate Match Score: <strong>{applyResult.match_score}%</strong></div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-gold-600" />
                    Verified Institutional Profile Resume
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Applying as: <strong>{user?.full_name}</strong> ({user?.department})
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Candidate Statement / Cover Note
                  </label>
                  <textarea
                    value={coverNote}
                    onChange={(e) => setConnectNote(e.target.value)}
                    placeholder="Briefly highlight relevant project experience and why you are interested in this position..."
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApply}
                    className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit to Recruiter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recruiter Publish Modal */}
      {showCreateJob && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateJobSubmit} className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <h3 className="text-sm font-bold text-navy-950">Publish New Career Requisition</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  placeholder="e.g. AI Research Engineer"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Company / Organization</label>
                <input
                  type="text"
                  required
                  value={newJob.company}
                  onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                  placeholder="e.g. Sony AI, Rakuten Symphony"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Location</label>
                  <input
                    type="text"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Salary Range</label>
                  <input
                    type="text"
                    value={newJob.salary_range}
                    onChange={(e) => setNewJob({ ...newJob, salary_range: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Job Description</label>
                <textarea
                  required
                  rows={3}
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  placeholder="Responsibilities, scope, and technical vision..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Required Skills (Comma-separated)</label>
                <input
                  type="text"
                  value={newJob.requirements}
                  onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateJob(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900"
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
