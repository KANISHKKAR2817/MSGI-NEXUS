import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Globe,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  Building2,
  GraduationCap,
  Sparkles,
  Maximize2
} from 'lucide-react';

interface MsecWebsiteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MsecWebsiteModal: React.FC<MsecWebsiteModalProps> = ({ isOpen, onClose }) => {
  const [iframeKey, setIframeKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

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
      setIsLoading(true);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      {/* Dark Translucent Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity cursor-pointer"
        onClick={onClose}
        aria-label="Close modal backdrop"
      />

      {/* Main Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-7xl h-[92vh] max-h-[92vh] bg-[#18140e] border border-[#F5C542]/40 rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden z-10 text-[#F4E9CF]"
      >
        {/* 1. MODAL TOP HEADER */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#211C12] via-[#2A2317] to-[#1E1910] border-b border-[#F5C542]/25 flex items-center justify-between gap-3">
          {/* Left: Crest & Institutional Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/10 p-0.5 border border-[#F5C542]/40 flex items-center justify-center shrink-0">
              <img
                src="/images/msec-crest.svg"
                alt="MSEC Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#F4E9CF] truncate">
                  Meenakshi Sundararajan Engineering College
                </h3>
                <span className="hidden sm:inline-flex text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 font-bold shrink-0">
                  TNEA: 1309
                </span>
              </div>
              <p className="text-[11px] text-[#C8BDA6] truncate flex items-center gap-1.5 mt-0.5">
                <Globe className="w-3 h-3 text-[#F5C542]" />
                <span className="font-mono text-[#F5C542]">https://msec.edu.in</span>
                <span className="text-[#A69A7D] hidden md:inline">· Official Autonomous Institutional Portal</span>
              </p>
            </div>
          </div>

          {/* Right: Quick Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Refresh Frame */}
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setIframeKey((prev) => prev + 1);
              }}
              className="p-2 rounded-xl bg-black/40 hover:bg-[#F5C542]/15 border border-[#F5C542]/30 text-[#C8BDA6] hover:text-[#F5C542] transition-colors cursor-pointer"
              title="Reload Page"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Open in Browser */}
            <a
              href="https://msec.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-xl bg-[#292113] hover:bg-[#382D19] border border-[#F5C542]/50 text-xs font-semibold text-[#F4E9CF] hover:text-[#F5C542] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
              title="Open msec.edu.in in browser"
            >
              <span className="hidden sm:inline">Open in Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-black/50 hover:bg-rose-950/60 border border-[#F5C542]/30 hover:border-rose-400 text-[#C8BDA6] hover:text-rose-200 transition-all cursor-pointer shrink-0 ml-1"
              title="Close Dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2. LIVE EMBEDDED IFRAME BODY */}
        <div className="flex-1 w-full min-h-0 bg-white relative overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 bg-[#18140e] flex flex-col items-center justify-center gap-3 z-10 text-center p-4">
              <div className="w-12 h-12 rounded-2xl border-2 border-[#F5C542] border-t-transparent animate-spin" />
              <div className="text-sm font-semibold text-[#F4E9CF]">Loading official MSEC website...</div>
              <div className="text-xs text-[#A69A7D] font-mono">https://msec.edu.in</div>
            </div>
          )}

          <iframe
            key={iframeKey}
            src="https://msec.edu.in/"
            title="Meenakshi Sundararajan Engineering College Official Website"
            className="w-full h-full border-0"
            loading="lazy"
            onLoad={() => setIsLoading(false)}
          />
        </div>

        {/* 3. MODAL FOOTER STATUS BAR */}
        <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[#18140e] border-t border-[#F5C542]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A69A7D]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Autonomous • Anna University • NBA Tier-1 • NAAC ‘A’
            </span>
            <span className="hidden md:inline text-neutral-600">|</span>
            <span className="hidden md:inline font-mono text-[11px] text-[#C8BDA6]">
              Arcot Road, Kodambakkam, Chennai - 600024
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <a
              href="https://msec.edu.in/departments/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-[#C8BDA6] hover:text-[#F5C542] hover:underline"
            >
              Departments
            </a>
            <span className="text-neutral-600">·</span>
            <a
              href="https://msec.edu.in/placements/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-[#C8BDA6] hover:text-[#F5C542] hover:underline"
            >
              Placements
            </a>
            <span className="text-neutral-600">·</span>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 rounded-lg bg-black/40 hover:bg-black/60 border border-[#F5C542]/30 text-xs font-semibold text-[#C8BDA6] hover:text-[#F4E9CF] transition-colors cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
