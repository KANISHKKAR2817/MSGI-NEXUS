import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { FloatingAssistant } from './components/layout/FloatingAssistant';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Authentication Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';
import { VerifyEmail } from './pages/auth/VerifyEmail';
import { PendingVerification } from './pages/auth/PendingVerification';
import { PendingApproval } from './pages/auth/PendingApproval';
import { AccessDenied } from './pages/auth/AccessDenied';
import { SessionExpired } from './pages/auth/SessionExpired';
import { OAuthCallback } from './pages/auth/OAuthCallback';

// Application Core Pages
import { Dashboard } from './pages/Dashboard';
import { Network } from './pages/Network';
import { GlobalConnect } from './pages/GlobalConnect';
import { CareerBridge } from './pages/CareerBridge';
import { MentorMatch } from './pages/MentorMatch';
import { Intelligence } from './pages/Intelligence';
import { Events } from './pages/Events';
import { Collaboration } from './pages/Collaboration';
import { Startups } from './pages/Startups';
import { Learning } from './pages/Learning';
import { Communities } from './pages/Communities';
import { SocialImpact } from './pages/SocialImpact';
import { Institutional } from './pages/Institutional';
import { CareerTwin } from './pages/CareerTwin';
import { OpportunityRadar } from './pages/OpportunityRadar';
import { RelationshipGraph } from './pages/RelationshipGraph';
import { InstitutionalMemory } from './pages/InstitutionalMemory';
import { Notifications } from './pages/Notifications';
import { Profile } from './pages/Profile';
import { Contributions } from './pages/Contributions';
import { DepartmentAnalytics } from './pages/DepartmentAnalytics';
import { InstitutionalManagement } from './pages/InstitutionalManagement';

// Main Application Layout Container
const AppLayout: React.FC = () => {
  const { user, quickSwitchRole } = useAuth();
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = React.useState(true);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const evaluatorPersonas: { role: 'student' | 'alumni' | 'faculty'; label: string }[] = [
    { role: 'student', label: 'Aryan Sen' },
    { role: 'alumni', label: 'Priya Sharma' },
    { role: 'faculty', label: 'Dr. Tanaka' },
    { role: 'alumni', label: 'Naomi Sato' },
    { role: 'faculty', label: 'Administrator' },
  ];

  return (
    <div className="min-h-screen bg-[#211C12] text-[#F4E9CF] flex flex-col relative overflow-x-hidden selection:bg-[#F5C542] selection:text-black">
      {/* Ambient Campus Background Video (Actual MSEC Aerial Walkthrough) */}
      <div className="fixed inset-0 -z-20 overflow-hidden bg-[#211C12] pointer-events-none">
        <video
          ref={videoRef}
          className="w-full h-full object-cover scale-105 opacity-60 sepia-[.18] brightness-90 contrast-105"
          autoPlay
          muted
          loop
          playsInline
          poster="https://placehold.co/1920x1080/211C12/594522?text=MSEC+Campus+Walkthrough"
        >
          <source src="https://msec.edu.in/assets/videos/Walkthrough%20(1).mp4" type="video/mp4" />
        </video>
      </div>
      <div className="fixed inset-0 -z-10 ambient-overlay pointer-events-none" />

      {/* Sticky Institutional Glass Navbar */}
      <Navbar />

      {/* Main Content Area: Fluid Full-Width Edge-to-Edge Layout */}
      <div className="flex-1 flex w-full relative z-10 pb-20 px-2 sm:px-3 lg:px-3.5 pt-2.5 gap-3.5 lg:gap-4 items-start">
        <Sidebar />
        <main className="flex-1 min-w-0 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Bottom Floating Bar: Instant Evaluator Access & Ambient Video Control */}
      <div className="fixed bottom-3 left-2 right-2 sm:left-3 sm:right-3 lg:left-3.5 lg:right-3.5 z-40 pointer-events-none flex items-center justify-between gap-3 pl-0 lg:pl-[290px]">
        {/* Left: Instant Evaluator Access Pills */}
        <div className="pointer-events-auto p-1.5 rounded-2xl bg-[#1B160E]/90 border border-[#F5C542]/25 backdrop-blur-xl shadow-2xl flex items-center gap-2 text-xs">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#A69A7D] px-2 hidden sm:inline">
            Instant Evaluator Access
          </span>
          <div className="flex items-center gap-1.5">
            {evaluatorPersonas.map((p) => {
              const isActive = user?.role === p.role;
              return (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => quickSwitchRole(p.role)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#F5C542]/20 border border-[#F5C542] text-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.25)]'
                      : 'bg-black/40 hover:bg-black/60 text-[#C8BDA6] hover:text-[#F4E9CF] border border-[#F5C542]/15'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#F5C542] animate-pulse' : 'bg-[#A69A7D]'}`} />
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Ambient Video Active Toggle Pill */}
        <button
          type="button"
          onClick={toggleVideo}
          className="pointer-events-auto px-3.5 py-2 rounded-2xl bg-[#1B160E]/90 border border-[#F5C542]/25 backdrop-blur-xl text-xs font-medium text-[#C8BDA6] hover:text-[#F4E9CF] hover:border-[#F5C542]/50 transition-all flex items-center gap-2 cursor-pointer shadow-2xl"
        >
          <span className={`w-2 h-2 rounded-full ${isVideoPlaying ? 'bg-[#F5C542] animate-pulse shadow-[0_0_8px_#F5C542]' : 'bg-[#A69A7D]'}`} />
          <span className="hidden sm:inline">{isVideoPlaying ? 'Ambient Video Active' : 'Ambient Video Paused'}</span>
          <span className={`w-8 h-4 rounded-full p-0.5 transition-colors ${isVideoPlaying ? 'bg-[#F5C542]' : 'bg-[#382D19]'} inline-flex items-center`}>
            <span className={`w-3 h-3 rounded-full bg-[#1B160E] transition-transform ${isVideoPlaying ? 'translate-x-4' : 'translate-x-0'}`} />
          </span>
        </button>
      </div>

      {/* Floating Autonomous Multi-Agent Assistant */}
      <FloatingAssistant />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* ======================================================= */}
          {/* AUTHENTICATION SUITE (Full-Screen Dedicated Immersion)   */}
          {/* ======================================================= */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/pending-verification" element={<PendingVerification />} />
          <Route path="/pending-approval" element={<PendingApproval />} />
          <Route path="/access-denied" element={<AccessDenied />} />
          <Route path="/session-expired" element={<SessionExpired />} />
          <Route path="/auth/callback" element={<OAuthCallback />} />

          {/* ======================================================= */}
          {/* PROTECTED ECOSYSTEM APPLICATION (With Global Shell)      */}
          {/* ======================================================= */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/network" element={<Network />} />
            <Route path="/global-connect" element={<GlobalConnect />} />
            <Route path="/career" element={<CareerBridge />} />
            <Route path="/mentorship" element={<MentorMatch />} />
            <Route path="/intelligence" element={<Intelligence />} />
            <Route path="/events" element={<Events />} />
            <Route path="/collaboration" element={<Collaboration />} />
            <Route path="/startups" element={<Startups />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/social-impact" element={<SocialImpact />} />
            <Route path="/institution" element={<Institutional />} />
            <Route path="/institution/department" element={<DepartmentAnalytics />} />
            <Route path="/institution/management" element={<InstitutionalManagement />} />
            <Route path="/contributions" element={<Contributions />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/career-twin" element={<CareerTwin />} />
            <Route path="/radar" element={<OpportunityRadar />} />
            <Route path="/relationship-graph" element={<RelationshipGraph />} />
            <Route path="/memory-rag" element={<InstitutionalMemory />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
