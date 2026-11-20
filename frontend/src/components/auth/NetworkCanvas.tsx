import React, { useEffect, useRef, useState } from 'react';
import {
  CHENNAI_EPICENTER,
  GLOBAL_HUBS,
  GlobalHub,
  WORLD_CONTINENT_POLYGONS,
  WORLD_LAND_DOTS,
} from './worldMapData';

export interface NetworkCanvasProps {
  className?: string;
  palette?: 'default' | 'msec' | 'gold';
}

export const NetworkCanvas: React.FC<NetworkCanvasProps> = ({
  className = '',
  palette = 'gold',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeHub, setActiveHub] = useState<GlobalHub | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Mouse tracking for interactive inspection
    let mouseX = -1000;
    let mouseY = -1000;
    let hoveredHub: GlobalHub | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // Hit testing against Chennai and global hubs
      const allPoints: GlobalHub[] = [CHENNAI_EPICENTER, ...GLOBAL_HUBS];
      let found: GlobalHub | null = null;

      for (const hub of allPoints) {
        const hx = hub.nx * width;
        const hy = hub.ny * height;
        const dist = Math.hypot(mouseX - hx, mouseY - hy);
        if (dist < 18) {
          found = hub;
          break;
        }
      }

      hoveredHub = found;
      setActiveHub(found);
      canvas.style.cursor = found ? 'pointer' : 'default';
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      hoveredHub = null;
      setActiveHub(null);
      canvas.style.cursor = 'default';
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Bezier control point calculator for great-circle flight arcs
    const getArcControlPoint = (
      x0: number,
      y0: number,
      x1: number,
      y1: number
    ) => {
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      const dist = Math.hypot(x1 - x0, y1 - y0);

      // Arc curvature: curve upwards towards northern pole
      // If target is in the southern hemisphere (Sydney), arc outward
      const isSouthern = y1 > height * 0.65;
      const curveHeight = Math.min(85, Math.max(30, dist * 0.22));

      const cx = mx;
      const cy = isSouthern ? my - curveHeight * 0.6 : my - curveHeight;
      return { cx, cy };
    };

    // Quadratic bezier point evaluator
    const getBezierPoint = (
      t: number,
      x0: number,
      y0: number,
      cx: number,
      cy: number,
      x1: number,
      y1: number
    ) => {
      const inv = 1 - t;
      const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
      const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
      return { px, py };
    };

    const render = () => {
      if (width === 0 || height === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const time = performance.now();
      const chennaiX = CHENNAI_EPICENTER.nx * width;
      const chennaiY = CHENNAI_EPICENTER.ny * height;

      // ========================================================
      // 1. LATITUDE & LONGITUDE CARTOGRAPHIC GRATICULES
      // ========================================================
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.05)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);

      // Equator (lat 0 -> ny ≈ 0.5769)
      const eqY = ((75 - 0) / 130) * height;
      ctx.beginPath();
      ctx.moveTo(0, eqY);
      ctx.lineTo(width, eqY);
      ctx.stroke();

      // Tropic of Cancer (lat 23.5 -> ny ≈ 0.3962)
      const cancerY = ((75 - 23.5) / 130) * height;
      ctx.beginPath();
      ctx.moveTo(0, cancerY);
      ctx.lineTo(width, cancerY);
      ctx.stroke();

      // Tropic of Capricorn (lat -23.5 -> ny ≈ 0.7577)
      const capricornY = ((75 - -23.5) / 130) * height;
      ctx.beginPath();
      ctx.moveTo(0, capricornY);
      ctx.lineTo(width, capricornY);
      ctx.stroke();

      // Prime Meridian (lon 0 -> nx = 0.5)
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 0);
      ctx.lineTo(width * 0.5, height);
      ctx.stroke();

      // 60-degree Meridians
      [0.1667, 0.3333, 0.6667, 0.8333].forEach((mx) => {
        ctx.beginPath();
        ctx.moveTo(width * mx, 0);
        ctx.lineTo(width * mx, height);
        ctx.stroke();
      });
      ctx.restore();

      // ========================================================
      // 2. CONTINENT LANDMASS POLYLINES (Cartographic Outlines)
      // ========================================================
      ctx.save();
      for (const poly of WORLD_CONTINENT_POLYGONS) {
        if (poly.length === 0) continue;
        ctx.beginPath();
        ctx.moveTo(poly[0][0] * width, poly[0][1] * height);
        for (let i = 1; i < poly.length; i++) {
          ctx.lineTo(poly[i][0] * width, poly[i][1] * height);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(245, 197, 66, 0.025)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.14)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.restore();

      // ========================================================
      // 3. CONTINENT LAND DOT MATRIX (Digital Network Topography)
      // ========================================================
      ctx.save();
      for (let i = 0; i < WORLD_LAND_DOTS.length; i++) {
        const [nx, ny] = WORLD_LAND_DOTS[i];
        const dx = nx * width;
        const dy = ny * height;

        // Subtle ambient gold twinkle
        const twinkle = Math.sin(time * 0.0018 + i * 0.5);
        const dotAlpha = 0.18 + twinkle * 0.08;

        ctx.beginPath();
        ctx.arc(dx, dy, 1.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 197, 66, ${dotAlpha})`;
        ctx.fill();
      }
      ctx.restore();

      // ========================================================
      // 4. GREAT-CIRCLE FLIGHT / NETWORK ARCS FROM CHENNAI
      // ========================================================
      for (const hub of GLOBAL_HUBS) {
        const hubX = hub.nx * width;
        const hubY = hub.ny * height;
        const { cx, cy } = getArcControlPoint(chennaiX, chennaiY, hubX, hubY);

        const isHovered = hoveredHub?.id === hub.id;

        // Base connecting arc
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(chennaiX, chennaiY);
        ctx.quadraticCurveTo(cx, cy, hubX, hubY);

        // Arc gradient
        const arcGrad = ctx.createLinearGradient(
          chennaiX,
          chennaiY,
          hubX,
          hubY
        );
        if (isHovered) {
          arcGrad.addColorStop(0, 'rgba(245, 197, 66, 0.95)');
          arcGrad.addColorStop(0.5, 'rgba(217, 170, 53, 0.85)');
          arcGrad.addColorStop(1, 'rgba(245, 197, 66, 0.9)');
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 2.2;
          ctx.shadowColor = '#F5C542';
          ctx.shadowBlur = 10;
        } else {
          arcGrad.addColorStop(0, 'rgba(245, 197, 66, 0.45)');
          arcGrad.addColorStop(0.5, 'rgba(217, 170, 53, 0.22)');
          arcGrad.addColorStop(1, 'rgba(245, 197, 66, 0.35)');
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 1.1;
        }
        ctx.stroke();
        ctx.restore();

        // ------------------------------------------------------
        // ANIMATED GLOWING DATA PACKET (Traveling Photon Pulses)
        // ------------------------------------------------------
        // Compute current packet progress t in [0, 1] radiating outwards from Chennai
        const cycleDuration = 3200 / hub.speed;
        const t1 = ((time + hub.offset * cycleDuration) % cycleDuration) / cycleDuration;
        const p1 = getBezierPoint(t1, chennaiX, chennaiY, cx, cy, hubX, hubY);

        // Leading photon head
        ctx.save();
        ctx.beginPath();
        ctx.arc(p1.px, p1.py, isHovered ? 3.5 : 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#F5C542';
        ctx.shadowBlur = isHovered ? 14 : 9;
        ctx.fill();

        // Trailing comet particles
        const t2 = Math.max(0, t1 - 0.025);
        const p2 = getBezierPoint(t2, chennaiX, chennaiY, cx, cy, hubX, hubY);
        ctx.beginPath();
        ctx.arc(p2.px, p2.py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 197, 66, 0.7)';
        ctx.fill();

        const t3 = Math.max(0, t1 - 0.05);
        const p3 = getBezierPoint(t3, chennaiX, chennaiY, cx, cy, hubX, hubY);
        ctx.beginPath();
        ctx.arc(p3.py ? p3.px : 0, p3.py, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(217, 170, 53, 0.4)';
        ctx.fill();
        ctx.restore();
      }

      // ========================================================
      // 5. DESTINATION NODES & TYPOGRAPHY
      // ========================================================
      for (const hub of GLOBAL_HUBS) {
        const hubX = hub.nx * width;
        const hubY = hub.ny * height;
        const isHovered = hoveredHub?.id === hub.id;

        // Subtle pulsing halo
        const pulse = Math.sin(time * 0.003 + hub.offset * 10);
        const outerR = isHovered ? 8 : 4.5 + pulse * 1.5;

        ctx.save();
        ctx.beginPath();
        ctx.arc(hubX, hubY, outerR, 0, Math.PI * 2);
        ctx.fillStyle = isHovered
          ? 'rgba(245, 197, 66, 0.35)'
          : 'rgba(245, 197, 66, 0.16)';
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(hubX, hubY, isHovered ? 4.2 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#FFFFFF' : '#F5C542';
        ctx.shadowColor = '#F5C542';
        ctx.shadowBlur = isHovered ? 12 : 6;
        ctx.fill();
        ctx.restore();

        // Node Label with translucent dark backdrop pill for high readability
        ctx.save();
        const labelText = hub.city;
        ctx.font = 'bold 9.5px "Inter", sans-serif';
        const textMetrics = ctx.measureText(labelText);
        const textW = textMetrics.width;

        // Position text intelligently based on map placement
        const textX = hubX > width * 0.8 ? hubX - textW - 10 : hubX + 8;
        const textY = hubY + 3.5;

        // Micro background pill
        ctx.fillStyle = 'rgba(20, 16, 10, 0.78)';
        ctx.fillRect(textX - 3, textY - 9, textW + 6, 12);
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.22)';
        ctx.lineWidth = 0.6;
        ctx.strokeRect(textX - 3, textY - 9, textW + 6, 12);

        // Text
        ctx.fillStyle = isHovered ? '#F5C542' : '#F4E9CF';
        ctx.fillText(labelText, textX, textY);
        ctx.restore();
      }

      // ========================================================
      // 6. CHENNAI EPICENTER (MSEC Global Core Radar & Beacon)
      // ========================================================
      ctx.save();
      // 3 Expanding Sonar Waves
      for (let w = 0; w < 3; w++) {
        const waveProgress = ((time * 0.00085 + w * 0.33) % 1);
        const waveRadius = 4 + waveProgress * 32;
        const waveAlpha = Math.max(0, 1 - waveProgress) * 0.7;

        ctx.beginPath();
        ctx.arc(chennaiX, chennaiY, waveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 197, 66, ${waveAlpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Large ambient radial bloom
      const epicGlow = ctx.createRadialGradient(
        chennaiX,
        chennaiY,
        0,
        chennaiX,
        chennaiY,
        18
      );
      epicGlow.addColorStop(0, 'rgba(245, 197, 66, 0.65)');
      epicGlow.addColorStop(0.5, 'rgba(217, 170, 53, 0.25)');
      epicGlow.addColorStop(1, 'rgba(245, 197, 66, 0)');
      ctx.beginPath();
      ctx.arc(chennaiX, chennaiY, 18, 0, Math.PI * 2);
      ctx.fillStyle = epicGlow;
      ctx.fill();

      // Solid central beacon
      ctx.beginPath();
      ctx.arc(chennaiX, chennaiY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#F5C542';
      ctx.shadowBlur = 14;
      ctx.fill();

      // Outer ring for beacon
      ctx.beginPath();
      ctx.arc(chennaiX, chennaiY, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#F5C542';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Chennai Epicenter Luxury Badge Pill
      const cLabel = 'CHENNAI (MSEC HQ)';
      ctx.font = 'bold 10px "Inter", monospace';
      const cMetrics = ctx.measureText(cLabel);
      const cPillW = cMetrics.width + 16;
      const cPillH = 17;
      const cPillX = chennaiX - cPillW / 2;
      const cPillY = chennaiY - 24;

      // Dark golden rounded pill
      ctx.fillStyle = 'rgba(26, 21, 13, 0.92)';
      ctx.beginPath();
      ctx.roundRect(cPillX, cPillY, cPillW, cPillH, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.7)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Golden diamond indicator
      ctx.fillStyle = '#F5C542';
      ctx.beginPath();
      ctx.arc(cPillX + 8, cPillY + cPillH / 2, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Label text
      ctx.fillStyle = '#F4E9CF';
      ctx.fillText(cLabel, cPillX + 15, cPillY + 12);
      ctx.restore();

      // ========================================================
      // 7. CORNER TELEMETRY HUD OVERLAYS
      // ========================================================
      ctx.save();
      // Top-Left Coordinates Telemetry
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(200, 189, 166, 0.65)';
      ctx.fillText('GLOBAL TOPOLOGY • EQUI-RECTANGULAR WGS84', 14, 18);
      ctx.fillStyle = 'rgba(245, 197, 66, 0.75)';
      ctx.fillText('MSEC HUB LAT 13.0827° N • LON 80.2707° E', 14, 30);

      // Top-Right Live Status
      const rightText = 'LIVE ALUMNI TELEMETRY: 32 NATIONS';
      const rMetrics = ctx.measureText(rightText);
      ctx.fillStyle = '#F5C542';
      ctx.fillText(rightText, width - rMetrics.width - 14, 18);
      ctx.restore();

      // ========================================================
      // 8. INTERACTIVE HUD TOOLTIP ON HOVER
      // ========================================================
      if (hoveredHub) {
        ctx.save();
        const isChennai = hoveredHub.id === 'chennai';
        const hx = hoveredHub.nx * width;
        const hy = hoveredHub.ny * height;

        // Card dimensions
        const cardW = 210;
        const cardH = 90;
        let cardX = hx + 14;
        let cardY = hy - cardH / 2;

        // Boundary adjustments
        if (cardX + cardW > width - 10) cardX = hx - cardW - 14;
        if (cardY < 10) cardY = 10;
        if (cardY + cardH > height - 10) cardY = height - cardH - 10;

        // Translucent dark olive-gold backdrop
        ctx.fillStyle = 'rgba(24, 19, 11, 0.95)';
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.fill();

        // Golden glowing border
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.75)';
        ctx.lineWidth = 1.2;
        ctx.shadowColor = 'rgba(245, 197, 66, 0.35)';
        ctx.shadowBlur = 12;
        ctx.stroke();

        // Card Header
        ctx.shadowBlur = 0;
        ctx.font = 'bold 11px "Inter", sans-serif';
        ctx.fillStyle = '#F4E9CF';
        ctx.fillText(
          `${hoveredHub.city}, ${hoveredHub.country}`,
          cardX + 12,
          cardY + 18
        );

        // Status pill
        ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#F5C542';
        ctx.fillText('ONLINE ●', cardX + cardW - 55, cardY + 18);

        // Divider
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.2)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cardX + 10, cardY + 25);
        ctx.lineTo(cardX + cardW - 10, cardY + 25);
        ctx.stroke();

        // Detail Line 1: Chapter Lead / Sublabel
        ctx.font = '10px "Inter", sans-serif';
        ctx.fillStyle = '#D9AA35';
        ctx.fillText(hoveredHub.chapterLead, cardX + 12, cardY + 41);

        // Detail Line 2: Institution / Network
        ctx.font = '9.5px "Inter", sans-serif';
        ctx.fillStyle = '#C8BDA6';
        ctx.fillText(hoveredHub.institution, cardX + 12, cardY + 56);

        // Detail Line 3: Latency & Verified Nodes
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(244, 233, 207, 0.8)';
        ctx.fillText(
          `⚡ ${hoveredHub.latency}  |  👥 ${hoveredHub.alumniCount}`,
          cardX + 12,
          cardY + 75
        );
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [palette]);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
