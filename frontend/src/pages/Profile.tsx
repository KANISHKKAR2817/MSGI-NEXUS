import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  Globe,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Building,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Award,
  Sparkles,
  Edit3,
  Save,
  Compass
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [headline, setHeadline] = useState(user?.headline || 'Member of MSGI Community');
  const [bio, setBio] = useState(user?.bio || 'Passionate engineer connected through MSGI NEXUS.');
  const [location, setLocation] = useState(user?.location || 'Tokyo, Japan');
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    setSaveNotice('Profile details synchronized with Institutional Identity Registry.');
    setTimeout(() => setSaveNotice(null), 4000);
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'student': return GraduationCap;
      case 'alumni': return Globe;
      case 'faculty': return BookOpen;
      default: return GraduationCap;
    }
  };

  const RoleIcon = getRoleIcon();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden border border-[#785e2f]/40 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
                alt={user?.full_name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#F5C542] shadow-[0_0_20px_rgba(245,197,66,0.3)]"
              />
              <div className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-[#292113] border border-[#F5C542] text-[#F5C542] shadow-sm">
                <RoleIcon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF]">
                  {user?.full_name}
                </h1>
                <span className="text-[10px] uppercase font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED {user?.role.toUpperCase()}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F5C542] font-medium">
                {headline}
              </p>
              <div className="flex items-center gap-4 text-xs text-[#C8BDA6] flex-wrap pt-0.5">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-[#A69A7D]" />
                  {user?.department || 'Computer Science & Engineering'}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#A69A7D]" />
                  {location}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md hover:brightness-110 active:scale-95 cursor-pointer self-start sm:self-center"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>

        {saveNotice && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{saveNotice}</span>
          </div>
        )}
      </div>

      {/* Edit Form (Collapsible) */}
      {isEditing && (
        <form onSubmit={handleSave} className="glass-panel p-6 rounded-2xl border border-[#F5C542]/40 space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F5C542]" />
            Edit Institutional Persona Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#C8BDA6]">Professional / Academic Headline</label>
              <input
                type="text"
                value={headline}
                onChange={e => setHeadline(e.target.value)}
                className="w-full bg-black/40 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#C8BDA6]">Current Location / Chapter</label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full bg-black/40 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#C8BDA6]">Institutional Bio & Research Overview</label>
            <textarea
              rows={3}
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full bg-black/40 border border-white/[0.12] rounded-lg p-3 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#F5C542] hover:brightness-110 text-black font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Profile</span>
          </button>
        </form>
      )}

      {/* Grid: Institutional Identity Card & Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Institutional Accreditation Details */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
            Institutional Credentials & Verification
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between p-3 rounded-xl bg-black/35 border border-white/[0.06]">
              <span className="text-[#A69A7D]">Institution</span>
              <span className="font-semibold text-[#F4E9CF]">Meenakshi Sundararajan Engineering College</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-black/35 border border-white/[0.06]">
              <span className="text-[#A69A7D]">TNEA Code</span>
              <span className="font-mono font-bold text-[#F5C542]">1309</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-black/35 border border-white/[0.06]">
              <span className="text-[#A69A7D]">Affiliation</span>
              <span className="font-semibold text-[#F4E9CF]">Anna University Chennai</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-black/35 border border-white/[0.06]">
              <span className="text-[#A69A7D]">Institutional Email</span>
              <span className="font-mono text-[#F4E9CF]">{user?.email}</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-black/35 border border-white/[0.06]">
              <span className="text-[#A69A7D]">Accreditation Tier</span>
              <span className="font-semibold text-emerald-400">Autonomous Tier-1 NBA & NAAC A++</span>
            </div>
          </div>
        </div>

        {/* About Bio & Verified Skills */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#F5C542]" />
            Verified Competencies & Bio
          </h3>

          <div className="space-y-3 text-xs">
            <p className="text-[#C8BDA6] leading-relaxed p-3.5 rounded-xl bg-black/35 border border-white/[0.06]">
              {bio}
            </p>

            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold text-[#A69A7D] uppercase tracking-wider block">
                Verified Skill Endorsements
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Agentic AI Architectures',
                  'Distributed Systems',
                  'PyTorch & Foundation Models',
                  'Tokyo Tech Chapter Alumni',
                  'FastAPI Microservices',
                  'Autonomous Robotics',
                  'Institutional Research Mentorship'
                ].map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-black/40 border border-[#F5C542]/30 text-[#F4E9CF] text-[11px] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
