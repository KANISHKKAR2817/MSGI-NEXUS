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
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
          <Navbar />
          <div className="flex-1 flex max-w-7xl w-full mx-auto">
            <Sidebar />
            <main className="flex-1 p-6 overflow-y-auto">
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
          <FloatingAssistant />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
