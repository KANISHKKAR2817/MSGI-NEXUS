import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { FloatingAssistant } from './components/layout/FloatingAssistant';

// Pages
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

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-amber-400 selection:text-slate-950">
          {/* Ambient Lighting Orbs (Non-interactive, fixed in background) */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Top-left: Deep Royal Indigo */}
            <div className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-blue-600/[0.14] blur-[120px]" />
            {/* Top-right: Warm Champagne Gold */}
            <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-amber-400/[0.10] blur-[120px]" />
            {/* Bottom-center: Muted Teal/Cyan */}
            <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/[0.08] blur-[140px]" />
          </div>

          {/* Sticky Glass Navbar */}
          <Navbar />

          {/* Main App Container */}
          <div className="flex-1 flex max-w-7xl w-full mx-auto relative z-10">
            <Sidebar />
            <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
              <Routes>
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
                <Route path="/career-twin" element={<CareerTwin />} />
                <Route path="/radar" element={<OpportunityRadar />} />
                <Route path="/relationship-graph" element={<RelationshipGraph />} />
                <Route path="/memory-rag" element={<InstitutionalMemory />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </main>
          </div>

          {/* Floating Autonomous Agent Assistant */}
          <FloatingAssistant />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
