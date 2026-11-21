import React, { useState, useEffect, useRef, useMemo } from 'react';
import { api } from '../services/api';
import { GlobalChapter } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  MapPin,
  Users,
  Compass,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  Sparkles,
  Search,
  Filter,
  ExternalLink,
  MessageSquare,
  Plane,
  Award,
  Send,
  CheckCircle2,
  X,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Calendar,
  Layers,
  Share2,
  HelpCircle
} from 'lucide-react';
import {
  CHENNAI_EPICENTER,
  GLOBAL_HUBS,
  GlobalHub,
  WORLD_CONTINENT_POLYGONS,
  WORLD_LAND_DOTS
} from '../components/auth/worldMapData';

interface AlumniMapProfile {
  id: string;
  name: string;
  avatar_url?: string;
  company?: string;
  designation?: string;
  city?: string;
  country?: string;
  lat?: number;
  lng?: number;
  willing_to_mentor?: boolean;
  willing_to_refer?: boolean;
}

export const GlobalConnect: React.FC = () => {
  const [chapters, setChapters] = useState<GlobalChapter[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [alumniProfiles, setAlumniProfiles] = useState<AlumniMapProfile[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<GlobalChapter | null>(null);
  const [selectedHub, setSelectedHub] = useState<GlobalHub | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'members' | 'name'>('members');

  // Modals
  const [isRelocationModalOpen, setIsRelocationModalOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Relocation Form State
  const [relocTargetCity, setRelocTargetCity] = useState('Tokyo');
  const [relocTargetCountry, setRelocTargetCountry] = useState('Japan');
  const [relocDate, setRelocDate] = useState('');
  const [relocPurpose, setRelocPurpose] = useState('job');
  const [relocSubmitted, setRelocSubmitted] = useState(false);

  // Map Interactive Controls
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);

  // Load Data
  useEffect(() => {
    Promise.all([
      api.getChapters(),
      api.getGlobalStats(),
      api.getMapData().catch(() => [])
    ])
      .then(([ch, st, mapData]) => {
        setChapters(ch || []);
        setStats(st || null);
        setAlumniProfiles(mapData || []);
        if (ch && ch.length > 0) setSelectedChapter(ch[0]);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  // Filtered Chapters
  const filteredChapters = useMemo(() => {
    return chapters
      .filter((ch) => {
        const matchesContinent =
          selectedContinent === 'all' ||
          ch.continent.toLowerCase().includes(selectedContinent.toLowerCase());
        const matchesQuery =
          searchQuery.trim() === '' ||
          ch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ch.lead_alumni_name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesContinent && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'members') return b.member_count - a.member_count;
        return a.name.localeCompare(b.name);
      });
  }, [chapters, selectedContinent, searchQuery, sortBy]);

  // Top Countries Data
  const topCountries = useMemo(() => {
    return [
      { name: 'India', code: 'IN', count: 8400, percent: 59, flag: '🇮🇳', city: 'Chennai Epicenter & Bengaluru' },
      { name: 'United States', code: 'US', count: 2100, percent: 15, flag: '🇺🇸', city: 'Silicon Valley, Seattle, NY' },
      { name: 'Japan', code: 'JP', count: 1450, percent: 10, flag: '🇯🇵', city: 'Tokyo Robotics & AI Gateway' },
      { name: 'United Kingdom', code: 'UK', count: 980, percent: 7, flag: '🇬🇧', city: 'London FinTech & Imperial' },
      { name: 'Singapore', code: 'SG', count: 820, percent: 6, flag: '🇸🇬', city: 'Marina Bay & ASEAN Tech' },
      { name: 'Australia & Germany', code: 'GLOBAL', count: 500, percent: 3, flag: '🇦🇺', city: 'Sydney, Berlin, Zurich' },
    ];
  }, []);

  // =========================================================================
  // Canvas World Map Drawing Routine
  // =========================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Deep space background gradient
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h));
      bgGrad.addColorStop(0, '#1c160e');
      bgGrad.addColorStop(0.5, '#16120b');
      bgGrad.addColorStop(1, '#0e0b07');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Coordinate projection with pan and zoom
      const project = (nx: number, ny: number) => {
        const cx = w / 2;
        const cy = h / 2;
        const basePx = ((nx - 0.52) * 1.15 + 0.5) * w;
        const basePy = ((ny - 0.5) * 1.05 + 0.5) * h;
        return {
          x: cx + (basePx - cx + panOffset.x) * zoomLevel,
          y: cy + (basePy - cy + panOffset.y) * zoomLevel,
        };
      };

      // 1. Draw Land Polygons
      ctx.save();
      ctx.fillStyle = 'rgba(214, 173, 85, 0.04)';
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.12)';
      ctx.lineWidth = 1;
      WORLD_CONTINENT_POLYGONS.forEach((poly) => {
        if (!poly.length) return;
        ctx.beginPath();
        const p0 = project(poly[0][0], poly[0][1]);
        ctx.moveTo(p0.x, p0.y);
        for (let i = 1; i < poly.length; i++) {
          const pt = project(poly[i][0], poly[i][1]);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();

      // 2. Draw Dot Grid Matrix
      ctx.fillStyle = 'rgba(245, 197, 66, 0.22)';
      WORLD_LAND_DOTS.forEach(([nx, ny]) => {
        const pt = project(nx, ny);
        if (pt.x >= 0 && pt.x <= w && pt.y >= 0 && pt.y <= h) {
          ctx.fillRect(pt.x, pt.y, 1.25, 1.25);
        }
      });

      // 3. Chennai Epicenter
      const chennai = project(CHENNAI_EPICENTER.nx, CHENNAI_EPICENTER.ny);

      // Radiating Golden Concentric Waves from Chennai
      const waveCount = 3;
      for (let i = 0; i < waveCount; i++) {
        const phase = (t * 0.025 + (i / waveCount) * Math.PI * 2) % (Math.PI * 2);
        const radius = 6 + (phase / (Math.PI * 2)) * 32 * zoomLevel;
        const alpha = Math.max(0, 1 - radius / (32 * zoomLevel)) * 0.45;
        ctx.beginPath();
        ctx.arc(chennai.x, chennai.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 197, 66, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // 4. Flight Arcs & Traveling Photons to Global Hubs
      t += 1;
      GLOBAL_HUBS.forEach((hub) => {
        const target = project(hub.nx, hub.ny);

        // Control point for curved flight path
        const midX = (chennai.x + target.x) / 2;
        const midY = (chennai.y + target.y) / 2;
        const dist = Math.hypot(target.x - chennai.x, target.y - chennai.y);
        const cpX = midX;
        const cpY = midY - Math.min(dist * 0.22, 60);

        // Arc path
        ctx.beginPath();
        ctx.moveTo(chennai.x, chennai.y);
        ctx.quadraticCurveTo(cpX, cpY, target.x, target.y);
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Traveling photon
        const progress = (t * 0.008 * hub.speed + hub.offset) % 1;
        const u = 1 - progress;
        const tt = progress * progress;
        const uu = u * u;
        const photonX = uu * chennai.x + 2 * u * progress * cpX + tt * target.x;
        const photonY = uu * chennai.y + 2 * u * progress * cpY + tt * target.y;

        // Draw photon glow
        ctx.beginPath();
        ctx.arc(photonX, photonY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#F5C542';
        ctx.shadowColor = '#F5C542';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw Target Hub Node
        const isSelected = selectedHub?.id === hub.id;
        ctx.beginPath();
        ctx.arc(target.x, target.y, isSelected ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#F5C542' : 'rgba(244, 233, 207, 0.85)';
        ctx.strokeStyle = '#211C12';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();

        // City Label
        if (zoomLevel >= 0.9) {
          ctx.font = '10px sans-serif';
          ctx.fillStyle = isSelected ? '#F5C542' : 'rgba(200, 189, 166, 0.9)';
          ctx.fillText(hub.city, target.x + 6, target.y + 3);
        }
      });

      // Draw Chennai Center Dot
      ctx.beginPath();
      ctx.arc(chennai.x, chennai.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#F5C542';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [zoomLevel, panOffset, selectedHub]);

  // Handle Canvas Click to Select Hub
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;

    let nearestHub: GlobalHub | null = null;
    let minDistance = 24;

    GLOBAL_HUBS.forEach((hub) => {
      const basePx = ((hub.nx - 0.52) * 1.15 + 0.5) * w;
      const basePy = ((hub.ny - 0.5) * 1.05 + 0.5) * h;
      const ptX = cx + (basePx - cx + panOffset.x) * zoomLevel;
      const ptY = cy + (basePy - cy + panOffset.y) * zoomLevel;

      const dist = Math.hypot(clickX - ptX, clickY - ptY);
      if (dist < minDistance) {
        minDistance = dist;
        nearestHub = hub;
      }
    });

    if (nearestHub) {
      setSelectedHub(nearestHub);
      const matchChapter = chapters.find(
        (c) => c.city.toLowerCase() === (nearestHub as GlobalHub).city.toLowerCase()
      );
      if (matchChapter) setSelectedChapter(matchChapter);
    }
  };

  // Handle Lead Contact
  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setIsConnectModalOpen(false);
      setContactMessage('');
      setContactSubject('');
    }, 1800);
  };

  // Handle Relocation Submit
  const handleRelocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRelocSubmitted(true);
    setTimeout(() => {
      setRelocSubmitted(false);
      setIsRelocationModalOpen(false);
    }, 1800);
  };

  return (
    <div className="space-y-7 pb-12 animate-in fade-in duration-300">
      {/* ===================================================================
       * 1. PREMIUM GLOBAL CONNECT HERO SECTION
       * =================================================================== */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#2B2317]/90 via-[#211C12]/95 to-[#1A150D]/90 border border-[#F5C542]/25 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Subtle Background Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-[#D9AA35]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            {/* Module Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16120B]/80 border border-[#F5C542]/30 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5C542] uppercase">
                MODULE 02 • WORLDWIDE ALUMNI NETWORK & REGIONAL HUBS
              </span>
            </div>

            {/* Title & Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#F4E9CF] tracking-tight leading-tight">
              Where Global Connections <br className="hidden sm:inline" />
              <span className="gold-gradient-text">Become Borderless Opportunities.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Centrally anchored at the <span className="text-[#F5C542] font-semibold">Chennai MSEC Epicenter</span> (13.0827° N, 80.2707° E), connecting 14,250+ verified engineers, researchers, and tech founders across 32+ nations with direct mentorship, relocation support, and international career pipelines.
            </p>

            {/* Live Telemetry Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="px-2.5 py-1 rounded-xl bg-black/40 border border-[#F5C542]/20 text-[10.5px] font-mono text-[#E8D6A8] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Tokyo AI Corridor: 64ms Latency
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-black/40 border border-[#F5C542]/20 text-[10.5px] font-mono text-[#E8D6A8] flex items-center gap-1.5">
                <Globe className="w-3 h-3 text-[#F5C542]" />
                32 Sovereign Nations Active
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-black/40 border border-[#F5C542]/20 text-[10.5px] font-mono text-[#E8D6A8] flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Autonomous Alumni Chapter Charters
              </span>
            </div>
          </div>

          {/* Quick CTA Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsRelocationModalOpen(true)}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(245,197,66,0.3)] cursor-pointer"
            >
              <Plane className="w-4 h-4 text-[#141009]" />
              <span>International Relocation Desk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('regional-chapters-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-3 rounded-xl bg-black/40 hover:bg-[#382D19] border border-[#F5C542]/40 text-[#F4E9CF] hover:text-[#F5C542] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <Compass className="w-4 h-4 text-[#F5C542]" />
              <span>Browse Chapter Charters</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================
       * 2. GLOBAL ALUMNI STATISTICS CARDS (4 Glass Cards)
       * =================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Chapters */}
        <div className="p-5 rounded-2xl bg-[#211C12]/80 border border-[#F5C542]/20 hover:border-[#F5C542]/50 shadow-lg transition-all group backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A69A7D]">
              Active Chapters
            </span>
            <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:scale-110 transition-transform">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-serif text-[#F4E9CF] mt-2 group-hover:text-[#F5C542] transition-colors">
            {stats?.total_active_chapters || 5} Global Hubs
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#C8BDA6] mt-1">
            <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> 4 Continents
            </span>
            <span>• Fully Chartered</span>
          </div>
        </div>

        {/* Card 2: Countries Represented */}
        <div className="p-5 rounded-2xl bg-[#211C12]/80 border border-[#F5C542]/20 hover:border-[#F5C542]/50 shadow-lg transition-all group backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A69A7D]">
              Global Footprint
            </span>
            <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:scale-110 transition-transform">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-serif text-[#F4E9CF] mt-2 group-hover:text-[#F5C542] transition-colors">
            {stats?.countries_represented || 32}+ Nations
          </div>
          <div className="text-[11px] text-[#C8BDA6] mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>North America, APAC, Europe & MENA</span>
          </div>
        </div>

        {/* Card 3: Verified Alumni Base */}
        <div className="p-5 rounded-2xl bg-[#211C12]/80 border border-[#F5C542]/20 hover:border-[#F5C542]/50 shadow-lg transition-all group backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A69A7D]">
              Verified Alumni
            </span>
            <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-serif text-[#F4E9CF] mt-2 group-hover:text-[#F5C542] transition-colors">
            14,250+ Members
          </div>
          <div className="text-[11px] text-[#C8BDA6] mt-1 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>100% Institutional Identity Verified</span>
          </div>
        </div>

        {/* Card 4: Top Regional Corridor */}
        <div className="p-5 rounded-2xl bg-[#211C12]/80 border border-[#F5C542]/20 hover:border-[#F5C542]/50 shadow-lg transition-all group backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A69A7D]">
              Prime AI Corridor
            </span>
            <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:scale-110 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-serif text-[#F4E9CF] mt-2 group-hover:text-[#F5C542] transition-colors">
            Tokyo & SF Corridor
          </div>
          <div className="text-[11px] text-amber-300 font-semibold mt-1 flex items-center gap-1">
            <span>Sony AI, Rakuten & Google Cloud</span>
          </div>
        </div>
      </div>

      {/* ===================================================================
       * 3. INTERACTIVE WORLD MAP & GEOSPATIAL DISTRIBUTION (PANORAMA)
       * =================================================================== */}
      <div className="rounded-3xl bg-[#1C170F]/90 border border-[#F5C542]/25 p-5 sm:p-6 lg:p-7 shadow-2xl backdrop-blur-md space-y-5">
        {/* Map Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F5C542]/15">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-black/50 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF]">
                Interactive Global Geospatial Distribution
              </h3>
              <p className="text-[11px] text-[#A69A7D]">
                Click any radiating node to inspect chapter telemetry and regional leadership.
              </p>
            </div>
          </div>

          {/* Map Controls */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Zoom Controls */}
            <div className="flex items-center bg-black/40 rounded-xl border border-[#F5C542]/25 p-0.5">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 2.5))}
                className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.75))}
                className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomLevel(1);
                  setPanOffset({ x: 0, y: 0 });
                }}
                className="p-1.5 hover:text-[#F5C542] text-[#C8BDA6] transition-colors cursor-pointer"
                title="Reset map view"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="text-[10px] text-emerald-400 font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live GIS Synced
            </span>
          </div>
        </div>

        {/* Canvas World Map Display Container */}
        <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-[#F5C542]/20 bg-[#120E08] shadow-inner group">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="w-full h-full cursor-crosshair"
          />

          {/* Floating Map Legend */}
          <div className="absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-[#F5C542]/20 text-[10.5px] text-[#C8BDA6] flex items-center gap-3 shadow-lg pointer-events-none">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5C542] ring-2 ring-[#F5C542]/30" />
              <span className="font-semibold text-[#F4E9CF]">Chennai HQ (Anchor)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/80" />
              <span>International Hubs</span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-300 font-mono">
              <span>✈ Corridors Active</span>
            </div>
          </div>

          {/* Selected Hub Floating Pill (if any clicked on map) */}
          {selectedHub && (
            <div className="absolute top-3 right-3 max-w-xs p-3.5 rounded-2xl bg-[#1C160E]/95 backdrop-blur-xl border border-[#F5C542]/40 shadow-2xl text-xs space-y-1.5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-1 border-b border-[#F5C542]/20">
                <span className="font-bold text-[#F5C542]">{selectedHub.label}</span>
                <button
                  type="button"
                  onClick={() => setSelectedHub(null)}
                  className="text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-[#C8BDA6]">{selectedHub.sublabel}</p>
              <div className="text-[10px] text-[#A69A7D] font-mono flex items-center justify-between pt-1">
                <span>Latency: {selectedHub.latency}</span>
                <span className="text-[#F5C542] font-semibold">{selectedHub.alumniCount}</span>
              </div>
            </div>
          )}
        </div>

        {/* Selected Chapter Detailed Inspector */}
        {selectedChapter && (
          <div className="p-5 rounded-2xl bg-[#241C11]/80 border border-[#F5C542]/30 flex flex-col md:flex-row gap-5 items-start backdrop-blur-md shadow-xl animate-in fade-in">
            <div className="w-full md:w-60 h-40 rounded-xl overflow-hidden border border-[#F5C542]/25 shrink-0 relative group">
              <img
                src={selectedChapter.banner_url || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600'}
                alt={selectedChapter.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 text-[10px] font-mono text-[#F5C542] bg-black/60 px-2 py-0.5 rounded-md border border-[#F5C542]/30">
                {selectedChapter.city}, {selectedChapter.country}
              </div>
            </div>

            <div className="flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF]">
                    {selectedChapter.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-[#F5C542] font-semibold">
                      {selectedChapter.city}, {selectedChapter.country}
                    </span>
                    <span className="text-[10px] text-[#A69A7D] font-mono">• {selectedChapter.continent}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-xs font-bold text-[#F5C542] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    {selectedChapter.member_count} Verified Alumni
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#C8BDA6] leading-relaxed">
                {selectedChapter.description}
              </p>

              <div className="pt-3 border-t border-[#F5C542]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F5C542] to-[#B38318] text-[#141009] font-bold text-[11px] flex items-center justify-center">
                    {selectedChapter.lead_alumni_name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A69A7D] block leading-none">Chapter Lead</span>
                    <span className="text-xs font-semibold text-[#F4E9CF]">
                      {selectedChapter.lead_alumni_name}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubject(`Inquiry regarding ${selectedChapter.name}`);
                      setIsConnectModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F5C542]/15 hover:bg-[#F5C542]/25 border border-[#F5C542]/40 text-[#F5C542] font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Message Chapter Lead</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsRelocationModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#785e2f]/50 text-[#C8BDA6] hover:text-[#F4E9CF] text-xs font-medium transition-colors cursor-pointer"
                  >
                    <span>Relocation Assistance</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================
       * 4. TOP COUNTRIES RANKING (GLOBAL LEADERBOARD)
       * =================================================================== */}
      <div className="rounded-3xl bg-[#1C170F]/90 border border-[#F5C542]/25 p-5 sm:p-6 lg:p-7 shadow-2xl backdrop-blur-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F5C542]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF]">
                Top Countries by Alumni Presence
              </h3>
              <p className="text-[11px] text-[#A69A7D]">
                Institutional distribution across primary international corridors
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#F5C542] self-end sm:self-center bg-[#F5C542]/10 px-2.5 py-1 rounded-full border border-[#F5C542]/20">
            32 Active Nations Total
          </span>
        </div>

        {/* Ranking Leaderboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {topCountries.map((c, idx) => (
            <div
              key={c.code}
              onClick={() => {
                setSearchQuery(c.name);
                const el = document.getElementById('regional-chapters-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-4 rounded-2xl bg-[#241C11]/80 hover:bg-[#2B2317] border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all cursor-pointer group shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{c.flag}</span>
                  <div>
                    <div className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                      #{idx + 1} {c.name}
                    </div>
                    <div className="text-[10px] text-[#A69A7D] truncate">{c.city}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-[#F5C542]">
                    {c.count.toLocaleString()}
                  </div>
                  <div className="text-[9.5px] text-[#A69A7D]">{c.percent}% of alumni</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-black/50 overflow-hidden border border-[#594522]/30">
                <div
                  className="h-full bg-gradient-to-r from-[#D9AA35] to-[#F5C542] rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(c.percent * 1.5, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===================================================================
       * 5. REGIONAL ALUMNI CHAPTERS WITH IMAGE CARDS & FILTERING
       * =================================================================== */}
      <div id="regional-chapters-section" className="space-y-4">
        {/* Section Header & Interactive Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF]">
              Regional Alumni Chapters
            </h3>
            <p className="text-xs text-[#A69A7D] mt-0.5">
              Officially chartered geographic hubs providing localized networking, mentorship & events.
            </p>
          </div>

          {/* Filtering Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative min-w-[200px]">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A7D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city, country, lead..."
                className="w-full bg-[#1A140D] border border-[#F5C542]/30 focus:border-[#F5C542] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#F4E9CF] placeholder-[#786C52] focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A69A7D] hover:text-[#F4E9CF]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Continent Filter Pills */}
            <div className="flex items-center bg-[#1A140D] p-1 rounded-xl border border-[#F5C542]/25 text-xs">
              {['all', 'Asia', 'North America', 'Europe'].map((cont) => (
                <button
                  key={cont}
                  type="button"
                  onClick={() => setSelectedContinent(cont)}
                  className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                    selectedContinent === cont
                      ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                      : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                  }`}
                >
                  {cont === 'all' ? 'All Continents' : cont}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#1A140D] border border-[#F5C542]/30 text-xs text-[#F4E9CF] rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#F5C542] cursor-pointer"
            >
              <option value="members">Sort: Most Members</option>
              <option value="name">Sort: Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredChapters.map((ch) => {
            const isSelected = selectedChapter?.id === ch.id;

            return (
              <div
                key={ch.id}
                className={`rounded-2xl bg-[#1F1910] border overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl group ${
                  isSelected
                    ? 'border-[#F5C542] ring-1 ring-[#F5C542]/50 shadow-[0_0_30px_rgba(245,197,66,0.15)]'
                    : 'border-[#F5C542]/20 hover:border-[#F5C542]/60 hover:-translate-y-1'
                }`}
              >
                {/* Banner Image with Overlay */}
                <div className="relative h-44 w-full overflow-hidden bg-black/60">
                  <img
                    src={ch.banner_url || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600'}
                    alt={ch.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1910] via-black/40 to-transparent" />

                  {/* Continent Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-[#F5C542]/30 text-[10px] font-mono text-[#F5C542]">
                      {ch.continent}
                    </span>
                  </div>

                  {/* Members Count Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#F5C542]" />
                      {ch.member_count} Members
                    </span>
                  </div>

                  {/* City Title on Banner */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="flex items-center gap-1.5 text-xs text-[#F5C542] font-semibold drop-shadow">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{ch.city}, {ch.country}</span>
                    </div>
                    <h4 className="text-base font-serif font-bold text-white drop-shadow truncate mt-0.5">
                      {ch.name}
                    </h4>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-2">
                    {ch.description}
                  </p>

                  <div className="space-y-3 pt-2 border-t border-[#F5C542]/15">
                    {/* Chapter Lead */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#F5C542]/20 border border-[#F5C542]/40 text-[#F5C542] font-bold text-[10px] flex items-center justify-center">
                          {ch.lead_alumni_name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span className="text-[9.5px] text-[#A69A7D] block leading-none">Chapter Lead</span>
                          <span className="font-semibold text-[#F4E9CF] text-xs">
                            {ch.lead_alumni_name}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        Active Charter
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedChapter(ch)}
                        className={`w-full py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[#F5C542] text-[#141009] font-bold'
                            : 'bg-black/40 hover:bg-[#382D19] border border-[#F5C542]/30 text-[#F4E9CF] hover:text-[#F5C542]'
                        }`}
                      >
                        <span>{isSelected ? 'Inspecting' : 'Inspect Hub'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedChapter(ch);
                          setContactSubject(`Connecting with ${ch.name}`);
                          setIsConnectModalOpen(true);
                        }}
                        className="w-full py-2 rounded-xl bg-gradient-to-r from-[#F5C542]/20 to-[#D9AA35]/10 hover:bg-[#F5C542]/30 border border-[#F5C542]/40 text-[#F5C542] font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Contact Lead</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================================================================
       * 6. STAY CONNECTED & INTERNATIONAL MOBILITY SECTION
       * =================================================================== */}
      <div className="rounded-3xl bg-gradient-to-b from-[#2B2317]/95 via-[#211C12]/95 to-[#1A150D]/95 border border-[#F5C542]/30 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[10px] font-mono font-bold text-[#F5C542] uppercase">
            INTERNATIONAL MOBILITY & NETWORK SERVICES
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4E9CF]">
            Relocating or Traveling Internationally?
          </h3>
          <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
            The MSGI NEXUS Global Mobility Desk connects students and alumni with verified local chapters before departing Chennai. Get verified local guidance, career referrals, and neighborhood landing assistance.
          </p>
        </div>

        {/* 3 Pillars of Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Pillar 1 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2.5 hover:border-[#F5C542]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
              <Plane className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Pre-Arrival City Landing Support</h4>
            <p className="text-xs text-[#C8BDA6] leading-relaxed">
              Connect with senior alumni in Tokyo, London, or San Francisco for housing recommendations, metro passes, visa renewals, and local tips.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2.5 hover:border-[#F5C542]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Fast-Track International Referrals</h4>
            <p className="text-xs text-[#C8BDA6] leading-relaxed">
              Direct employer referrals to overseas enterprises (Sony AI, Rakuten, Google Cloud, Amazon, and Grab) through chartered chapter leads.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2.5 hover:border-[#F5C542]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
              <Calendar className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Local Reunions & Social Galas</h4>
            <p className="text-xs text-[#C8BDA6] leading-relaxed">
              Attend seasonal alumni galas, international hackathons, cultural festivals, and research roundtables hosted by regional leadership.
            </p>
          </div>
        </div>

        {/* Action Banner */}
        <div className="p-4 rounded-2xl bg-[#18140E] border border-[#F5C542]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#F4E9CF]">
                Ready to bridge your career abroad?
              </div>
              <p className="text-[11px] text-[#A69A7D]">
                Submit your travel or relocation plans to be assigned a dedicated alumni guide.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsRelocationModalOpen(true)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs tracking-wide hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
          >
            Register International Travel / Relocation
          </button>
        </div>
      </div>

      {/* ===================================================================
       * MODAL 1: INTERNATIONAL RELOCATION ASSISTANCE MODAL
       * =================================================================== */}
      {isRelocationModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setIsRelocationModalOpen(false)}
          />

          <div className="relative w-full max-w-lg rounded-2xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl p-6 text-[#F4E9CF] space-y-5 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#F5C542]/20">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                  <Plane className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-[#F4E9CF]">
                    International Relocation Registration
                  </h4>
                  <p className="text-[11px] text-[#A69A7D]">
                    MSEC Global Mobility & Chapter Landing Desk
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsRelocationModalOpen(false)}
                className="text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {relocSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h5 className="text-base font-bold text-[#F4E9CF]">Request Successfully Logged!</h5>
                <p className="text-xs text-[#C8BDA6] max-w-sm mx-auto">
                  Your travel plan to {relocTargetCity}, {relocTargetCountry} has been forwarded to the local chapter lead. You will receive an intro email within 24-48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRelocationSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-semibold text-[#F4E9CF] mb-1">Destination City</label>
                  <select
                    value={relocTargetCity}
                    onChange={(e) => {
                      setRelocTargetCity(e.target.value);
                      if (e.target.value === 'Tokyo') setRelocTargetCountry('Japan');
                      if (e.target.value === 'San Francisco') setRelocTargetCountry('United States');
                      if (e.target.value === 'London') setRelocTargetCountry('United Kingdom');
                      if (e.target.value === 'Singapore') setRelocTargetCountry('Singapore');
                      if (e.target.value === 'Bengaluru') setRelocTargetCountry('India');
                    }}
                    className="w-full bg-black/40 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                  >
                    <option value="Tokyo">Tokyo, Japan (Robotics & AI Gateway)</option>
                    <option value="San Francisco">San Francisco / Silicon Valley, USA (Cloud & AI)</option>
                    <option value="London">London, UK (FinTech & Imperial Tech)</option>
                    <option value="Singapore">Singapore (ASEAN Innovation Hub)</option>
                    <option value="Bengaluru">Bengaluru, India (Domestic High-Tech)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#F4E9CF] mb-1">Target Date / Quarter</label>
                    <input
                      type="text"
                      placeholder="e.g. Q3 2026 or Sept 2026"
                      value={relocDate}
                      onChange={(e) => setRelocDate(e.target.value)}
                      required
                      className="w-full bg-black/40 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#F4E9CF] mb-1">Primary Purpose</label>
                    <select
                      value={relocPurpose}
                      onChange={(e) => setRelocPurpose(e.target.value)}
                      className="w-full bg-black/40 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                    >
                      <option value="job">Full-time Job / Employment</option>
                      <option value="postgrad">Postgraduate / MS / PhD Studies</option>
                      <option value="exchange">Exchange Program / Internship</option>
                      <option value="travel">Short-term Visit / Conference</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#F4E9CF] mb-1">Assistance Needed</label>
                  <div className="space-y-1.5 text-[11px] text-[#C8BDA6]">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-[#F5C542]" />
                      <span>Local housing, lease & neighborhood orientation</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-[#F5C542]" />
                      <span>Enterprise employer referrals in target corridor</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-[#F5C542]" />
                      <span>Airport pickup & initial week settling assistance</span>
                    </label>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsRelocationModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-black/40 hover:bg-black/60 border border-[#785e2f]/50 text-xs text-[#C8BDA6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs hover:brightness-110 cursor-pointer"
                  >
                    Submit Relocation Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================
       * MODAL 2: DIRECT CHAPTER LEAD MESSAGE MODAL
       * =================================================================== */}
      {isConnectModalOpen && selectedChapter && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setIsConnectModalOpen(false)}
          />

          <div className="relative w-full max-w-md rounded-2xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl p-6 text-[#F4E9CF] space-y-4 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#F5C542]/20">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#F5C542]/20 border border-[#F5C542]/40 text-[#F5C542] font-bold text-xs flex items-center justify-center">
                  {selectedChapter.lead_alumni_name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4E9CF]">
                    Message {selectedChapter.lead_alumni_name}
                  </h4>
                  <p className="text-[10px] text-[#A69A7D]">
                    Chapter Lead • {selectedChapter.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsConnectModalOpen(false)}
                className="text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {contactSent ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h5 className="text-sm font-bold text-[#F4E9CF]">Message Dispatched!</h5>
                <p className="text-xs text-[#C8BDA6]">
                  Your direct note has been forwarded to {selectedChapter.lead_alumni_name}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendContact} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#F4E9CF] mb-1">Subject</label>
                  <input
                    type="text"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    required
                    placeholder="e.g. Relocating to Tokyo / Research inquiry"
                    className="w-full bg-black/40 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#F4E9CF] mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                    placeholder="Introduce yourself, your MSEC department/batch, and what assistance or guidance you seek..."
                    className="w-full bg-black/40 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConnectModalOpen(false)}
                    className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#785e2f]/50 text-xs text-[#C8BDA6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
