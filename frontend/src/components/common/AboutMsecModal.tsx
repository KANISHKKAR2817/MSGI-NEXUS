import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Compass,
  Award,
  Calendar,
  ExternalLink,
  MapPin,
  ShieldCheck
} from 'lucide-react';

interface AboutMsecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutMsecModal: React.FC<AboutMsecModalProps> = ({ isOpen, onClose }) => {
  // Close on Escape key & lock body scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-hidden flex justify-end">
      {/* Full Viewport Dark Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300 animate-in fade-in cursor-pointer"
        onClick={onClose}
        aria-label="Close modal backdrop"
      />

      {/* Slide-over Content Drawer */}
      <div className="relative w-full max-w-2xl bg-[#18140e] border-l border-[#785e2f]/50 text-[#F4E9CF] shadow-[0_0_50px_rgba(0,0,0,0.9)] h-full overflow-y-auto p-6 sm:p-8 z-[10000] flex flex-col justify-between animate-in slide-in-from-right duration-300">
        <div className="space-y-6">
          {/* Drawer Header */}
          <div className="flex items-start justify-between pb-4 border-b border-[#785e2f]/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center shrink-0 drop-shadow-[0_0_12px_rgba(245,197,66,0.35)] rounded-xl overflow-hidden bg-white/10 p-1 border border-[#F5C542]/40">
                <img
                  src="/images/msec-crest.svg"
                  alt="MSEC Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] leading-tight">
                  Meenakshi Sundararajan Engineering College
                </h4>
                <p className="text-xs text-[#F5C542] font-semibold mt-0.5">
                  (An Autonomous Institution | Managed by IIET Society)
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-[10px] text-[#A69A7D] font-mono px-2 py-0.5 rounded-full bg-black/50 border border-[#594522]/60">
                    TNEA CODE: 1309 • Estd. 2001
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    AUTONOMOUS • NBA TIER-1
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4E9CF] transition-all cursor-pointer shrink-0"
              title="Close About Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tagline & Legacy Hero */}
          <div className="bg-[#241c10] rounded-2xl p-5 border border-[#785e2f]/40 space-y-2.5 shadow-lg relative overflow-hidden">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F5C542] text-[#141009] px-2.5 py-0.5 rounded-full font-mono shadow-sm">
                Our Legacy
              </span>
              <span className="text-xs font-semibold text-[#C8BDA6]">
                Educating Minds, Inspiring Hearts
              </span>
            </div>
            <h5 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] leading-snug">
              75 Years of Educational Legacy. <br />
              25 Years of Engineering Excellence.
            </h5>
            <p className="text-xs text-[#C8BDA6] leading-relaxed">
              A legacy that shaped generations. An ecosystem designed for the future. Set across 15 acres in the heart of Chennai (363, Arcot Road, Kodambakkam), MSEC brings learning, innovation, and global opportunities together.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#241c10]/70 border border-[#785e2f]/30 space-y-2">
              <div className="flex items-center gap-1.5 text-[#F5C542] text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>Our Vision</span>
              </div>
              <p className="text-[11.5px] text-[#C8BDA6] leading-relaxed">
                To impart state-of-the-art technical education, including sterling values and shining character, producing engineers who contribute to nation building thereby achieving sustained development of society.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#241c10]/70 border border-[#785e2f]/30 space-y-2">
              <div className="flex items-center gap-1.5 text-[#F5C542] text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Our Mission</span>
              </div>
              <p className="text-[11.5px] text-[#C8BDA6] leading-relaxed">
                MSEC constantly strives to be a Centre of Excellence with the singular aim of producing students of outstanding academic excellence and sterling character to benefit society, our nation, and the world.
              </p>
            </div>
          </div>

          {/* Academic Highlights & Key Milestones */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#A69A7D] flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Key Institutional Milestones (2001 - 2026)</span>
            </h5>
            <div className="space-y-2.5 text-xs text-[#C8BDA6] bg-[#241c10]/50 p-4 rounded-2xl border border-[#785e2f]/30">
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2001:</span>
                <span>Established with CSE, ECE, and IT departments under the historic IIET Society.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2011:</span>
                <span>Mechanical Engineering added; PG Construction Engineering Management introduced.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2019:</span>
                <span>NBA accreditation conferred for Civil, CSE, ECE, and Mechanical Engineering.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2021:</span>
                <span>Artificial Intelligence and Data Science (AI&DS) Department launched.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2022:</span>
                <span>NAAC Accredited with ‘A’ Grade by AICTE / UGC.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2024:</span>
                <span>Conferred Autonomous Status; launched ME Programs, MSIIC Innovation Cell, and MSCDC.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-[#F5C542] shrink-0">2026:</span>
                <span>MSGI NEXUS Global Ecosystem launched with Tokyo & Silicon Valley Career Corridors.</span>
              </div>
            </div>
          </div>

          {/* Campus Location & Infrastructure */}
          <div className="p-4 rounded-xl bg-[#241c10]/60 border border-[#785e2f]/30 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#F4E9CF]">
              <span className="flex items-center gap-1.5 text-[#F5C542]">
                <MapPin className="w-3.5 h-3.5" /> Campus Location
              </span>
              <span className="text-[10px] font-mono text-[#A69A7D]">Kodambakkam, Chennai</span>
            </div>
            <p className="text-[11.5px] text-[#C8BDA6] leading-relaxed">
              363, Arcot Road, Kodambakkam, Chennai, Tamil Nadu - 600024. Centrally connected via metro, suburban railway, and arterial corridors with state-of-the-art AI labs, robotics studios, and high-performance computing centers.
            </p>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="pt-6 mt-6 border-t border-[#785e2f]/30 flex flex-col sm:flex-row items-center gap-3">
          <a
            href="https://msec.edu.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md hover:brightness-110 active:scale-[0.98]"
          >
            <span>Visit Official College Website (msec.edu.in)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#785e2f]/50 text-xs font-semibold text-[#C8BDA6] hover:text-[#F4E9CF] transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
