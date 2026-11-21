import React, { useEffect, useRef, useState } from 'react';
import {
  CHENNAI_EPICENTER,
  GLOBAL_HUBS,
  GlobalHub,
  INTER_HUB_LINKS,
  InterHubLink,
  WORLD_CONTINENT_POLYGONS,
  WORLD_LAND_DOTS,
} from './worldMapData';

export interface NetworkCanvasProps {
  className?: string;
  palette?: 'default' | 'msec' | 'gold';
}

interface ClickRipple {
  x: number;
  y: number;
  startTime: number;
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

    // Coordinate projection helpers: perfectly align and fit the global map inside the canvas viewport (clearing top HUD and bottom status bar)
    const projectX = (nx: number, w: number) => {
      const padX = 36;
      const usableW = Math.max(80, w - padX * 2);
      return padX + nx * usableW;
    };

    const projectY = (ny: number, h: number) => {
      const padTop = 58;    // Clears the top telemetry HUD & expand button
      const padBottom = 46; // Clears the bottom status bar
      const usableH = Math.max(80, h - padTop - padBottom);
      return padTop + ny * usableH;
    };

    // Mouse tracking
    let mouseX = -1000;
    let mouseY = -1000;
    let hoveredHub: GlobalHub | null = null;
    const clickRipples: ClickRipple[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      const allPoints: GlobalHub[] = [CHENNAI_EPICENTER, ...GLOBAL_HUBS];
      let found: GlobalHub | null = null;

      for (const hub of allPoints) {
        const hx = projectX(hub.nx, width);
        const hy = projectY(hub.ny, height);
        const dist = Math.hypot(mouseX - hx, mouseY - hy);
        if (dist < 22) {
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

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      clickRipples.push({ x: cx, y: cy, startTime: performance.now() });
      if (clickRipples.length > 5) clickRipples.shift();
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);

    // Hub map dictionary for quick lookup of secondary links
    const hubMap = new Map<string, GlobalHub>();
    hubMap.set(CHENNAI_EPICENTER.id, CHENNAI_EPICENTER);
    GLOBAL_HUBS.forEach((h) => hubMap.set(h.id, h));

    // Bezier control point calculator for flight arcs
    const getArcControlPoint = (
      x0: number,
      y0: number,
      x1: number,
      y1: number
    ) => {
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const isSouthern = y1 > height * 0.65;
      const curveHeight = Math.min(85, Math.max(32, dist * 0.24));
      const cx = mx;
      const cy = isSouthern ? my - curveHeight * 0.5 : my - curveHeight;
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
      const chennaiX = projectX(CHENNAI_EPICENTER.nx, width);
      const chennaiY = projectY(CHENNAI_EPICENTER.ny, height);

      // ========================================================
      // 1. LATITUDE & LONGITUDE CARTOGRAPHIC GRATICULES
      // ========================================================
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.05)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);

      // Equator (lat 0 -> ny = 0.50)
      const eqY = projectY(0.50, height);
      ctx.beginPath();
      ctx.moveTo(projectX(0, width), eqY);
      ctx.lineTo(projectX(1, width), eqY);
      ctx.stroke();

      // Tropic of Cancer (lat 23.5° N -> ny = 0.369)
      const cancerY = projectY(0.369, height);
      ctx.beginPath();
      ctx.moveTo(projectX(0, width), cancerY);
      ctx.lineTo(projectX(1, width), cancerY);
      ctx.stroke();

      // Tropic of Capricorn (lat 23.5° S -> ny = 0.631)
      const capricornY = projectY(0.631, height);
      ctx.beginPath();
      ctx.moveTo(projectX(0, width), capricornY);
      ctx.lineTo(projectX(1, width), capricornY);
      ctx.stroke();

      // Prime Meridian & Longitudinal Meridians
      [0.0, 0.1667, 0.3333, 0.5, 0.6667, 0.8333, 1.0].forEach((mx) => {
        const lineX = projectX(mx, width);
        ctx.beginPath();
        ctx.moveTo(lineX, projectY(0, height));
        ctx.lineTo(lineX, projectY(1, height));
        ctx.stroke();
      });
      ctx.restore();

      // ========================================================
      // 2. 360° ROTATING RADAR SWEEP BEAM (Centered at Chennai)
      // ========================================================
      const radarAngle = (time * 0.0009) % (Math.PI * 2);
      const sweepRadius = Math.max(width, height) * 0.95;

      ctx.save();
      // Draw radar sweep fan (35 degrees trailing fade)
      const sweepSpan = 0.55; // in radians
      const sweepGradient = ctx.createRadialGradient(
        chennaiX,
        chennaiY,
        0,
        chennaiX,
        chennaiY,
        sweepRadius
      );
      sweepGradient.addColorStop(0, 'rgba(245, 197, 66, 0.22)');
      sweepGradient.addColorStop(0.5, 'rgba(217, 170, 53, 0.08)');
      sweepGradient.addColorStop(1, 'rgba(245, 197, 66, 0)');

      ctx.beginPath();
      ctx.moveTo(chennaiX, chennaiY);
      ctx.arc(
        chennaiX,
        chennaiY,
        sweepRadius,
        radarAngle - sweepSpan,
        radarAngle,
        false
      );
      ctx.closePath();
      ctx.fillStyle = sweepGradient;
      ctx.fill();

      // Leading sharp laser sweep line
      const beamX = chennaiX + Math.cos(radarAngle) * sweepRadius;
      const beamY = chennaiY + Math.sin(radarAngle) * sweepRadius;
      const beamGrad = ctx.createLinearGradient(
        chennaiX,
        chennaiY,
        beamX,
        beamY
      );
      beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      beamGrad.addColorStop(0.3, 'rgba(245, 197, 66, 0.6)');
      beamGrad.addColorStop(1, 'rgba(245, 197, 66, 0)');

      ctx.beginPath();
      ctx.moveTo(chennaiX, chennaiY);
      ctx.lineTo(beamX, beamY);
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 1.3;
      ctx.shadowColor = '#F5C542';
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();

      // ========================================================
      // 3. CONTINENT LANDMASS POLYLINES (Cartographic Outlines)
      // ========================================================
      ctx.save();
      for (const poly of WORLD_CONTINENT_POLYGONS) {
        if (poly.length === 0) continue;
        ctx.beginPath();
        ctx.moveTo(projectX(poly[0][0], width), projectY(poly[0][1], height));
        for (let i = 1; i < poly.length; i++) {
          ctx.lineTo(projectX(poly[i][0], width), projectY(poly[i][1], height));
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(245, 197, 66, 0.055)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.26)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      ctx.restore();

      // ========================================================
      // 4. CONTINENT LAND DOT MATRIX WITH RADAR WAVE ILLUMINATION
      // ========================================================
      ctx.save();
      for (let i = 0; i < WORLD_LAND_DOTS.length; i++) {
        const [nx, ny] = WORLD_LAND_DOTS[i];
        const dx = projectX(nx, width);
        const dy = projectY(ny, height);

        // Angle from Chennai to this dot
        const angleToDot = Math.atan2(dy - chennaiY, dx - chennaiX);
        const normAngleToDot = (angleToDot + Math.PI * 2) % (Math.PI * 2);

        // Angular distance behind the radar sweep
        const angleDiff = (radarAngle - normAngleToDot + Math.PI * 2) % (Math.PI * 2);

        // Radar illumination boost
        let radarBoost = 0;
        if (angleDiff < sweepSpan) {
          radarBoost = (1 - angleDiff / sweepSpan) * 0.45;
        }

        // Distance from mouse cursor (magnetic aura glow)
        const mouseDist = Math.hypot(mouseX - dx, mouseY - dy);
        let mouseBoost = 0;
        if (mouseDist < 80) {
          mouseBoost = (1 - mouseDist / 80) * 0.5;
        }

        // Ambient twinkle
        const twinkle = Math.sin(time * 0.002 + i * 0.4);
        const baseAlpha = 0.24 + twinkle * 0.08;
        const totalAlpha = Math.min(1, baseAlpha + radarBoost + mouseBoost);

        const dotRadius = radarBoost > 0.2 || mouseBoost > 0.2 ? 2.2 : 1.5;

        ctx.beginPath();
        ctx.arc(dx, dy, dotRadius, 0, Math.PI * 2);
        if (radarBoost > 0.2 || mouseBoost > 0.2) {
          ctx.fillStyle = `rgba(255, 240, 195, ${totalAlpha})`;
        } else {
          ctx.fillStyle = `rgba(245, 197, 66, ${totalAlpha})`;
        }
        ctx.fill();
      }
      ctx.restore();

      // ========================================================
      // 5. SECONDARY INTER-HUB MESH CONNECTIONS
      // ========================================================
      ctx.save();
      ctx.setLineDash([2, 4]);
      for (const link of INTER_HUB_LINKS) {
        const fromHub = hubMap.get(link.fromId);
        const toHub = hubMap.get(link.toId);
        if (!fromHub || !toHub) continue;

        const x0 = projectX(fromHub.nx, width);
        const y0 = projectY(fromHub.ny, height);
        const x1 = projectX(toHub.nx, width);
        const y1 = projectY(toHub.ny, height);

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = 'rgba(217, 170, 53, 0.14)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Secondary streaming micro-packet
        const secCycle = 3000 / link.speed;
        const secT = (time % secCycle) / secCycle;
        const secPx = x0 + (x1 - x0) * secT;
        const secPy = y0 + (y1 - y0) * secT;

        ctx.beginPath();
        ctx.arc(secPx, secPy, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 197, 66, 0.55)';
        ctx.fill();
      }
      ctx.restore();

      // ========================================================
      // 6. GREAT-CIRCLE FLIGHT ARCS FROM CHENNAI & PHOTON STREAMS
      // ========================================================
      for (const hub of GLOBAL_HUBS) {
        const hubX = projectX(hub.nx, width);
        const hubY = projectY(hub.ny, height);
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
          arcGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          arcGrad.addColorStop(0.4, 'rgba(245, 197, 66, 0.95)');
          arcGrad.addColorStop(1, 'rgba(255, 215, 80, 0.95)');
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 2.8;
          ctx.shadowColor = '#F5C542';
          ctx.shadowBlur = 14;
        } else {
          arcGrad.addColorStop(0, 'rgba(245, 197, 66, 0.65)');
          arcGrad.addColorStop(0.5, 'rgba(217, 170, 53, 0.35)');
          arcGrad.addColorStop(1, 'rgba(245, 197, 66, 0.5)');
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 1.45;
        }
        ctx.stroke();
        ctx.restore();

        // ------------------------------------------------------
        // MULTI-PACKET PHOTON STREAMS (3 Staggered Traveling Pulses)
        // ------------------------------------------------------
        const cycleDuration = 3200 / hub.speed;
        const packetOffsets = [0, 0.35, 0.7]; // 3 pulses per arc!

        for (let pIdx = 0; pIdx < packetOffsets.length; pIdx++) {
          const pOffset = packetOffsets[pIdx];
          const t1 =
            ((time + (hub.offset + pOffset) * cycleDuration) % cycleDuration) /
            cycleDuration;

          const p1 = getBezierPoint(t1, chennaiX, chennaiY, cx, cy, hubX, hubY);

          // Leading photon head
          ctx.save();
          ctx.beginPath();
          ctx.arc(p1.px, p1.py, isHovered ? 4.2 : 3.0, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = '#F5C542';
          ctx.shadowBlur = isHovered ? 16 : 10;
          ctx.fill();

          // 3-step trailing comet tail
          const t2 = Math.max(0, t1 - 0.025);
          const p2 = getBezierPoint(t2, chennaiX, chennaiY, cx, cy, hubX, hubY);
          ctx.beginPath();
          ctx.arc(p2.px, p2.py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 197, 66, 0.85)';
          ctx.fill();

          const t3 = Math.max(0, t1 - 0.05);
          const p3 = getBezierPoint(t3, chennaiX, chennaiY, cx, cy, hubX, hubY);
          ctx.beginPath();
          ctx.arc(p3.px, p3.py, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(217, 170, 53, 0.55)';
          ctx.fill();

          const t4 = Math.max(0, t1 - 0.075);
          const p4 = getBezierPoint(t4, chennaiX, chennaiY, cx, cy, hubX, hubY);
          ctx.beginPath();
          ctx.arc(p4.px, p4.py, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(217, 170, 53, 0.28)';
          ctx.fill();
          ctx.restore();

          // Arrival impact ripple at destination hub
          if (t1 > 0.92) {
            const impactProgress = (t1 - 0.92) / 0.08;
            const impactRadius = 3 + impactProgress * 14;
            const impactAlpha = (1 - impactProgress) * 0.75;
            ctx.save();
            ctx.beginPath();
            ctx.arc(hubX, hubY, impactRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(245, 197, 66, ${impactAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // ========================================================
      // 7. DESTINATION NODES & TYPOGRAPHY
      // ========================================================
      for (const hub of GLOBAL_HUBS) {
        const hubX = projectX(hub.nx, width);
        const hubY = projectY(hub.ny, height);
        const isHovered = hoveredHub?.id === hub.id;

        // Multi-tier breathing halo
        const pulse = Math.sin(time * 0.0035 + hub.offset * 10);
        const outerR = isHovered ? 9 : 4.5 + pulse * 1.8;

        ctx.save();
        ctx.beginPath();
        ctx.arc(hubX, hubY, outerR, 0, Math.PI * 2);
        ctx.fillStyle = isHovered
          ? 'rgba(245, 197, 66, 0.4)'
          : 'rgba(245, 197, 66, 0.18)';
        ctx.fill();

        // Technical target crosshair ticks for hovered hub
        if (isHovered) {
          ctx.strokeStyle = 'rgba(245, 197, 66, 0.85)';
          ctx.lineWidth = 1;
          const crossDist = 12;
          ctx.beginPath();
          ctx.moveTo(hubX - crossDist, hubY);
          ctx.lineTo(hubX - 6, hubY);
          ctx.moveTo(hubX + 6, hubY);
          ctx.lineTo(hubX + crossDist, hubY);
          ctx.moveTo(hubX, hubY - crossDist);
          ctx.lineTo(hubX, hubY - 6);
          ctx.moveTo(hubX, hubY + 6);
          ctx.lineTo(hubX, hubY + crossDist);
          ctx.stroke();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(hubX, hubY, isHovered ? 5.5 : 4.0, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#FFFFFF' : '#F5C542';
        ctx.shadowColor = '#F5C542';
        ctx.shadowBlur = isHovered ? 16 : 9;
        ctx.fill();
        ctx.restore();

        // Node Label with high-contrast luxury dark backdrop pill
        ctx.save();
        const labelText = hub.city;
        ctx.font = 'bold 11px "Inter", sans-serif';
        const textMetrics = ctx.measureText(labelText);
        const textW = textMetrics.width;

        const textX = hubX > width * 0.8 ? hubX - textW - 12 : hubX + 10;
        const textY = hubY + 4;

        // Background pill with crisp border
        ctx.fillStyle = 'rgba(12, 10, 6, 0.92)';
        ctx.beginPath();
        ctx.roundRect(textX - 4, textY - 11, textW + 8, 15, 3);
        ctx.fill();
        ctx.strokeStyle = isHovered
          ? 'rgba(245, 197, 66, 0.9)'
          : 'rgba(245, 197, 66, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Text
        ctx.fillStyle = isHovered ? '#F5C542' : '#FFFFFF';
        ctx.fillText(labelText, textX, textY);
        ctx.restore();
      }

      // ========================================================
      // 8. CHENNAI EPICENTER: SONAR SHOCKWAVES & TACTICAL COMPASS
      // ========================================================
      ctx.save();
      // 4 Concentric Sonar Expanding Waves
      for (let w = 0; w < 4; w++) {
        const waveProgress = (time * 0.00075 + w * 0.25) % 1;
        const waveRadius = 5 + waveProgress * 38;
        const waveAlpha = Math.max(0, 1 - waveProgress) * 0.8;

        ctx.beginPath();
        ctx.arc(chennaiX, chennaiY, waveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 197, 66, ${waveAlpha})`;
        ctx.lineWidth = w % 2 === 0 ? 1.5 : 1;
        if (w % 2 === 1) ctx.setLineDash([2, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Rotating Tactical Reticle Ring (Clockwise)
      const rotAngle = time * 0.0009;
      const compassRadius = 15;
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.65)';
      ctx.lineWidth = 1;

      // Two rotating arc brackets
      ctx.beginPath();
      ctx.arc(
        chennaiX,
        chennaiY,
        compassRadius,
        rotAngle,
        rotAngle + 1.2
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(
        chennaiX,
        chennaiY,
        compassRadius,
        rotAngle + Math.PI,
        rotAngle + Math.PI + 1.2
      );
      ctx.stroke();

      // Cardinal Target Crosshair lines
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.5)';
      const crossSize = 22;
      ctx.beginPath();
      ctx.moveTo(chennaiX - crossSize, chennaiY);
      ctx.lineTo(chennaiX - 8, chennaiY);
      ctx.moveTo(chennaiX + 8, chennaiY);
      ctx.lineTo(chennaiX + crossSize, chennaiY);
      ctx.moveTo(chennaiX, chennaiY - crossSize);
      ctx.lineTo(chennaiX, chennaiY - 8);
      ctx.moveTo(chennaiX, chennaiY + 8);
      ctx.lineTo(chennaiX, chennaiY + crossSize);
      ctx.stroke();

      // Core radial glow
      const epicGlow = ctx.createRadialGradient(
        chennaiX,
        chennaiY,
        0,
        chennaiX,
        chennaiY,
        22
      );
      epicGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      epicGlow.addColorStop(0.25, 'rgba(245, 197, 66, 0.7)');
      epicGlow.addColorStop(0.65, 'rgba(217, 170, 53, 0.25)');
      epicGlow.addColorStop(1, 'rgba(245, 197, 66, 0)');

      ctx.beginPath();
      ctx.arc(chennaiX, chennaiY, 22, 0, Math.PI * 2);
      ctx.fillStyle = epicGlow;
      ctx.fill();

      // Central glowing beacon
      ctx.beginPath();
      ctx.arc(chennaiX, chennaiY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#F5C542';
      ctx.shadowBlur = 18;
      ctx.fill();

      // Chennai Epicenter Luxury Badge Pill
      const cLabel = 'CHENNAI (MSEC HQ)';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      const cMetrics = ctx.measureText(cLabel);
      const cPillW = cMetrics.width + 24;
      const cPillH = 22;
      const cPillX = chennaiX - cPillW / 2;
      const cPillY = chennaiY - 28;

      ctx.fillStyle = 'rgba(18, 14, 8, 0.96)';
      ctx.beginPath();
      ctx.roundRect(cPillX, cPillY, cPillW, cPillH, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.95)';
      ctx.lineWidth = 1.3;
      ctx.shadowColor = 'rgba(245, 197, 66, 0.4)';
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Golden diamond indicator
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#F5C542';
      ctx.beginPath();
      ctx.arc(cPillX + 10, cPillY + cPillH / 2, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Label text
      ctx.fillStyle = '#F5C542';
      ctx.fillText(cLabel, cPillX + 18, cPillY + 15);
      ctx.restore();

      // ========================================================
      // 9. CLICK RIPPLES (User Interaction Effects)
      // ========================================================
      if (clickRipples.length > 0) {
        ctx.save();
        for (let i = clickRipples.length - 1; i >= 0; i--) {
          const rip = clickRipples[i];
          const ripAge = time - rip.startTime;
          if (ripAge > 1200) {
            clickRipples.splice(i, 1);
            continue;
          }
          const ripProgress = ripAge / 1200;
          const ripRadius = ripProgress * 65;
          const ripAlpha = (1 - ripProgress) * 0.8;

          ctx.beginPath();
          ctx.arc(rip.x, rip.y, ripRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 197, 66, ${ripAlpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      // ========================================================
      // 10. HOLOGRAPHIC CRT HORIZONTAL SCANLINE EFFECT
      // ========================================================
      ctx.save();
      const scanY = (time * 0.05) % height;
      const scanGrad = ctx.createLinearGradient(0, scanY - 8, 0, scanY + 8);
      scanGrad.addColorStop(0, 'rgba(245, 197, 66, 0)');
      scanGrad.addColorStop(0.5, 'rgba(245, 197, 66, 0.06)');
      scanGrad.addColorStop(1, 'rgba(245, 197, 66, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 8, width, 16);
      ctx.restore();

      // ========================================================
      // 11. TOP TELEMETRY HUD & ANIMATED FREQUENCY VISUALIZER
      // ========================================================
      ctx.save();
      // Top-Left Coordinates Telemetry
      ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(244, 233, 207, 0.85)';
      ctx.fillText('GLOBAL TOPOLOGY • EQUI-RECTANGULAR WGS84', 16, 22);
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#F5C542';
      const radarDeg = ((radarAngle * 180) / Math.PI).toFixed(0);
      ctx.fillText(
        `MSEC RADAR ${radarDeg}° • 13.0827° N, 80.2707° E`,
        16,
        36
      );

      // Top-Right Live Equalizer Bars & Telemetry
      const barsCount = 10;
      const barW = 2.5;
      const barGap = 2;
      const totalEqualizerW = barsCount * (barW + barGap);
      const eqStartX = width - 16 - totalEqualizerW;
      const eqBaseY = 26;

      for (let b = 0; b < barsCount; b++) {
        const barH =
          3 +
          Math.abs(Math.sin(time * 0.005 + b * 0.7)) * 10 +
          Math.sin(time * 0.002 + b) * 2.5;
        ctx.fillStyle = '#F5C542';
        ctx.fillRect(eqStartX + b * (barW + barGap), eqBaseY - barH, barW, barH);
      }

      ctx.fillStyle = '#F5C542';
      ctx.textAlign = 'right';
      ctx.font = '10.5px "JetBrains Mono", monospace';
      const flowRate = (1.4 + Math.sin(time * 0.003) * 0.25).toFixed(2);
      ctx.fillText(`STREAM: ${flowRate} GB/S • 32 NATIONS`, eqStartX - 10, 22);
      ctx.restore();

      // ========================================================
      // 12. INTERACTIVE HUD TOOLTIP ON HOVER
      // ========================================================
      if (hoveredHub) {
        ctx.save();
        const isChennai = hoveredHub.id === 'chennai';
        const hx = projectX(hoveredHub.nx, width);
        const hy = projectY(hoveredHub.ny, height);

        const cardW = 220;
        const cardH = 94;
        let cardX = hx + 16;
        let cardY = hy - cardH / 2;

        if (cardX + cardW > width - 10) cardX = hx - cardW - 16;
        if (cardY < 10) cardY = 10;
        if (cardY + cardH > height - 10) cardY = height - cardH - 10;

        // Translucent dark olive-gold backdrop
        ctx.fillStyle = 'rgba(22, 17, 10, 0.95)';
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.fill();

        // Glowing border
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.85)';
        ctx.lineWidth = 1.3;
        ctx.shadowColor = 'rgba(245, 197, 66, 0.45)';
        ctx.shadowBlur = 14;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.font = 'bold 11px "Inter", sans-serif';
        ctx.fillStyle = '#F4E9CF';
        ctx.fillText(
          `${hoveredHub.city}, ${hoveredHub.country}`,
          cardX + 12,
          cardY + 18
        );

        // Blinking Online indicator
        const blinkAlpha = 0.6 + Math.sin(time * 0.008) * 0.4;
        ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
        ctx.fillStyle = `rgba(245, 197, 66, ${blinkAlpha})`;
        ctx.fillText('ONLINE ●', cardX + cardW - 55, cardY + 18);

        // Divider
        ctx.strokeStyle = 'rgba(245, 197, 66, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cardX + 10, cardY + 26);
        ctx.lineTo(cardX + cardW - 10, cardY + 26);
        ctx.stroke();

        // Detail Line 1
        ctx.font = '10px "Inter", sans-serif';
        ctx.fillStyle = '#D9AA35';
        ctx.fillText(hoveredHub.chapterLead, cardX + 12, cardY + 42);

        // Detail Line 2
        ctx.font = '9.5px "Inter", sans-serif';
        ctx.fillStyle = '#C8BDA6';
        ctx.fillText(hoveredHub.institution, cardX + 12, cardY + 58);

        // Detail Line 3
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(244, 233, 207, 0.85)';
        ctx.fillText(
          `⚡ ${hoveredHub.latency}  |  👥 ${hoveredHub.alumniCount}`,
          cardX + 12,
          cardY + 77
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
      canvas.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [palette]);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
