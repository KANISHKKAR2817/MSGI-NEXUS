import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { CinematicEntryAnimation } from './components/cinematic/CinematicEntryAnimation';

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
import { Settings } from './pages/Settings';
import { Contributions } from './pages/Contributions';
import { DepartmentAnalytics } from './pages/DepartmentAnalytics';
import { InstitutionalManagement } from './pages/InstitutionalManagement';

// Main Application Layout Container
const AppLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const location = useLocation();
  const isNoScrollPage = location.pathname === '/intelligence';

  return (
    <div className="h-screen w-screen bg-[#211C12] text-[#F4E9CF] flex flex-col overflow-hidden relative selection:bg-[#F5C542] selection:text-black">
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

      {/* Institutional Glass Navbar */}
      <Navbar onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)} />

      {/* Main Content Area: Zero-Overscroll Fluid Viewport Layout */}
      <div className="flex-1 min-h-0 flex w-full relative z-10 px-2 sm:px-3 lg:px-3.5 pt-2 pb-2.5 gap-3.5 lg:gap-4 items-stretch overflow-hidden">
        <Sidebar
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />
        <main className={`flex-1 min-w-0 h-full ${isNoScrollPage ? 'overflow-hidden' : 'overflow-y-auto'} pr-1 pb-0`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  const [replayIntro, setReplayIntro] = React.useState(false);

  React.useEffect(() => {
    const handleReplay = () => setReplayIntro(true);
    window.addEventListener('msgi-replay-intro', handleReplay);
    return () => window.removeEventListener('msgi-replay-intro', handleReplay);
  }, []);

  return (
    <AuthProvider>
      <CinematicEntryAnimation
        forcePlay={replayIntro}
        onComplete={() => setReplayIntro(false)}
      />
      <Router>
        <Routes>
          {/* ======================================================= */}
          {/* AUTHENTICATION SUITE (Always start with Login page)      */}
          {/* ======================================================= */}
          <Route path="/" element={<Navigate to="/login" replace />} />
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
            <Route
              path="/institution"
              element={
                <ProtectedRoute allowedRoles={['alumni', 'faculty']}>
                  <Institutional />
                </ProtectedRoute>
              }
            />
            <Route
              path="/institution/department"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <DepartmentAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/institution/management"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <InstitutionalManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/contributions"
              element={
                <ProtectedRoute allowedRoles={['alumni', 'faculty']}>
                  <Contributions />
                </ProtectedRoute>
              }
            />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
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
